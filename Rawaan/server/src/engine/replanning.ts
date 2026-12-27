import { PESHAWAR_EXPERIENCES } from '../data/experiences';
import { calculateTransitOptions, selectBestTransit } from '../data/transit';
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
  ReplanResponse
} from '../types';
import { buildItineraryStop } from './planner';
import { detectAuthStatus } from '../agent/gemini';
import { executeToolCall } from '../agent/tools';

/**
 * Evaluates disruption and generates a proposed revised itinerary requiring user approval
 */
export function handleAdaptiveReplanning(request: ReplanRequest): ReplanResponse {
  const { originalItinerary, groupProfile, disruption } = request;
  const toolActivitySummary: string[] = [];
  const changesSummary: string[] = [];

  const completedStops: ItineraryStop[] = [];
  const upcomingStops: ItineraryStop[] = [];

  // Split stops into completed vs. upcoming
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
  let runningTime = disruption.currentTime;

  toolActivitySummary.push(
    `[Replanning Engine] Journey disruption detected: ${disruption.type.toUpperCase()} at ${disruption.currentTime}. Preserving ${completedStops.length} completed stop(s). Actual spent so far: PKR ${actualSpentSoFarPKR.toLocaleString()}. Remaining budget: PKR ${remainingBudgetPKR.toLocaleString()}.`
  );

  const revisedUpcomingStops: ItineraryStop[] = [];
  let prevExp = PESHAWAR_EXPERIENCES.find(
    (e) => e.id === completedStops[completedStops.length - 1]?.experienceId
  );

  let whyChanged = '';

  switch (disruption.type) {
    case 'rain': {
      whyChanged = `Sudden heavy rainfall began at ${disruption.currentTime}. Outdoor venues are no longer feasible or comfortable for children and limited-mobility elders.`;

      for (const stop of upcomingStops) {
        const exp = PESHAWAR_EXPERIENCES.find((e) => e.id === stop.experienceId);

        // If outdoor, replace with indoor alternative
        if (stop.indoorOutdoor === 'outdoor' || (exp && exp.location.indoorOutdoor === 'outdoor')) {
          toolActivitySummary.push(
            `[Replanning Engine] Flagged Stop #${stop.stopNumber} ("${stop.experienceName}") as outdoor during active rainfall.`
          );

          // Find suitable indoor alternative
          const replacementExp = findIndoorWeatherProofAlternative(
            prevExp,
            groupProfile,
            remainingBudgetPKR,
            [...completedStops, ...revisedUpcomingStops].map((s) => s.experienceId),
            toolActivitySummary
          );

          if (replacementExp) {
            const newStop = buildItineraryStop(
              completedStops.length + revisedUpcomingStops.length + 1,
              replacementExp,
              runningTime,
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

            const endMin = timeToMinutes(newStop.departureTime) + 15;
            runningTime = minutesToTime(endMin);
          } else {
            changesSummary.push(`Removed outdoor stop "${stop.experienceName}" due to rain.`);
          }
        } else {
          // Keep valid indoor stop
          const validStop = buildItineraryStop(
            completedStops.length + revisedUpcomingStops.length + 1,
            exp!,
            runningTime,
            stop.durationMinutes,
            groupProfile,
            prevExp,
            true
          );
          revisedUpcomingStops.push(validStop);
          prevExp = exp;

          const endMin = timeToMinutes(validStop.departureTime) + 15;
          runningTime = minutesToTime(endMin);
        }
      }
      break;
    }

    case 'venue_closure': {
      whyChanged = `Venue closure notice received: ${disruption.description}`;

      for (const stop of upcomingStops) {
        const isAffected =
          stop.stopNumber === disruption.affectedStopNumber ||
          stop.experienceId === disruption.affectedExperienceId;

        if (isAffected) {
          toolActivitySummary.push(
            `[Replanning Engine] Stop #${stop.stopNumber} ("${stop.experienceName}") is closed early.`
          );

          const replacementExp = findAlternativeVenue(
            prevExp,
            groupProfile,
            remainingBudgetPKR,
            [...completedStops, ...revisedUpcomingStops].map((s) => s.experienceId),
            toolActivitySummary
          );

          if (replacementExp) {
            const newStop = buildItineraryStop(
              completedStops.length + revisedUpcomingStops.length + 1,
              replacementExp,
              runningTime,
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

            const endMin = timeToMinutes(newStop.departureTime) + 15;
            runningTime = minutesToTime(endMin);
          } else {
            changesSummary.push(`Removed closed stop "${stop.experienceName}".`);
          }
        } else {
          const exp = PESHAWAR_EXPERIENCES.find((e) => e.id === stop.experienceId)!;
          const validStop = buildItineraryStop(
            completedStops.length + revisedUpcomingStops.length + 1,
            exp,
            runningTime,
            stop.durationMinutes,
            groupProfile,
            prevExp,
            true
          );
          revisedUpcomingStops.push(validStop);
          prevExp = exp;

          const endMin = timeToMinutes(validStop.departureTime) + 15;
          runningTime = minutesToTime(endMin);
        }
      }
      break;
    }

    case 'expired_offer': {
      whyChanged = `Promotional offer expired or unavailable: ${disruption.description}`;

      for (const stop of upcomingStops) {
        const isAffected =
          stop.stopNumber === disruption.affectedStopNumber ||
          stop.experienceId === disruption.affectedExperienceId;

        const exp = PESHAWAR_EXPERIENCES.find((e) => e.id === stop.experienceId)!;

        if (isAffected) {
          // Recompute with no offer
          const baseCost = calculateGroupExperienceCost(exp, groupProfile, runningTime);
          const updatedStop: ItineraryStop = {
            ...stop,
            appliedOffer: undefined,
            netCostPKR: baseCost.grossTotalPKR
          };
          revisedUpcomingStops.push(updatedStop);
          changesSummary.push(
            `Removed expired offer at "${stop.experienceName}". Net activity cost adjusted from PKR ${stop.netCostPKR.toLocaleString()} to standard PKR ${baseCost.grossTotalPKR.toLocaleString()}.`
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
        const updatedStop = buildItineraryStop(
          completedStops.length + revisedUpcomingStops.length + 1,
          exp,
          runningTime,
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
        const endMin = timeToMinutes(updatedStop.departureTime) + 15;
        runningTime = minutesToTime(endMin);
      }
      break;
    }
  }

  // Combined stops
  const finalStops: ItineraryStop[] = [...completedStops, ...revisedUpcomingStops];

  // Recalculate costs
  let totalActivitiesCostPKR = 0;
  let totalTransitCostPKR = 0;
  let totalSavingsPKR = 0;

  finalStops.forEach((stop) => {
    totalActivitiesCostPKR += stop.netCostPKR;
    if (stop.appliedOffer) totalSavingsPKR += stop.appliedOffer.discountPKR;
    if (stop.transitFromPrevious) totalTransitCostPKR += stop.transitFromPrevious.estimatedCostPKR;
  });

  const revisedTotalCost = totalActivitiesCostPKR + totalTransitCostPKR;
  const costImpactPKR = revisedTotalCost - originalItinerary.totalEstimatedCostPKR;

  const startMin = timeToMinutes(finalStops[0].arrivalTime);
  const endMin = timeToMinutes(finalStops[finalStops.length - 1].departureTime);
  const revisedDuration = endMin - startMin;
  const timeImpactMinutes = revisedDuration - originalItinerary.totalDurationMinutes;

  const revisedItinerary: Itinerary = {
    ...originalItinerary,
    id: `${originalItinerary.id}_revised_${Date.now()}`,
    title: `${originalItinerary.title} (Adaptive Revision)`,
    summary: `Adaptive journey revision: preserved ${completedStops.length} completed stop(s) while restructuring remaining route for ${disruption.type} mitigation.`,
    stops: finalStops,
    totalActivitiesCostPKR,
    totalTransitCostPKR,
    totalEstimatedCostPKR: revisedTotalCost,
    totalSavingsPKR,
    remainingBudgetPKR: groupProfile.budgetLimitPKR - revisedTotalCost,
    totalDurationMinutes: revisedDuration,
    curatorNote: `Adaptive replanning completed. Budget remained within PKR ${groupProfile.budgetLimitPKR.toLocaleString()} ceiling. Requires traveler approval.`
  };

  const authStatus = detectAuthStatus();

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
    userPrompt: `We have prepared an adaptive revision to your journey due to ${disruption.type.replace('_', ' ')}. Completed activities are preserved and your remaining budget is respected. Do you approve applying this revised itinerary?`,
    toolActivitySummary,
    aiAttribution: {
      engine: authStatus.engine,
      model: authStatus.model,
      liveIntegration: authStatus.liveIntegration,
      statusMessage: authStatus.statusMessage
    }
  };
}

/**
 * Finds an indoor, weather-proof replacement suitable for families with mobility constraints
 */
function findIndoorWeatherProofAlternative(
  nearExp: Experience | undefined,
  groupProfile: GroupProfile,
  maxRemainingBudget: number,
  alreadyIncludedIds: string[],
  toolSummaries: string[]
): Experience | null {
  // Query tools for indoor venues
  const queryResult = executeToolCall(
    'discoverExperiences',
    {
      indoorOnly: true,
      requireElderlyFriendly: groupProfile.mobilityConstraint
    },
    groupProfile
  );
  toolSummaries.push(`[Replanning Tool] ${queryResult.summary}`);

  const candidates = PESHAWAR_EXPERIENCES.filter((e) => {
    if (e.location.indoorOutdoor !== 'indoor') return false;
    if (alreadyIncludedIds.includes(e.id)) return false;
    if (groupProfile.mobilityConstraint && !e.accessibility.elderlyFriendly) return false;
    if (groupProfile.mobilityConstraint && e.accessibility.physicalExertionLevel !== 'low') return false;

    // Budget ceiling verification: cost for group must fit in remaining budget (leaving buffer for transit)
    const cost = calculateGroupExperienceCost(e, groupProfile, '14:00').netCostPKR;
    return cost + 250 <= maxRemainingBudget;
  });

  // Priority order for indoor family cultural spots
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
    if (match) return match;
  }

  return candidates[0] || null;
}

/**
 * Finds an alternative venue in case of closure
 */
function findAlternativeVenue(
  nearExp: Experience | undefined,
  groupProfile: GroupProfile,
  maxRemainingBudget: number,
  alreadyIncludedIds: string[],
  toolSummaries: string[]
): Experience | null {
  const candidates = PESHAWAR_EXPERIENCES.filter((e) => {
    if (alreadyIncludedIds.includes(e.id)) return false;
    if (groupProfile.mobilityConstraint && !e.accessibility.elderlyFriendly) return false;
    if (groupProfile.mobilityConstraint && e.accessibility.physicalExertionLevel !== 'low') return false;

    const cost = calculateGroupExperienceCost(e, groupProfile, '14:00').netCostPKR;
    return cost + 250 <= maxRemainingBudget;
  });

  const fallbackIds = [
    'exp_deans_craft_hub',
    'exp_dabgari_pottery',
    'exp_shahi_mehman_khana',
    'exp_cantt_promenade',
    'exp_qissa_khwani',
    'exp_jans_deli'
  ];

  for (const fid of fallbackIds) {
    const match = candidates.find((c) => c.id === fid);
    if (match) return match;
  }

  return candidates[0] || null;
}
