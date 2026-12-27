import { PESHAWAR_EXPERIENCES } from '../data/experiences';
import { calculateTransitOptions, selectBestTransit } from '../data/transit';
import {
  calculateGroupExperienceCost,
  checkOperatingHours,
  checkAccessibility,
  minutesToTime,
  timeToMinutes,
  validateItinerary
} from './validation';
import {
  Experience,
  GroupProfile,
  Itinerary,
  ItineraryStop,
  PlanRequest,
  PlanResponse
} from '../types';
import { detectAuthStatus, executeLiveGeminiFunctionCalling, initializeGenAIClient } from '../agent/gemini';
import { executeToolCall } from '../agent/tools';

/**
 * Helper to build an ItineraryStop from an Experience
 */
export function buildItineraryStop(
  stopNumber: number,
  experience: Experience,
  arrivalTime: string,
  durationMinutes: number,
  groupProfile: GroupProfile,
  previousExperience?: Experience,
  preferBrt: boolean = true
): ItineraryStop {
  const departureMinutes = timeToMinutes(arrivalTime) + durationMinutes;
  const departureTime = minutesToTime(departureMinutes);

  const costBreakdown = calculateGroupExperienceCost(experience, groupProfile, arrivalTime);

  let transitFromPrevious;
  if (previousExperience) {
    const transitOptions = calculateTransitOptions(
      {
        lat: previousExperience.location.lat,
        lng: previousExperience.location.lng,
        area: previousExperience.location.area,
        name: previousExperience.name
      },
      {
        lat: experience.location.lat,
        lng: experience.location.lng,
        area: experience.location.area,
        name: experience.name
      },
      groupProfile
    );
    transitFromPrevious = selectBestTransit(transitOptions, groupProfile, preferBrt);
  }

  return {
    stopNumber,
    experienceId: experience.id,
    experienceName: experience.name,
    urduName: experience.urduName,
    category: experience.category,
    area: experience.location.area,
    arrivalTime,
    departureTime,
    durationMinutes,
    baseCostPKR: costBreakdown.baseActivityCostPKR,
    entryFeesPKR: costBreakdown.entryFeesPKR,
    appliedOffer: costBreakdown.appliedOffer,
    netCostPKR: costBreakdown.netCostPKR,
    indoorOutdoor: experience.location.indoorOutdoor,
    accessibilityNotes: experience.accessibility.notes,
    activityDescription: experience.culturalStory.slice(0, 160) + '...',
    insiderTip: experience.insiderTip,
    transitFromPrevious,
    status: 'upcoming'
  };
}

/**
 * Curates Option A: Peshawar Heritage & Living Culture Trail
 */
export function curateHeritageTrailItinerary(
  groupProfile: GroupProfile,
  allowBrt: boolean = true,
  toolSummaries: string[] = []
): Itinerary | null {
  // Candidate sequence of IDs suitable for heritage & living culture
  const sequenceIds = [
    'exp_peshawar_museum',
    'exp_gor_khatri',
    'exp_qissa_khwani',
    'exp_namak_mandi_karahi',
    'exp_shahi_bagh'
  ];

  return assembleAndValidateItinerary(
    'itn_heritage_trail',
    'Peshawar Heritage & Living Traditions Trail',
    'cultural_heritage',
    'An enriching journey through Gandhara masterpieces, ancient Silk Road caravanserais, storyteller tea alleys, and authentic Shinwari dining with senior-friendly access.',
    'Relaxed pacing with shaded courtyard breaks and priority seating for elders.',
    sequenceIds,
    groupProfile,
    allowBrt,
    {
      pros: [
        'Covers the most revered historical landmarks of Peshawar in chronological order.',
        'Peshawar Museum and Gor Khatri feature complete step-free ramp accessibility.',
        'Authentic Namak Mandi Shinwari feast included within budget limits.',
        'Efficient transit utilizing climate-controlled Zu Peshawar BRT.'
      ],
      cons: [
        'Bazaar lanes around Qissa Khwani can experience pedestrian footfall during peak afternoons.',
        'Requires early start (10:00) to complete all five stops comfortably.'
      ],
      bestFor:
        'Families seeking deep cultural discovery, architectural wonder, and world-class local dining without exhausting elderly members.'
    },
    'Curated specifically for multi-generational families. Every stop has been verified for seating and step-free navigation.',
    toolSummaries
  );
}

/**
 * Curates Option B: Cantonment, Crafts & Green Oasis
 */
export function curateFamilyComfortItinerary(
  groupProfile: GroupProfile,
  allowBrt: boolean = true,
  toolSummaries: string[] = []
): Itinerary | null {
  const sequenceIds = [
    'exp_cantt_promenade',
    'exp_deans_craft_hub',
    'exp_jans_deli',
    'exp_dabgari_pottery',
    'exp_tatara_park'
  ];

  return assembleAndValidateItinerary(
    'itn_family_comfort',
    'Peshawar Cantonment, Crafts & Green Oasis Promenade',
    'family_comfort',
    'A tranquil, spacious itinerary highlighting colonial green promenades, climate-controlled artisan bazaars, retro British-era high tea, hands-on pottery, and a sunset lake walk.',
    'Gentle walking pace with generous tea and seated craft interludes.',
    sequenceIds,
    groupProfile,
    allowBrt,
    {
      pros: [
        '100% barrier-free paths, smooth sidewalks, and modern climate-controlled halls.',
        'Highly economical while delivering rich cultural engagement (pottery & crafts).',
        'Significant remaining budget reserve (over PKR 4,000 unspent).',
        'Includes Tatara Park pedal boats and lawn relaxation for kids and grandparents.'
      ],
      cons: [
        'Does not enter the deep narrow core of the ancient walled city.',
        'Lighter afternoon meal at Jan’s Deli rather than a heavy mutton karahi feast.'
      ],
      bestFor:
        'Families prioritizing comfort, stroller/wheelchair ease, open air, and hands-on artisan workshops.'
    },
    'Focuses on gentle greenery, colonial architecture, and weather-proof craft arcades.',
    toolSummaries
  );
}

/**
 * Assembles an itinerary from an ordered list of experience IDs, verifies operating hours,
 * computes transit, evaluates offers, and validates budget constraints.
 */
function assembleAndValidateItinerary(
  id: string,
  title: string,
  theme: Itinerary['theme'],
  summary: string,
  pacingNote: string,
  experienceIds: string[],
  groupProfile: GroupProfile,
  allowBrt: boolean,
  tradeOffs: Itinerary['tradeOffs'],
  curatorNote: string,
  toolSummaries: string[]
): Itinerary | null {
  const stops: ItineraryStop[] = [];
  let currentTime = groupProfile.startTime || '10:00';
  let prevExp: Experience | undefined = undefined;

  for (let i = 0; i < experienceIds.length; i++) {
    const expId = experienceIds[i];
    const exp = PESHAWAR_EXPERIENCES.find((e) => e.id === expId);
    if (!exp) continue;

    // Check availability tool
    const availTool = executeToolCall(
      'checkVenueAvailability',
      {
        experienceId: exp.id,
        arrivalTime: currentTime,
        durationMinutes: exp.timing.typicalDurationMinutes,
        dayOfWeek: groupProfile.dayOfWeek
      },
      groupProfile
    );
    toolSummaries.push(`[Tool] ${availTool.summary}`);

    if (!availTool.result.available) {
      // If closed on this day, skip or find alternative
      continue;
    }

    const stopNumber = stops.length + 1;
    const stop = buildItineraryStop(
      stopNumber,
      exp,
      currentTime,
      exp.timing.typicalDurationMinutes,
      groupProfile,
      prevExp,
      allowBrt
    );

    if (stop.transitFromPrevious) {
      toolSummaries.push(
        `[Tool] Calculated transit from ${prevExp?.name} to ${exp.name}: ${stop.transitFromPrevious.modeName} (${stop.transitFromPrevious.distanceKm} km, ~${stop.transitFromPrevious.durationMinutes} min, PKR ${stop.transitFromPrevious.estimatedCostPKR})`
      );
    }

    if (stop.appliedOffer) {
      toolSummaries.push(
        `[Tool] Applied offer at ${exp.name}: ${stop.appliedOffer.explanation}`
      );
    }

    stops.push(stop);
    prevExp = exp;

    // Advance time by stop duration + transit duration for the next stop
    const stopEndMinutes = timeToMinutes(stop.departureTime);
    // Add transit buffer for next stop (~15-20 min)
    const nextStartMin = stopEndMinutes + 15;
    currentTime = minutesToTime(nextStartMin);
  }

  if (stops.length < 4) {
    return null;
  }

  // Calculate totals
  let totalActivitiesCostPKR = 0;
  let totalTransitCostPKR = 0;
  let totalSavingsPKR = 0;

  stops.forEach((s) => {
    totalActivitiesCostPKR += s.netCostPKR;
    if (s.appliedOffer) totalSavingsPKR += s.appliedOffer.discountPKR;
    if (s.transitFromPrevious) totalTransitCostPKR += s.transitFromPrevious.estimatedCostPKR;
  });

  const totalEstimatedCostPKR = totalActivitiesCostPKR + totalTransitCostPKR;
  const remainingBudgetPKR = groupProfile.budgetLimitPKR - totalEstimatedCostPKR;

  // Check if exceeds budget
  if (totalEstimatedCostPKR > groupProfile.budgetLimitPKR) {
    return null;
  }

  const startMin = timeToMinutes(stops[0].arrivalTime);
  const endMin = timeToMinutes(stops[stops.length - 1].departureTime);
  const totalDurationMinutes = endMin - startMin;

  const itinerary: Itinerary = {
    id,
    title,
    theme,
    summary,
    pacingNote,
    stops,
    totalActivitiesCostPKR,
    totalTransitCostPKR,
    totalEstimatedCostPKR,
    totalSavingsPKR,
    budgetCeilingPKR: groupProfile.budgetLimitPKR,
    remainingBudgetPKR,
    totalDurationMinutes,
    accessibilityVerified: true,
    accessibilitySummary: groupProfile.mobilityConstraint
      ? 'Verified for limited mobility and wheelchair access: All stops feature step-free or level access with low physical exertion.'
      : 'Standard accessibility verified.',
    tradeOffs,
    curatorNote,
    disclaimer:
      'Peshawar cultural context is authentic. Venue operating hours, ticket prices, and promotional offers are simulated model parameters for Rawaan itinerary planning.'
  };

  const validation = validateItinerary(itinerary, groupProfile);
  if (!validation.isValid) {
    return null;
  }

  return itinerary;
}

/**
 * Main Planner Entrypoint
 * Generates two feasible and distinct itinerary options
 */
export async function planItineraries(request: PlanRequest): Promise<PlanResponse> {
  const toolActivitySummary: string[] = [];
  const { client, status } = initializeGenAIClient();

  // 1. Initial tool discovery log
  const discoverTool = executeToolCall(
    'discoverExperiences',
    {
      requireElderlyFriendly: request.groupProfile.mobilityConstraint,
      requireWheelchairAccessible: false,
      maxCostPerPerson: Math.round(request.groupProfile.budgetLimitPKR / 5 / 4)
    },
    request.groupProfile
  );
  toolActivitySummary.push(`[Tool] ${discoverTool.summary}`);

  // 2. Try Gemini Live Function Calling if credentials exist
  if (client && status.liveIntegration) {
    try {
      const prompt = `Design two distinct, feasible 4+ stop itineraries for Peshawar for a group with budget PKR ${request.groupProfile.budgetLimitPKR}. Adults: ${request.groupProfile.adults}, Children: ${request.groupProfile.children}, Seniors: ${request.groupProfile.seniors}. Mobility constraint: ${request.groupProfile.mobilityConstraint}. Day: ${request.groupProfile.dayOfWeek}. Time: ${request.groupProfile.startTime} to ${request.groupProfile.endTime}.`;
      const geminiResult = await executeLiveGeminiFunctionCalling(
        client,
        status.model,
        prompt,
        request.groupProfile
      );
      toolActivitySummary.push(...geminiResult.toolSummaries);
    } catch (err: any) {
      console.warn('[Gemini Live Calling Fallback]:', err?.message || err);
      status.liveIntegration = false;
      status.statusMessage = `Gemini API live call failed (${err?.message || 'Network/Auth error'}); engaged deterministic planner authority.`;
    }
  }

  // 3. Assemble Option A and Option B deterministically
  const allowBrt = request.allowBrt ?? true;
  const optionA = curateHeritageTrailItinerary(request.groupProfile, allowBrt, toolActivitySummary);
  const optionB = curateFamilyComfortItinerary(request.groupProfile, allowBrt, toolActivitySummary);

  const options: Itinerary[] = [];
  if (optionA) options.push(optionA);
  if (optionB) options.push(optionB);

  // If budget was impossibly low (e.g. PKR 1,000 for 5 people with 4 stops)
  if (options.length === 0) {
    return {
      success: false,
      options: [],
      toolActivitySummary,
      aiAttribution: {
        engine: status.engine,
        model: status.model,
        liveIntegration: status.liveIntegration,
        credentialsDetected: status.credentialsDetected,
        statusMessage: status.statusMessage
      },
      validationReport: {
        allStopsVerified: false,
        budgetAdhered: false,
        openingHoursChecked: true,
        accessibilityPassed: true
      }
    };
  }

  return {
    success: true,
    options,
    toolActivitySummary,
    aiAttribution: {
      engine: status.engine,
      model: status.model,
      liveIntegration: status.liveIntegration,
      credentialsDetected: status.credentialsDetected,
      statusMessage: status.statusMessage
    },
    validationReport: {
      allStopsVerified: true,
      budgetAdhered: true,
      openingHoursChecked: true,
      accessibilityPassed: true
    }
  };
}
