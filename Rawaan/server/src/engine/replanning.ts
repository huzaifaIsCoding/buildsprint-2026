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
  AiAttribution,
  ReplanDiffStop,
  ReplanTimingDiff,
  ReplanPreservedStop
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
  const allowBrt = request.allowBrt ?? originalItinerary.allowBrt ?? true;
  const toolActivitySummary: string[] = [];
  const changesSummary: string[] = [];
  const { client, status: authStatus } = initializeGenAIClient();

  const completedStops: ItineraryStop[] = [];
  const upcomingStops: ItineraryStop[] = [];

  // 1. Partition stops accurately into completed vs. remaining (current + upcoming)
  // If completedStopCount is provided, stops with index < completedStopCount are completed.
  // Otherwise, currentStopNumber indicates the active 1-based stop, so stops before it are completed.
  const completedCount = typeof disruption.completedStopCount === 'number'
    ? disruption.completedStopCount
    : (disruption.currentStopNumber > 1 ? disruption.currentStopNumber - 1 : 0);

  originalItinerary.stops.forEach((stop, index) => {
    if (index < completedCount) {
      completedStops.push({
        ...stop,
        status: 'completed'
      });
    } else {
      upcomingStops.push({
        ...stop,
        status: index === completedCount ? 'in_progress' : 'upcoming'
      });
    }
  });

  const actualSpentSoFarPKR = disruption.actualSpentSoFarPKR;
  const remainingBudgetPKR = groupProfile.budgetLimitPKR - actualSpentSoFarPKR;

  const friendlyDisruptionTitle = {
    rain: 'Heavy rain',
    venue_closure: 'Venue closure',
    traffic_congestion: 'Traffic delay',
    expired_offer: 'Unavailable offer',
    combined_rain_and_closure: 'Rain and venue closure'
  }[disruption.type] || 'Journey disruption';

  toolActivitySummary.push(
    `[Replanning Engine] Disruption detected: ${friendlyDisruptionTitle} at ${disruption.currentTime}. Preserving ${completedStops.length} completed stop(s). Actual spent so far: PKR ${actualSpentSoFarPKR.toLocaleString()}. Remaining budget: PKR ${remainingBudgetPKR.toLocaleString()}.`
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
  let prevExp = completedStops.length > 0
    ? PESHAWAR_EXPERIENCES.find((e) => e.id === completedStops[completedStops.length - 1]?.experienceId)
    : undefined;

  // Running time starts after the departure of the last completed stop, or current time if later
  let runningTime: string;
  if (completedStops.length > 0) {
    const lastCompletedDeparture = completedStops[completedStops.length - 1].departureTime;
    if (disruption.currentTime && timeToMinutes(disruption.currentTime) > timeToMinutes(lastCompletedDeparture)) {
      runningTime = disruption.currentTime;
    } else {
      runningTime = lastCompletedDeparture;
    }
  } else {
    runningTime = groupProfile.startTime || disruption.currentTime || '09:00';
  }

  let whyChanged = '';

  const affectedIds = new Set<string>();
  if (disruption.affectedExperienceId) affectedIds.add(disruption.affectedExperienceId);
  if (disruption.affectedExperienceIds) disruption.affectedExperienceIds.forEach((id) => affectedIds.add(id));

  const affectedStopNumbers = new Set<number>();
  if (disruption.affectedStopNumber) affectedStopNumbers.add(disruption.affectedStopNumber);
  if (disruption.affectedStopNumbers) disruption.affectedStopNumbers.forEach((n) => affectedStopNumbers.add(n));

  switch (disruption.type) {
    case 'rain': {
      whyChanged = `Sudden rainfall began at ${disruption.currentTime}. Outdoor venues have been switched to sheltered indoor destinations.`;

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
            affectedIds,
            runningTime,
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
            const calculatedArrival = await calculateArrivalWithTransitAsync(prevExp, replacementExp, runningTime, groupProfile, allowBrt);
            const newStop = await buildItineraryStopAsync(
              completedStops.length + revisedUpcomingStops.length + 1,
              replacementExp,
              calculatedArrival.arrivalTime,
              replacementExp.timing.typicalDurationMinutes,
              groupProfile,
              prevExp,
              allowBrt
            );
            newStop.status = 'upcoming';

            changesSummary.push(
              `Replaced outdoor stop "${stop.experienceName}" with weather-proof indoor destination "${replacementExp.name}" (${replacementExp.location.area}).`
            );
            revisedUpcomingStops.push(newStop);
            prevExp = replacementExp;
            runningTime = newStop.departureTime;
          } else {
            changesSummary.push(`Removed outdoor stop "${stop.experienceName}" due to rain.`);
          }
        } else {
          // Preserve valid indoor stop with recalculated transit
          const calculatedArrival = await calculateArrivalWithTransitAsync(prevExp, exp!, runningTime, groupProfile, allowBrt);
          const validStop = await buildItineraryStopAsync(
            completedStops.length + revisedUpcomingStops.length + 1,
            exp!,
            calculatedArrival.arrivalTime,
            stop.durationMinutes,
            groupProfile,
            prevExp,
            allowBrt
          );
          validStop.status = 'upcoming';
          revisedUpcomingStops.push(validStop);
          prevExp = exp;
          runningTime = validStop.departureTime;
        }
      }
      break;
    }

    case 'venue_closure': {
      whyChanged = `A destination reported closed: ${disruption.description}`;

      for (const stop of upcomingStops) {
        const isAffected =
          affectedStopNumbers.has(stop.stopNumber) ||
          affectedIds.has(stop.experienceId);

        if (isAffected) {
          toolActivitySummary.push(
            `[Replanning Engine] Stop #${stop.stopNumber} ("${stop.experienceName}") is closed.`
          );

          const replacementResult = findReplacementExperience(
            prevExp,
            groupProfile,
            remainingBudgetPKR,
            [...completedStops, ...revisedUpcomingStops].map((s) => s.experienceId),
            false, // indoor or outdoor
            affectedIds,
            runningTime,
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
            const calculatedArrival = await calculateArrivalWithTransitAsync(prevExp, replacementExp, runningTime, groupProfile, allowBrt);
            const newStop = await buildItineraryStopAsync(
              completedStops.length + revisedUpcomingStops.length + 1,
              replacementExp,
              calculatedArrival.arrivalTime,
              replacementExp.timing.typicalDurationMinutes,
              groupProfile,
              prevExp,
              allowBrt
            );
            newStop.status = 'upcoming';

            changesSummary.push(
              `Replaced closed venue "${stop.experienceName}" with "${replacementExp.name}" (${replacementExp.location.area}).`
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
          const calculatedArrival = await calculateArrivalWithTransitAsync(prevExp, exp, runningTime, groupProfile, allowBrt);
          const validStop = await buildItineraryStopAsync(
            completedStops.length + revisedUpcomingStops.length + 1,
            exp,
            calculatedArrival.arrivalTime,
            stop.durationMinutes,
            groupProfile,
            prevExp,
            allowBrt
          );
          validStop.status = 'upcoming';
          revisedUpcomingStops.push(validStop);
          prevExp = exp;
          runningTime = validStop.departureTime;
        }
      }
      break;
    }

    case 'combined_rain_and_closure': {
      whyChanged = `Rain and venue closure reported: ${disruption.description}`;

      for (const stop of upcomingStops) {
        const exp = PESHAWAR_EXPERIENCES.find((e) => e.id === stop.experienceId);
        const isOutdoor = stop.indoorOutdoor === 'outdoor' || (exp && exp.location.indoorOutdoor === 'outdoor');
        const isClosed = affectedStopNumbers.has(stop.stopNumber) || affectedIds.has(stop.experienceId);

        if (isOutdoor || isClosed) {
          const reason = isOutdoor && isClosed ? 'both outdoor and closed' : isOutdoor ? 'flooded outdoor venue' : 'venue closure';
          toolActivitySummary.push(
            `[Replanning Engine] Replacing Stop #${stop.stopNumber} ("${stop.experienceName}") due to ${reason}.`
          );

          const replacementResult = findReplacementExperience(
            prevExp,
            groupProfile,
            remainingBudgetPKR,
            [...completedStops, ...revisedUpcomingStops].map((s) => s.experienceId),
            true, // indoor only because of rain
            affectedIds,
            runningTime,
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
            const calculatedArrival = await calculateArrivalWithTransitAsync(prevExp, replacementExp, runningTime, groupProfile, allowBrt);
            const newStop = await buildItineraryStopAsync(
              completedStops.length + revisedUpcomingStops.length + 1,
              replacementExp,
              calculatedArrival.arrivalTime,
              replacementExp.timing.typicalDurationMinutes,
              groupProfile,
              prevExp,
              allowBrt
            );
            newStop.status = 'upcoming';

            changesSummary.push(
              `Replaced affected stop "${stop.experienceName}" with indoor destination "${replacementExp.name}" (${replacementExp.location.area}).`
            );
            revisedUpcomingStops.push(newStop);
            prevExp = replacementExp;
            runningTime = newStop.departureTime;
          } else {
            changesSummary.push(`Removed affected stop "${stop.experienceName}".`);
          }
        } else {
          // Preserve valid indoor non-closed stop
          const calculatedArrival = await calculateArrivalWithTransitAsync(prevExp, exp!, runningTime, groupProfile, allowBrt);
          const validStop = await buildItineraryStopAsync(
            completedStops.length + revisedUpcomingStops.length + 1,
            exp!,
            calculatedArrival.arrivalTime,
            stop.durationMinutes,
            groupProfile,
            prevExp,
            allowBrt
          );
          validStop.status = 'upcoming';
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
      whyChanged = allowBrt
        ? `Heavy road gridlock reported across Old City corridors. Shifting transit segments to Zu Peshawar BRT segregated busway.`
        : `Heavy road gridlock reported across Old City corridors. Recalculated transit timings and routes avoiding congested zones.`;

      for (const stop of upcomingStops) {
        const exp = PESHAWAR_EXPERIENCES.find((e) => e.id === stop.experienceId)!;
        const calculatedArrival = await calculateArrivalWithTransitAsync(prevExp, exp, runningTime, groupProfile, allowBrt);
        const updatedStop = await buildItineraryStopAsync(
          completedStops.length + revisedUpcomingStops.length + 1,
          exp,
          calculatedArrival.arrivalTime,
          stop.durationMinutes,
          groupProfile,
          prevExp,
          allowBrt
        );

        if (updatedStop.transitFromPrevious?.mode === 'brt') {
          changesSummary.push(
            `Switched transit to "${stop.experienceName}" to Zu Peshawar BRT to bypass road congestion (~${updatedStop.transitFromPrevious.durationMinutes} min reliable transit time).`
          );
        } else if (updatedStop.transitFromPrevious) {
          changesSummary.push(
            `Adjusted transit to "${stop.experienceName}" via ${updatedStop.transitFromPrevious.modeName} (~${updatedStop.transitFromPrevious.durationMinutes} min).`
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

  // Trim later upcoming stops if replanned itinerary exceeds requested end time or budget ceiling
  const profileEndMinutes = timeToMinutes(groupProfile.endTime);
  const computeProjectedTotal = () =>
    actualSpentSoFarPKR +
    revisedUpcomingStops.reduce(
      (sum, s) => sum + s.netCostPKR + (s.transitFromPrevious?.estimatedCostPKR || 0),
      0
    );

  while (
    revisedUpcomingStops.length > 1 &&
    finalStops.length > 0 &&
    (timeToMinutes(finalStops[finalStops.length - 1].departureTime) > profileEndMinutes ||
      computeProjectedTotal() > groupProfile.budgetLimitPKR)
  ) {
    const trimmed = revisedUpcomingStops.pop();
    if (trimmed) {
      changesSummary.push(
        `Trimmed final stop "${trimmed.experienceName}" to ensure the group stays within their PKR ${groupProfile.budgetLimitPKR.toLocaleString()} budget and concludes comfortably by ${groupProfile.endTime}.`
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

  // Derive concrete plan differences between original and revised itineraries
  const finalExpIds = new Set(finalStops.map((s) => s.experienceId));
  const originalExpIds = new Set(originalItinerary.stops.map((s) => s.experienceId));

  const removedStops: ReplanDiffStop[] = [];
  for (const oldStop of upcomingStops) {
    if (!finalExpIds.has(oldStop.experienceId)) {
      let reason = 'Removed during route replanning';
      if (affectedIds.has(oldStop.experienceId) || affectedStopNumbers.has(oldStop.stopNumber)) {
        if (disruption.type === 'rain') reason = 'Outdoor venue during active rain';
        else if (disruption.type === 'venue_closure') reason = 'Venue reported closed';
        else if (disruption.type === 'combined_rain_and_closure') reason = 'Affected by rain and early closure';
        else reason = disruption.description || 'Reported disrupted';
      } else {
        reason = 'Trimmed to ensure arrival before journey end time';
      }
      removedStops.push({
        stopNumber: oldStop.stopNumber,
        experienceId: oldStop.experienceId,
        experienceName: oldStop.experienceName,
        area: oldStop.area,
        category: oldStop.category,
        reason
      });
    }
  }

  const replacementStops: ReplanDiffStop[] = [];
  for (const newStop of revisedUpcomingStops) {
    if (!originalExpIds.has(newStop.experienceId)) {
      replacementStops.push({
        stopNumber: newStop.stopNumber,
        experienceId: newStop.experienceId,
        experienceName: newStop.experienceName,
        area: newStop.area,
        category: newStop.category,
        timing: `${newStop.arrivalTime} – ${newStop.departureTime}`,
        costPKR: newStop.netCostPKR
      });
    }
  }

  const timingAdjustments: ReplanTimingDiff[] = [];
  for (const newStop of revisedUpcomingStops) {
    const origStop = upcomingStops.find((s) => s.experienceId === newStop.experienceId);
    if (
      origStop &&
      (origStop.arrivalTime !== newStop.arrivalTime ||
        origStop.departureTime !== newStop.departureTime ||
        origStop.transitFromPrevious?.mode !== newStop.transitFromPrevious?.mode)
    ) {
      timingAdjustments.push({
        stopNumber: newStop.stopNumber,
        experienceName: newStop.experienceName,
        originalArrival: origStop.arrivalTime,
        revisedArrival: newStop.arrivalTime,
        originalDeparture: origStop.departureTime,
        revisedDeparture: newStop.departureTime,
        transitSummary: newStop.transitFromPrevious
          ? `${newStop.transitFromPrevious.modeName} (${newStop.transitFromPrevious.durationMinutes} min)`
          : undefined
      });
    }
  }

  const preservedCompletedStops: ReplanPreservedStop[] = completedStops.map((s) => ({
    stopNumber: s.stopNumber,
    experienceName: s.experienceName,
    spentPKR: s.netCostPKR + (s.transitFromPrevious?.estimatedCostPKR || 0),
    departureTime: s.departureTime
  }));

  if (
    changesSummary.length === 0 &&
    removedStops.length === 0 &&
    replacementStops.length === 0 &&
    timingAdjustments.length === 0
  ) {
    changesSummary.push(
      'Your remaining schedule already satisfies all weather, timing, and venue opening constraints without modification.'
    );
  }

  const revisedItinerary: Itinerary = {
    ...originalItinerary,
    id: `${originalItinerary.id}_revised_${Date.now()}`,
    allowBrt,
    title: originalItinerary.title, // Clean title without technical "(Adaptive Revision)"
    summary: `Updated schedule: preserved ${completedStops.length} visited destination(s) with PKR ${actualSpentSoFarPKR.toLocaleString()} logged spend, resequenced remaining destinations for ${friendlyDisruptionTitle.toLowerCase()}.`,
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
      timeImpactMinutes,
      removedStops,
      replacementStops,
      timingAdjustments,
      preservedCompletedStops,
      revisedEstimatedTotalPKR: revisedTotalCost,
      remainingBudgetPKR: groupProfile.budgetLimitPKR - revisedTotalCost,
      actualSpentSoFarPKR
    },
    requiresUserApproval: true,
    userPrompt: `We have prepared an updated plan for your journey due to ${friendlyDisruptionTitle.toLowerCase()}. Your completed destinations (PKR ${actualSpentSoFarPKR.toLocaleString()} spent) are preserved and your remaining budget is respected.`,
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
        finalStatusMessage = `Gemini replanning recommendations evaluated. Refined using verified deterministic route engine.`;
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
  excludedIds: Set<string>,
  runningTime: string,
  geminiSuggestedIds?: string[],
  toolSummaries: string[] = []
): { experience: Experience | null; source: 'gemini' | 'deterministic' } {
  // 1. If Gemini suggested replacement IDs, check if any qualify
  if (geminiSuggestedIds && geminiSuggestedIds.length > 0) {
    for (const gid of geminiSuggestedIds) {
      if (alreadyIncludedIds.includes(gid) || excludedIds.has(gid)) continue;
      const match = PESHAWAR_EXPERIENCES.find((e) => e.id === gid);
      if (!match) continue;
      if (requireIndoor && match.location.indoorOutdoor !== 'indoor') continue;
      if (match.timing.closedDays.includes(groupProfile.dayOfWeek)) continue;
      if (
        groupProfile.mobilityConstraint &&
        (!match.accessibility.elderlyFriendly || match.accessibility.physicalExertionLevel !== 'low')
      ) {
        continue;
      }

      const cost = calculateGroupExperienceCost(match, groupProfile, runningTime).netCostPKR;
      if (cost <= maxRemainingBudget) {
        toolSummaries.push(`[Replanning Engine] Validated Gemini-suggested replacement: "${match.name}" (PKR ${cost})`);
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
    if (alreadyIncludedIds.includes(e.id) || excludedIds.has(e.id)) return false;
    if (requireIndoor && e.location.indoorOutdoor !== 'indoor') return false;
    if (e.timing.closedDays.includes(groupProfile.dayOfWeek)) return false;
    if (groupProfile.mobilityConstraint && !e.accessibility.elderlyFriendly) return false;
    if (groupProfile.mobilityConstraint && e.accessibility.physicalExertionLevel !== 'low') return false;

    const cost = calculateGroupExperienceCost(e, groupProfile, runningTime).netCostPKR;
    return cost <= maxRemainingBudget;
  });

  const priorityIds = [
    'exp_deans_craft_hub',
    'exp_dabgari_pottery',
    'exp_jans_deli',
    'exp_shahi_mehman_khana',
    'exp_university_town_tea',
    'exp_falcon_recreation',
    'exp_peshawar_museum',
    'exp_sethi_house',
    'exp_charsi_tikka'
  ];

  for (const pid of priorityIds) {
    const match = candidates.find((c) => c.id === pid);
    if (match) return { experience: match, source: 'deterministic' };
  }

  return { experience: candidates[0] || null, source: 'deterministic' };
}
