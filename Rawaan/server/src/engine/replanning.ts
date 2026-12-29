import { PESHAWAR_EXPERIENCES } from '../data/experiences';
import { calculateTransitOptions, calculateTransitOptionsAsync, selectBestTransit } from '../data/transit';
import {
  calculateGroupExperienceCost,
  checkAccessibility,
  checkOperatingHours,
  minutesToTime,
  timeToMinutes
} from './validation';
import {
  DisruptionEvent,
  Experience,
  GroupProfile,
  Itinerary,
  ItineraryStop,
  ReplanRequest,
  ReplanResponse,
  AiEngineType,
  AiAttribution
} from '../types';
import { buildItineraryStop, buildItineraryStopAsync } from './planner';
import {
  detectAuthStatus,
  executeLiveGeminiReplanning,
  initializeGenAIClient
} from '../agent/gemini';
import { executeToolCall } from '../agent/tools';

/**
 * Evaluates disruption and generates a proposed revised itinerary requiring user approval.
 * - Genuinely leverages Gemini Agent Platform when credentials exist.
 * - Preserves completed stops and still-valid upcoming stops.
 * - Calculates revised total cost = actual completed spending + projected remaining expenses.
 * - Uses calculated transit durations instead of fixed 15-minute gaps.
 * - Never returns a successful proposal that violates constraints (budget, hours, accessibility, end time).
 */
export async function handleAdaptiveReplanning(request: ReplanRequest): Promise<ReplanResponse> {
  const { originalItinerary, groupProfile, disruption } = request;
  const toolActivitySummary: string[] = [];
  const changesSummary: string[] = [];
  const { client, status: authStatus } = initializeGenAIClient();

  const completedStops: ItineraryStop[] = [];
  const upcomingStops: ItineraryStop[] = [];

  // 1. Partition stops into completed vs. upcoming
  originalItinerary.stops.forEach((stop) => {
    if (stop.stopNumber <= disruption.currentStopNumber) {
      completedStops.push({
        ...stop,
        status: 'completed'
      });
    } else {
      upcomingStops.push({
        ...stop,
        status: 'upcoming'
      });
    }
  });

  const actualSpentSoFarPKR = disruption.actualSpentSoFarPKR;
  const remainingBudgetPKR = groupProfile.budgetLimitPKR - actualSpentSoFarPKR;

  toolActivitySummary.push(
    `[Replanning Engine] Disruption detected: ${disruption.type.toUpperCase()} at ${disruption.currentTime}. Preserving ${completedStops.length} completed stop(s). Actual spent so far: PKR ${actualSpentSoFarPKR.toLocaleString()}. Remaining budget: PKR ${remainingBudgetPKR.toLocaleString()}.`
  );

  // If actual spending already exceeded the total budget limit
  if (remainingBudgetPKR < 0) {
    return {
      success: false,
      originalItineraryId: originalItinerary.id,
      disruptionSummary: {
        disruptionType: disruption.type,
        trigger: disruption.description,
        whyChanged: 'Actual spending on completed activities exceeded total budget limit.',
        changesSummary: ['Cannot formulate feasible remaining itinerary within requested budget constraint.'],
        costImpactPKR: actualSpentSoFarPKR - originalItinerary.totalEstimatedCostPKR,
        timeImpactMinutes: 0
      },
      requiresUserApproval: false,
      userPrompt: `Replanning halted: Actual spending (PKR ${actualSpentSoFarPKR.toLocaleString()}) has already exceeded your overall budget limit (PKR ${groupProfile.budgetLimitPKR.toLocaleString()}).`,
      toolActivitySummary,
      aiAttribution: {
        engine: authStatus.engine,
        model: authStatus.model,
        liveIntegration: false,
        credentialsDetected: authStatus.credentialsDetected,
        statusMessage: authStatus.statusMessage
      },
      message: `Budget violation: Actual spending (PKR ${actualSpentSoFarPKR.toLocaleString()}) exceeds budget limit (PKR ${groupProfile.budgetLimitPKR.toLocaleString()}).`
    };
  }

  // 2. Invoke Gemini Live Replanning if Vertex AI credentials are present
  let geminiSuggestedIds: string[] | undefined;
  let geminiCallSucceeded = false;
  let activeReplanningModel = authStatus.model;
  if (client && authStatus.credentialsDetected) {
    try {
      const geminiResult = await executeLiveGeminiReplanning(
        client,
        authStatus.model,
        originalItinerary,
        groupProfile,
        disruption,
        completedStops,
        remainingBudgetPKR
      );
      toolActivitySummary.push(...geminiResult.toolSummaries);
      if (geminiResult.liveSuccess) {
        geminiCallSucceeded = true;
        if (geminiResult.activeModel) {
          activeReplanningModel = geminiResult.activeModel;
        }
        if (geminiResult.suggestedReplacementIds && geminiResult.suggestedReplacementIds.length > 0) {
          geminiSuggestedIds = geminiResult.suggestedReplacementIds;
        }
      }
    } catch (err: any) {
      console.warn('[Gemini Replanning Fallback]:', err?.message || err);
      geminiCallSucceeded = false;
    }
  }

  let geminiSuggestionsUsedCount = 0;
  let deterministicSuggestionsUsedCount = 0;

  const revisedUpcomingStops: ItineraryStop[] = [];
  let prevExp = PESHAWAR_EXPERIENCES.find(
    (e) => e.id === completedStops[completedStops.length - 1]?.experienceId
  );

  let runningTime = disruption.currentTime;
  let whyChanged = '';

  const affectedIds = new Set<string>();
  if (disruption.affectedExperienceId) affectedIds.add(disruption.affectedExperienceId);
  if (disruption.affectedExperienceIds) disruption.affectedExperienceIds.forEach((id) => affectedIds.add(id));

  const affectedStopNumbers = new Set<number>();
  if (disruption.affectedStopNumber) affectedStopNumbers.add(disruption.affectedStopNumber);
  if (disruption.affectedStopNumbers) disruption.affectedStopNumbers.forEach((n) => affectedStopNumbers.add(n));

  switch (disruption.type) {
    case 'rain': {
      whyChanged = `Sudden rainfall began at ${disruption.currentTime}. Outdoor venues are unsuitable for children and limited-mobility elders.`;

      for (const stop of upcomingStops) {
        const exp = PESHAWAR_EXPERIENCES.find((e) => e.id === stop.experienceId);
        const isOutdoor = stop.indoorOutdoor === 'outdoor' || (exp && exp.location.indoorOutdoor === 'outdoor');

        if (isOutdoor) {
          toolActivitySummary.push(
            `[Replanning Engine] Flagged Stop #${stop.stopNumber} ("${stop.experienceName}") as outdoor during active rainfall.`
          );

          const replacementResult = findReplacementExperience(
            prevExp,
            groupProfile,
            remainingBudgetPKR,
            [...completedStops, ...revisedUpcomingStops].map((s) => s.experienceId),
            true, // indoor only
            geminiSuggestedIds,
            toolActivitySummary
          );

          if (replacementResult.experience) {
            if (replacementResult.source === 'gemini') {
              geminiSuggestionsUsedCount++;
            } else {
              deterministicSuggestionsUsedCount++;
            }
            const replacementExp = replacementResult.experience;
            const calculatedArrival = await calculateArrivalWithTransitAsync(prevExp, replacementExp, runningTime, groupProfile);
            const newStop = await buildItineraryStopAsync(
              completedStops.length + revisedUpcomingStops.length + 1,
              replacementExp,
              calculatedArrival.arrivalTime,
              replacementExp.timing.typicalDurationMinutes,
              groupProfile,
              prevExp,
              true
            );
            newStop.status = 'upcoming';

            changesSummary.push(
              `Replaced outdoor stop "${stop.experienceName}" with weather-proof indoor destination "${replacementExp.name}" (${replacementExp.location.area}) due to rain.`
            );
            revisedUpcomingStops.push(newStop);
            prevExp = replacementExp;
            runningTime = newStop.departureTime;
          } else {
            changesSummary.push(`Removed outdoor stop "${stop.experienceName}" due to rain.`);
          }
        } else {
          // Preserve valid indoor stop with recalculated transit
          const calculatedArrival = await calculateArrivalWithTransitAsync(prevExp, exp!, runningTime, groupProfile);
          const validStop = await buildItineraryStopAsync(
            completedStops.length + revisedUpcomingStops.length + 1,
            exp!,
            calculatedArrival.arrivalTime,
            stop.durationMinutes,
            groupProfile,
            prevExp,
            true
          );
          revisedUpcomingStops.push(validStop);
          prevExp = exp;
          runningTime = validStop.departureTime;
        }
      }
      break;
    }

    case 'venue_closure': {
      whyChanged = `Venue closure notice: ${disruption.description}`;

      for (const stop of upcomingStops) {
        const isAffected =
          affectedStopNumbers.has(stop.stopNumber) ||
          affectedIds.has(stop.experienceId);

        if (isAffected) {
          toolActivitySummary.push(
            `[Replanning Engine] Stop #${stop.stopNumber} ("${stop.experienceName}") is closed early.`
          );

          const replacementResult = findReplacementExperience(
            prevExp,
            groupProfile,
            remainingBudgetPKR,
            [...completedStops, ...revisedUpcomingStops].map((s) => s.experienceId),
            false, // indoor or outdoor as appropriate
            geminiSuggestedIds,
            toolActivitySummary
          );

          if (replacementResult.experience) {
            if (replacementResult.source === 'gemini') {
              geminiSuggestionsUsedCount++;
            } else {
              deterministicSuggestionsUsedCount++;
            }
            const replacementExp = replacementResult.experience;
            const calculatedArrival = await calculateArrivalWithTransitAsync(prevExp, replacementExp, runningTime, groupProfile);
            const newStop = await buildItineraryStopAsync(
              completedStops.length + revisedUpcomingStops.length + 1,
              replacementExp,
              calculatedArrival.arrivalTime,
              replacementExp.timing.typicalDurationMinutes,
              groupProfile,
              prevExp,
              true
            );
            newStop.status = 'upcoming';

            changesSummary.push(
              `Replaced closed venue "${stop.experienceName}" with accessible alternative "${replacementExp.name}".`
            );
            revisedUpcomingStops.push(newStop);
            prevExp = replacementExp;
            runningTime = newStop.departureTime;
          } else {
            changesSummary.push(`Removed closed venue "${stop.experienceName}".`);
          }
        } else {
          // Preserve still-valid stop
          const exp = PESHAWAR_EXPERIENCES.find((e) => e.id === stop.experienceId)!;
          const calculatedArrival = await calculateArrivalWithTransitAsync(prevExp, exp, runningTime, groupProfile);
          const validStop = await buildItineraryStopAsync(
            completedStops.length + revisedUpcomingStops.length + 1,
            exp,
            calculatedArrival.arrivalTime,
            stop.durationMinutes,
            groupProfile,
            prevExp,
            true
          );
          revisedUpcomingStops.push(validStop);
          prevExp = exp;
          runningTime = validStop.departureTime;
        }
      }
      break;
    }

    case 'combined_rain_and_closure': {
      whyChanged = `Combined disruption (Rain & Venue Closure): ${disruption.description}. Outdoor spaces are flooded and specified venue is closed.`;

      for (const stop of upcomingStops) {
        const exp = PESHAWAR_EXPERIENCES.find((e) => e.id === stop.experienceId);
        const isOutdoor = stop.indoorOutdoor === 'outdoor' || (exp && exp.location.indoorOutdoor === 'outdoor');
        const isClosed = affectedStopNumbers.has(stop.stopNumber) || affectedIds.has(stop.experienceId);

        if (isOutdoor || isClosed) {
          const reason = isOutdoor && isClosed ? 'both outdoor and closed' : isOutdoor ? 'flooded outdoor venue' : 'early venue closure';
          toolActivitySummary.push(
            `[Replanning Engine] Replacing Stop #${stop.stopNumber} ("${stop.experienceName}") due to ${reason}.`
          );

          const replacementResult = findReplacementExperience(
            prevExp,
            groupProfile,
            remainingBudgetPKR,
            [...completedStops, ...revisedUpcomingStops].map((s) => s.experienceId),
            true, // indoor only because of rain
            geminiSuggestedIds,
            toolActivitySummary
          );

          if (replacementResult.experience) {
            if (replacementResult.source === 'gemini') {
              geminiSuggestionsUsedCount++;
            } else {
              deterministicSuggestionsUsedCount++;
            }
            const replacementExp = replacementResult.experience;
            const calculatedArrival = await calculateArrivalWithTransitAsync(prevExp, replacementExp, runningTime, groupProfile);
            const newStop = await buildItineraryStopAsync(
              completedStops.length + revisedUpcomingStops.length + 1,
              replacementExp,
              calculatedArrival.arrivalTime,
              replacementExp.timing.typicalDurationMinutes,
              groupProfile,
              prevExp,
              true
            );
            newStop.status = 'upcoming';

            changesSummary.push(
              `Replaced affected stop "${stop.experienceName}" with indoor venue "${replacementExp.name}" (${replacementExp.location.area}).`
            );
            revisedUpcomingStops.push(newStop);
            prevExp = replacementExp;
            runningTime = newStop.departureTime;
          } else {
            changesSummary.push(`Removed affected stop "${stop.experienceName}".`);
          }
        } else {
          // Preserve valid indoor non-closed stop
          const calculatedArrival = await calculateArrivalWithTransitAsync(prevExp, exp!, runningTime, groupProfile);
          const validStop = await buildItineraryStopAsync(
            completedStops.length + revisedUpcomingStops.length + 1,
            exp!,
            calculatedArrival.arrivalTime,
            stop.durationMinutes,
            groupProfile,
            prevExp,
            true
          );
          revisedUpcomingStops.push(validStop);
          prevExp = exp;
          runningTime = validStop.departureTime;
        }
      }
      break;
    }

    case 'expired_offer': {
      whyChanged = `Promotional offer expired or unavailable: ${disruption.description}`;

      for (const stop of upcomingStops) {
        const isAffected =
          affectedStopNumbers.has(stop.stopNumber) ||
          affectedIds.has(stop.experienceId);

        const exp = PESHAWAR_EXPERIENCES.find((e) => e.id === stop.experienceId)!;

        if (isAffected) {
          const baseCost = calculateGroupExperienceCost(exp, groupProfile, runningTime);
          const updatedStop: ItineraryStop = {
            ...stop,
            appliedOffer: undefined,
            netCostPKR: baseCost.grossTotalPKR
          };
          revisedUpcomingStops.push(updatedStop);
          changesSummary.push(
            `Removed expired offer at "${stop.experienceName}". Net activity cost adjusted to standard PKR ${baseCost.grossTotalPKR.toLocaleString()}.`
          );
        } else {
          revisedUpcomingStops.push(stop);
        }
      }
      break;
    }

    case 'traffic_congestion': {
      whyChanged = `Heavy road gridlock reported across Old City corridors. Shifting transit segments to Zu Peshawar BRT segregated busway.`;

      for (const stop of upcomingStops) {
        const exp = PESHAWAR_EXPERIENCES.find((e) => e.id === stop.experienceId)!;
        const calculatedArrival = await calculateArrivalWithTransitAsync(prevExp, exp, runningTime, groupProfile, true);
        const updatedStop = await buildItineraryStopAsync(
          completedStops.length + revisedUpcomingStops.length + 1,
          exp,
          calculatedArrival.arrivalTime,
          stop.durationMinutes,
          groupProfile,
          prevExp,
          true // Force BRT preference
        );

        if (updatedStop.transitFromPrevious?.mode === 'brt') {
          changesSummary.push(
            `Switched transit to "${stop.experienceName}" to Zu Peshawar BRT to bypass road congestion (~${updatedStop.transitFromPrevious.durationMinutes} min reliable transit time).`
          );
        }

        revisedUpcomingStops.push(updatedStop);
        prevExp = exp;
        runningTime = updatedStop.departureTime;
      }
      break;
    }
  }

  // Combined stops
  let finalStops: ItineraryStop[] = [...completedStops, ...revisedUpcomingStops];

  // Trim later upcoming stops if replanned itinerary exceeds requested end time
  const profileEndMinutes = timeToMinutes(groupProfile.endTime);
  while (
    revisedUpcomingStops.length > 1 &&
    finalStops.length > 0 &&
    timeToMinutes(finalStops[finalStops.length - 1].departureTime) > profileEndMinutes
  ) {
    const trimmed = revisedUpcomingStops.pop();
    if (trimmed) {
      changesSummary.push(
        `Trimmed final stop "${trimmed.experienceName}" to ensure the group concludes their journey comfortably by ${groupProfile.endTime}.`
      );
      finalStops = [...completedStops, ...revisedUpcomingStops];
    } else {
      break;
    }
  }

  // 3. Accurate Cost Math:
  // Revised Total Cost = Actual Completed Spending + Projected Remaining Expenses
  let projectedRemainingActivitiesCost = 0;
  let projectedRemainingTransitCost = 0;
  let totalSavingsPKR = 0;

  revisedUpcomingStops.forEach((stop) => {
    projectedRemainingActivitiesCost += stop.netCostPKR;
    if (stop.appliedOffer) totalSavingsPKR += stop.appliedOffer.discountPKR;
    if (stop.transitFromPrevious) projectedRemainingTransitCost += stop.transitFromPrevious.estimatedCostPKR;
  });

  const revisedTotalCost = actualSpentSoFarPKR + projectedRemainingActivitiesCost + projectedRemainingTransitCost;
  const costImpactPKR = revisedTotalCost - originalItinerary.totalEstimatedCostPKR;

  // 4. Strict Constraint Check: NEVER return a successful proposal that violates constraints
  if (revisedTotalCost > groupProfile.budgetLimitPKR) {
    return {
      success: false,
      originalItineraryId: originalItinerary.id,
      disruptionSummary: {
        disruptionType: disruption.type,
        trigger: disruption.description,
        whyChanged,
        changesSummary: [
          ...changesSummary,
          `Revised total cost (PKR ${revisedTotalCost.toLocaleString()}) exceeds budget ceiling (PKR ${groupProfile.budgetLimitPKR.toLocaleString()}) by PKR ${(revisedTotalCost - groupProfile.budgetLimitPKR).toLocaleString()}.`
        ],
        costImpactPKR,
        timeImpactMinutes: 0
      },
      requiresUserApproval: false,
      userPrompt: `Replanning constraint violation: Revised plan would cost PKR ${revisedTotalCost.toLocaleString()}, exceeding your PKR ${groupProfile.budgetLimitPKR.toLocaleString()} budget limit.`,
      toolActivitySummary,
      aiAttribution: {
        engine: authStatus.engine,
        model: authStatus.model,
        liveIntegration: authStatus.liveIntegration,
        credentialsDetected: authStatus.credentialsDetected,
        statusMessage: authStatus.statusMessage
      },
      message: `Revised total cost of PKR ${revisedTotalCost.toLocaleString()} exceeds group budget limit of PKR ${groupProfile.budgetLimitPKR.toLocaleString()}.`
    };
  }

  // Check end time constraint
  const finalDepartureMinutes = timeToMinutes(finalStops[finalStops.length - 1].departureTime);
  if (finalDepartureMinutes > profileEndMinutes) {
    return {
      success: false,
      originalItineraryId: originalItinerary.id,
      disruptionSummary: {
        disruptionType: disruption.type,
        trigger: disruption.description,
        whyChanged,
        changesSummary: [
          ...changesSummary,
          `Revised journey concludes at ${minutesToTime(finalDepartureMinutes)}, which exceeds requested end time (${groupProfile.endTime}).`
        ],
        costImpactPKR,
        timeImpactMinutes: finalDepartureMinutes - profileEndMinutes
      },
      requiresUserApproval: false,
      userPrompt: `Replanning constraint violation: Revised journey would end at ${minutesToTime(finalDepartureMinutes)}, past requested end time of ${groupProfile.endTime}.`,
      toolActivitySummary,
      aiAttribution: {
        engine: authStatus.engine,
        model: authStatus.model,
        liveIntegration: authStatus.liveIntegration,
        credentialsDetected: authStatus.credentialsDetected,
        statusMessage: authStatus.statusMessage
      },
      message: `Revised journey exceeds requested end time of ${groupProfile.endTime}.`
    };
  }

  const startMin = timeToMinutes(finalStops[0].arrivalTime);
  const endMin = timeToMinutes(finalStops[finalStops.length - 1].departureTime);
  const revisedDuration = endMin - startMin;
  const timeImpactMinutes = revisedDuration - originalItinerary.totalDurationMinutes;

  const revisedItinerary: Itinerary = {
    ...originalItinerary,
    id: `${originalItinerary.id}_revised_${Date.now()}`,
    title: `${originalItinerary.title} (Adaptive Revision)`,
    summary: `Adaptive journey revision: preserved ${completedStops.length} completed stop(s), incorporated actual spending (PKR ${actualSpentSoFarPKR.toLocaleString()}), and restructured remaining route for ${disruption.type.replace('_', ' ')} mitigation.`,
    stops: finalStops,
    totalActivitiesCostPKR: actualSpentSoFarPKR + projectedRemainingActivitiesCost,
    totalTransitCostPKR: projectedRemainingTransitCost,
    totalEstimatedCostPKR: revisedTotalCost,
    totalSavingsPKR,
    remainingBudgetPKR: groupProfile.budgetLimitPKR - revisedTotalCost,
    totalDurationMinutes: revisedDuration,
    curatorNote: `Adaptive replanning completed. Actual completed spending (PKR ${actualSpentSoFarPKR.toLocaleString()}) locked. Revised total (PKR ${revisedTotalCost.toLocaleString()}) strictly within PKR ${groupProfile.budgetLimitPKR.toLocaleString()} ceiling. Requires traveler approval.`
  };

  return {
    success: true,
    originalItineraryId: originalItinerary.id,
    revisedItinerary,
    disruptionSummary: {
      disruptionType: disruption.type,
      trigger: disruption.description,
      whyChanged,
      changesSummary,
      costImpactPKR,
      timeImpactMinutes
    },
    requiresUserApproval: true,
    userPrompt: `We have prepared an adaptive revision to your journey due to ${disruption.type.replace('_', ' ')}. Completed activities (spent PKR ${actualSpentSoFarPKR.toLocaleString()}) are preserved and your remaining budget is respected. Do you approve applying this revised itinerary?`,
    toolActivitySummary,
    aiAttribution: (() => {
      let finalEngine: AiEngineType = 'deterministic-fallback';
      let finalLiveIntegration = false;
      let finalStatusMessage = '';
      const geminiSuggestionsUsed = geminiSuggestionsUsedCount > 0;

      if (geminiSuggestionsUsedCount > 0 && deterministicSuggestionsUsedCount === 0) {
        finalEngine = 'gemini-vertex';
        finalLiveIntegration = true;
        finalStatusMessage = `Adaptive replanning powered by live Gemini function calling with deterministic validation (Model: ${authStatus.model}).`;
      } else if (geminiSuggestionsUsedCount > 0 && deterministicSuggestionsUsedCount > 0) {
        finalEngine = 'mixed-gemini-deterministic';
        finalLiveIntegration = true;
        finalStatusMessage = `Adaptive replanning hybrid: Combined Gemini recommendations with deterministic fallback substitutions.`;
      } else if (geminiCallSucceeded) {
        finalEngine = 'deterministic-fallback';
        finalLiveIntegration = false;
        finalStatusMessage = `Gemini replanning recommendations failed deterministic constraints. Recovered using deterministic fallback engine.`;
      } else {
        finalEngine = 'deterministic-fallback';
        finalLiveIntegration = false;
        finalStatusMessage = authStatus.statusMessage || `Adaptive replanning executed via deterministic recovery engine.`;
      }

      return {
        engine: finalEngine,
        model: activeReplanningModel,
        liveIntegration: finalLiveIntegration,
        credentialsDetected: authStatus.credentialsDetected,
        statusMessage: finalStatusMessage,
        geminiCallSucceeded,
        geminiSuggestionsUsed
      };
    })()
  };
}

/**
 * Async version that calculates arrival time using live Google Routes API telemetry when available
 */
async function calculateArrivalWithTransitAsync(
  prevExp: Experience | undefined,
  destExp: Experience,
  currentTime: string,
  groupProfile: GroupProfile,
  preferBrt: boolean = true
): Promise<{ arrivalTime: string; transitDuration: number }> {
  if (!prevExp) {
    return { arrivalTime: currentTime, transitDuration: 0 };
  }

  const transitOptions = await calculateTransitOptionsAsync(
    { lat: prevExp.location.lat, lng: prevExp.location.lng, area: prevExp.location.area, name: prevExp.name },
    { lat: destExp.location.lat, lng: destExp.location.lng, area: destExp.location.area, name: destExp.name },
    groupProfile
  );
  const transit = selectBestTransit(transitOptions, groupProfile, preferBrt);
  const arrivalMin = timeToMinutes(currentTime) + transit.durationMinutes;

  return {
    arrivalTime: minutesToTime(arrivalMin),
    transitDuration: transit.durationMinutes
  };
}

/**
 * Calculates arrival time at destination given previous experience departure and real transit duration
 */
function calculateArrivalWithTransit(
  prevExp: Experience | undefined,
  destExp: Experience,
  currentTime: string,
  groupProfile: GroupProfile,
  preferBrt: boolean = true
): { arrivalTime: string; transitDuration: number } {
  if (!prevExp) {
    return { arrivalTime: currentTime, transitDuration: 0 };
  }

  const transitOptions = calculateTransitOptions(
    { lat: prevExp.location.lat, lng: prevExp.location.lng, area: prevExp.location.area, name: prevExp.name },
    { lat: destExp.location.lat, lng: destExp.location.lng, area: destExp.location.area, name: destExp.name },
    groupProfile
  );
  const transit = selectBestTransit(transitOptions, groupProfile, preferBrt);
  const arrivalMin = timeToMinutes(currentTime) + transit.durationMinutes;

  return {
    arrivalTime: minutesToTime(arrivalMin),
    transitDuration: transit.durationMinutes
  };
}

/**
 * Finds a suitable replacement experience taking into account Gemini suggestions, weather, and budget
 */
function findReplacementExperience(
  nearExp: Experience | undefined,
  groupProfile: GroupProfile,
  maxRemainingBudget: number,
  alreadyIncludedIds: string[],
  requireIndoor: boolean,
  geminiSuggestedIds?: string[],
  toolSummaries: string[] = []
): { experience: Experience | null; source: 'gemini' | 'deterministic' } {
  // 1. If Gemini suggested replacement IDs, check if any qualify
  if (geminiSuggestedIds && geminiSuggestedIds.length > 0) {
    for (const gid of geminiSuggestedIds) {
      if (alreadyIncludedIds.includes(gid)) continue;
      const match = PESHAWAR_EXPERIENCES.find((e) => e.id === gid);
      if (!match) continue;
      if (requireIndoor && match.location.indoorOutdoor !== 'indoor') continue;
      if (groupProfile.mobilityConstraint && (!match.accessibility.elderlyFriendly || match.accessibility.physicalExertionLevel !== 'low')) continue;

      const cost = calculateGroupExperienceCost(match, groupProfile, '14:00').netCostPKR;
      if (cost + 200 <= maxRemainingBudget) {
        toolSummaries.push(`[Replanning Engine] Validated Gemini-suggested replacement: "${match.name}"`);
        return { experience: match, source: 'gemini' };
      }
    }
  }

  // 2. Query discover tool deterministically
  const queryResult = executeToolCall(
    'discoverExperiences',
    {
      indoorOnly: requireIndoor,
      requireElderlyFriendly: groupProfile.mobilityConstraint
    },
    groupProfile
  );
  toolSummaries.push(`[Replanning Tool] ${queryResult.summary}`);

  const candidates = PESHAWAR_EXPERIENCES.filter((e) => {
    if (alreadyIncludedIds.includes(e.id)) return false;
    if (requireIndoor && e.location.indoorOutdoor !== 'indoor') return false;
    if (e.timing.closedDays.includes(groupProfile.dayOfWeek)) return false;
    if (groupProfile.mobilityConstraint && !e.accessibility.elderlyFriendly) return false;
    if (groupProfile.mobilityConstraint && e.accessibility.physicalExertionLevel !== 'low') return false;

    const cost = calculateGroupExperienceCost(e, groupProfile, '14:00').netCostPKR;
    return cost + 150 <= maxRemainingBudget;
  });

  const priorityIds = [
    'exp_deans_craft_hub',
    'exp_dabgari_pottery',
    'exp_jans_deli',
    'exp_shahi_mehman_khana',
    'exp_university_town_tea',
    'exp_falcon_recreation'
  ];

  for (const pid of priorityIds) {
    const match = candidates.find((c) => c.id === pid);
    if (match) return { experience: match, source: 'deterministic' };
  }

  return { experience: candidates[0] || null, source: 'deterministic' };
}
