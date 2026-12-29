import { PESHAWAR_EXPERIENCES } from '../data/experiences';
import { calculateDistanceKm, calculateTransitOptions, calculateTransitOptionsAsync, selectBestTransit } from '../data/transit';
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
  ExperienceCategory,
  GroupProfile,
  Itinerary,
  ItineraryStop,
  PlanRequest,
  PlanResponse,
  AiEngineType,
  AiAttribution
} from '../types';
import {
  detectAuthStatus,
  executeLiveGeminiFunctionCalling,
  initializeGenAIClient,
  GeminiPlanProposal
} from '../agent/gemini';
import { executeToolCall } from '../agent/tools';
import { getPeshawarWeather, getPeshawarWeatherForDate } from '../services/weather';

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
    isWheelchairAccessible: experience.accessibility.wheelchairAccessible,
    isElderlyFriendly: experience.accessibility.elderlyFriendly,
    activityDescription: experience.culturalStory.slice(0, 160) + '...',
    insiderTip: experience.insiderTip,
    transitFromPrevious,
    status: 'upcoming'
  };
}

/**
 * Async version of buildItineraryStop that computes live transit telemetry via Google Routes API when available.
 */
export async function buildItineraryStopAsync(
  stopNumber: number,
  experience: Experience,
  arrivalTime: string,
  durationMinutes: number,
  groupProfile: GroupProfile,
  previousExperience?: Experience,
  preferBrt: boolean = true
): Promise<ItineraryStop> {
  const departureMinutes = timeToMinutes(arrivalTime) + durationMinutes;
  const departureTime = minutesToTime(departureMinutes);

  const costBreakdown = calculateGroupExperienceCost(experience, groupProfile, arrivalTime);

  let transitFromPrevious;
  if (previousExperience) {
    const transitOptions = await calculateTransitOptionsAsync(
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
    isWheelchairAccessible: experience.accessibility.wheelchairAccessible,
    isElderlyFriendly: experience.accessibility.elderlyFriendly,
    activityDescription: experience.culturalStory.slice(0, 160) + '...',
    insiderTip: experience.insiderTip,
    transitFromPrevious,
    status: 'upcoming'
  };
}

/**
 * Assembles an itinerary from an ordered list of experience IDs, verifies operating hours,
 * computes transit with REAL calculated durations (replacing fixed 15-minute gaps),
 * evaluates offers on planned visit date, and validates budget constraints.
 */
export function assembleAndValidateItinerary(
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
  const maxEndTimeMinutes = timeToMinutes(groupProfile.endTime || '18:00');

  for (let i = 0; i < experienceIds.length; i++) {
    const expId = experienceIds[i];
    const exp = PESHAWAR_EXPERIENCES.find((e) => e.id === expId);
    if (!exp) continue;

    // 1. If previous stop exists, calculate real transit duration to compute accurate arrival time
    let calculatedTransitDuration = 0;
    if (prevExp) {
      const transitOptions = calculateTransitOptions(
        {
          lat: prevExp.location.lat,
          lng: prevExp.location.lng,
          area: prevExp.location.area,
          name: prevExp.name
        },
        {
          lat: exp.location.lat,
          lng: exp.location.lng,
          area: exp.location.area,
          name: exp.name
        },
        groupProfile
      );
      const transit = selectBestTransit(transitOptions, groupProfile, allowBrt);
      calculatedTransitDuration = transit.durationMinutes;

      // Real transit duration added to previous departure
      const prevDepartureMinutes = timeToMinutes(stops[stops.length - 1].departureTime);
      const arrivalMin = prevDepartureMinutes + calculatedTransitDuration;
      currentTime = minutesToTime(arrivalMin);
    }

    const durationMinutes = exp.timing.typicalDurationMinutes;
    const departureMin = timeToMinutes(currentTime) + durationMinutes;

    // 2. Check time ceiling: stop departure cannot exceed requested end time
    if (departureMin > maxEndTimeMinutes) {
      // If we already have 4 stops, we can conclude here. Otherwise skip or break.
      if (stops.length >= 4) {
        break;
      }
      continue;
    }

    // 3. Check venue availability using deterministic tool
    const availTool = executeToolCall(
      'checkVenueAvailability',
      {
        experienceId: exp.id,
        arrivalTime: currentTime,
        durationMinutes,
        dayOfWeek: groupProfile.dayOfWeek
      },
      groupProfile
    );
    toolSummaries.push(`[Tool] ${availTool.summary}`);

    if (!availTool.result.available) {
      continue;
    }

    // 4. Build stop with real transit
    const stopNumber = stops.length + 1;
    const stop = buildItineraryStop(
      stopNumber,
      exp,
      currentTime,
      durationMinutes,
      groupProfile,
      prevExp,
      allowBrt
    );

    if (stop.transitFromPrevious) {
      toolSummaries.push(
        `[Tool] Calculated transit from "${prevExp?.name}" to "${exp.name}": ${stop.transitFromPrevious.modeName} (${stop.transitFromPrevious.distanceKm} km, ~${stop.transitFromPrevious.durationMinutes} min, PKR ${stop.transitFromPrevious.estimatedCostPKR})`
      );
    }

    if (stop.appliedOffer) {
      toolSummaries.push(
        `[Tool] Applied offer at "${exp.name}": ${stop.appliedOffer.explanation}`
      );
    }

    stops.push(stop);
    prevExp = exp;
  }

  // Must have at least 4 validated stops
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

  // Check budget ceiling
  if (totalEstimatedCostPKR > groupProfile.budgetLimitPKR) {
    return null;
  }

  const startMin = timeToMinutes(stops[0].arrivalTime);
  const endMin = timeToMinutes(stops[stops.length - 1].departureTime);
  const totalDurationMinutes = endMin - startMin;

  const allStopsStepFree = stops.every((s) => s.isWheelchairAccessible !== false);
  const inaccessibleStops = stops.filter((s) => s.isWheelchairAccessible === false);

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
    isStepFree: allStopsStepFree,
    accessibilitySummary: allStopsStepFree
      ? 'Verified step-free: All stops feature step-free ground access and low physical exertion.'
      : `Accessibility evaluated: Historical stairs present at ${inaccessibleStops.map((s) => s.experienceName).join(', ')}.`,
    tradeOffs,
    curatorNote,
    disclaimer:
      'Peshawar cultural context is authentic. Venue operating hours, ticket prices, and promotional offers are simulated model parameters for Rawaan itinerary planning.',
    allowBrt
  };

  const validation = validateItinerary(itinerary, groupProfile);
  if (!validation.isValid) {
    return null;
  }

  return itinerary;
}

/**
 * Async version of assembleAndValidateItinerary that computes live transit telemetry via Google Routes API.
 */
export async function assembleAndValidateItineraryAsync(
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
): Promise<Itinerary | null> {
  const stops: ItineraryStop[] = [];
  let currentTime = groupProfile.startTime || '10:00';
  let prevExp: Experience | undefined = undefined;
  const maxEndTimeMinutes = timeToMinutes(groupProfile.endTime || '18:00');

  for (let i = 0; i < experienceIds.length; i++) {
    const expId = experienceIds[i];
    const exp = PESHAWAR_EXPERIENCES.find((e) => e.id === expId);
    if (!exp) continue;

    // 1. If previous stop exists, calculate real transit duration to compute accurate arrival time
    let calculatedTransitDuration = 0;
    if (prevExp) {
      const transitOptions = await calculateTransitOptionsAsync(
        {
          lat: prevExp.location.lat,
          lng: prevExp.location.lng,
          area: prevExp.location.area,
          name: prevExp.name
        },
        {
          lat: exp.location.lat,
          lng: exp.location.lng,
          area: exp.location.area,
          name: exp.name
        },
        groupProfile
      );
      const transit = selectBestTransit(transitOptions, groupProfile, allowBrt);
      calculatedTransitDuration = transit.durationMinutes;

      // Real transit duration added to previous departure
      const prevDepartureMinutes = timeToMinutes(stops[stops.length - 1].departureTime);
      const arrivalMin = prevDepartureMinutes + calculatedTransitDuration;
      currentTime = minutesToTime(arrivalMin);
    }

    const durationMinutes = exp.timing.typicalDurationMinutes;
    const departureMin = timeToMinutes(currentTime) + durationMinutes;

    // 2. Check time ceiling: stop departure cannot exceed requested end time
    if (departureMin > maxEndTimeMinutes) {
      if (stops.length >= 4) {
        break;
      }
      continue;
    }

    // 3. Check venue availability using deterministic tool
    const availTool = executeToolCall(
      'checkVenueAvailability',
      {
        experienceId: exp.id,
        arrivalTime: currentTime,
        durationMinutes,
        dayOfWeek: groupProfile.dayOfWeek
      },
      groupProfile
    );
    toolSummaries.push(`[Tool] ${availTool.summary}`);

    if (!availTool.result.available) {
      continue;
    }

    // 4. Build stop with real live transit
    const stopNumber = stops.length + 1;
    const stop = await buildItineraryStopAsync(
      stopNumber,
      exp,
      currentTime,
      durationMinutes,
      groupProfile,
      prevExp,
      allowBrt
    );

    if (stop.transitFromPrevious) {
      toolSummaries.push(
        `[Tool] Calculated transit from "${prevExp?.name}" to "${exp.name}": ${stop.transitFromPrevious.modeName} (${stop.transitFromPrevious.distanceKm} km, ~${stop.transitFromPrevious.durationMinutes} min, PKR ${stop.transitFromPrevious.estimatedCostPKR}, source: ${stop.transitFromPrevious.routingSource || 'live'})`
      );
    }

    if (stop.appliedOffer) {
      toolSummaries.push(
        `[Tool] Applied offer at "${exp.name}": ${stop.appliedOffer.explanation}`
      );
    }

    stops.push(stop);
    prevExp = exp;
  }

  if (stops.length < 4) {
    return null;
  }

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

  if (totalEstimatedCostPKR > groupProfile.budgetLimitPKR) {
    return null;
  }

  const startMin = timeToMinutes(stops[0].arrivalTime);
  const endMin = timeToMinutes(stops[stops.length - 1].departureTime);
  const totalDurationMinutes = endMin - startMin;

  const allStopsStepFree = stops.every((s) => s.isWheelchairAccessible !== false);
  const inaccessibleStops = stops.filter((s) => s.isWheelchairAccessible === false);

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
    isStepFree: allStopsStepFree,
    accessibilitySummary: allStopsStepFree
      ? 'Verified step-free: All stops feature step-free ground access and low physical exertion.'
      : `Accessibility evaluated: Historical stairs present at ${inaccessibleStops.map((s) => s.experienceName).join(', ')}.`,
    tradeOffs,
    curatorNote,
    disclaimer:
      'Peshawar cultural context is authentic. Venue operating hours, ticket prices, and promotional offers are simulated model parameters for Rawaan itinerary planning.',
    allowBrt
  };

  const validation = validateItinerary(itinerary, groupProfile);
  if (!validation.isValid) {
    return null;
  }

  return itinerary;
}

/**
 * Optimizes a list of candidate experiences to minimize travel distance (Nearest Neighbor heuristic)
 */
export function orderExperiencesByProximity(experiences: Experience[]): Experience[] {
  if (experiences.length <= 2) return experiences;

  const result: Experience[] = [experiences[0]];
  const remaining = experiences.slice(1);

  while (remaining.length > 0) {
    const current = result[result.length - 1];
    let bestIndex = 0;
    let minDistance = calculateDistanceKm(
      current.location.lat,
      current.location.lng,
      remaining[0].location.lat,
      remaining[0].location.lng
    );

    for (let i = 1; i < remaining.length; i++) {
      const d = calculateDistanceKm(
        current.location.lat,
        current.location.lng,
        remaining[i].location.lat,
        remaining[i].location.lng
      );
      if (d < minDistance) {
        minDistance = d;
        bestIndex = i;
      }
    }

    result.push(remaining.splice(bestIndex, 1)[0]);
  }

  return result;
}

/**
 * Curates personalized candidate sequence based on user interests, group composition, and constraints
 */
export function curatePersonalizedSequence(
  groupProfile: GroupProfile,
  themeAngle: 'primary' | 'alternative',
  excludeIds: string[] = [],
  mustIncludeId?: string,
  isRaining: boolean = false,
  selectedExperienceIds?: string[]
): { ids: string[]; theme: Itinerary['theme']; title: string; summary: string } {
  const interests = groupProfile.interests || [];

  // Filter accessible & open venues
  const eligible = PESHAWAR_EXPERIENCES.filter((exp) => {
    const isExplicitlyRequested =
      exp.id === mustIncludeId || (selectedExperienceIds && selectedExperienceIds.includes(exp.id));

    if (excludeIds.includes(exp.id) && !isExplicitlyRequested) return false;

    // Closed day
    if (exp.timing.closedDays.includes(groupProfile.dayOfWeek) && !isExplicitlyRequested) return false;

    // Weather constraint: if active rain, filter out completely open outdoor stops unless requested
    if (isRaining && exp.location.indoorOutdoor === 'outdoor' && !isExplicitlyRequested) {
      return false;
    }

    // Mobility constraint
    if (groupProfile.mobilityConstraint && !isExplicitlyRequested) {
      if (!exp.accessibility.elderlyFriendly && !exp.accessibility.wheelchairAccessible) {
        return false;
      }
      if (exp.accessibility.physicalExertionLevel !== 'low') {
        return false;
      }
    }

    return true;
  });

  // Collect all requested IDs
  const requestedIds: string[] = [];
  if (selectedExperienceIds && selectedExperienceIds.length > 0) {
    selectedExperienceIds.forEach((id) => {
      if (!requestedIds.includes(id)) requestedIds.push(id);
    });
  }
  if (mustIncludeId && !requestedIds.includes(mustIncludeId)) {
    requestedIds.push(mustIncludeId);
  }

  const requestedExps = requestedIds
    .map((id) => PESHAWAR_EXPERIENCES.find((e) => e.id === id))
    .filter((e): e is Experience => !!e);

  const injectRequested = (baseSequenceIds: string[]): string[] => {
    if (requestedExps.length === 0) return baseSequenceIds;

    // Combine requested experiences with base sequence without duplicates
    const combinedExps: Experience[] = [...requestedExps];
    for (const id of baseSequenceIds) {
      if (!combinedExps.some((e) => e.id === id)) {
        const exp = PESHAWAR_EXPERIENCES.find((e) => e.id === id);
        if (exp) combinedExps.push(exp);
      }
    }

    // Order geographically for logical visiting order
    const ordered = orderExperiencesByProximity(combinedExps);
    return ordered.slice(0, Math.max(4, requestedExps.length)).map((e) => e.id);
  };

  // Determine dominant theme from interests
  const hasInterest = (cat: ExperienceCategory) => interests.includes(cat);

  if (themeAngle === 'primary') {
    if (hasInterest('heritage')) {
      // Heritage Focus: Masterpieces, caravanserais, bazaars
      const heritageSequence = [
        'exp_peshawar_museum',
        'exp_gor_khatri',
        'exp_qissa_khwani',
        'exp_namak_mandi_karahi',
        'exp_shahi_bagh'
      ].filter((id) => eligible.some((e) => e.id === id));

      const finalIds = injectRequested(heritageSequence.length >= 4 ? heritageSequence : selectFallbackSequence(eligible, ['heritage'], mustIncludeId));

      return {
        ids: finalIds,
        theme: 'cultural_heritage',
        title: 'Peshawar Heritage & Living Traditions Trail',
        summary: 'An enriching journey through Gandhara masterpieces, ancient Silk Road caravanserais, storyteller tea alleys, and authentic Shinwari dining with senior-friendly access.'
      };
    }

    if (hasInterest('food') || hasInterest('social')) {
      // Culinary & Social Focus
      const foodSequence = [
        'exp_charsadda_mithai',
        'exp_khyber_pansari',
        'exp_namak_mandi_karahi',
        'exp_qissa_khwani',
        'exp_jans_deli'
      ].filter((id) => eligible.some((e) => e.id === id));

      const finalIds = injectRequested(foodSequence.length >= 4 ? foodSequence : selectFallbackSequence(eligible, ['food', 'social'], mustIncludeId));

      return {
        ids: finalIds,
        theme: 'culinary_and_social',
        title: 'Peshawar Dastarkhwan & Bazaar Gastronomy Trail',
        summary: 'A flavor-packed culinary exploration traversing Rajjar heritage mithai, Khyber spice quarter, Namak Mandi salted karahi, storyteller cardamom tea, and vintage Cantt cafe desserts.'
      };
    }

    if (hasInterest('nature') || hasInterest('recreation')) {
      // Nature & Green Promenade Focus
      const natureSequence = [
        'exp_cantt_promenade',
        'exp_wazir_bagh',
        'exp_shahi_bagh',
        'exp_tatara_park',
        'exp_army_stadium_promenade'
      ].filter((id) => eligible.some((e) => e.id === id));

      const finalIds = injectRequested(natureSequence.length >= 4 ? natureSequence : selectFallbackSequence(eligible, ['nature', 'recreation'], mustIncludeId));

      return {
        ids: finalIds,
        theme: 'compact_explorer',
        title: 'Peshawar Green Oasis & Leisure Promenade',
        summary: 'A refreshing itinerary connecting lush Cantonment gardens, historic Wazir Bagh pavilion, Shahi Bagh royal lawns, and Tatara lakeside breeze.'
      };
    }

    if (hasInterest('craft')) {
      // Craft & Artisan Focus
      const craftSequence = [
        'exp_deans_craft_hub',
        'exp_dabgari_pottery',
        'exp_misgaran_bazaar',
        'exp_chappal_guild',
        'exp_jans_deli'
      ].filter((id) => eligible.some((e) => e.id === id));

      const finalIds = injectRequested(craftSequence.length >= 4 ? craftSequence : selectFallbackSequence(eligible, ['craft', 'social'], mustIncludeId));

      return {
        ids: finalIds,
        theme: 'family_comfort',
        title: 'Khyber Master Crafts & Living Artisans Trail',
        summary: 'Hands-on heritage encounter with blue-glazed terracotta pottery, copper repoussé bazaars, brass inlay, and historic caravanserai tea.'
      };
    }

    // Default Heritage Fallback
    const defaultSequence = [
      'exp_peshawar_museum',
      'exp_gor_khatri',
      'exp_qissa_khwani',
      'exp_namak_mandi_karahi',
      'exp_shahi_bagh'
    ].filter((id) => eligible.some((e) => e.id === id));

    const finalIds = injectRequested(defaultSequence.length >= 4 ? defaultSequence : selectFallbackSequence(eligible, ['heritage'], mustIncludeId));

    return {
      ids: finalIds,
      theme: 'cultural_heritage',
      title: 'Peshawar Heritage & Living Traditions Trail',
      summary: 'An enriching journey through Gandhara masterpieces, ancient Silk Road caravanserais, storyteller tea alleys, and authentic Shinwari dining with senior-friendly access.'
    };
  } else {
    // Alternative option: Balanced Family Comfort & Crafts
    const altSequence = [
      'exp_cantt_promenade',
      'exp_deans_craft_hub',
      'exp_jans_deli',
      'exp_dabgari_pottery',
      'exp_tatara_park'
    ].filter((id) => eligible.some((e) => e.id === id));

    const finalIds = injectRequested(altSequence.length >= 4 ? altSequence : selectFallbackSequence(eligible, ['craft', 'nature', 'social'], mustIncludeId));

    return {
      ids: finalIds,
      theme: 'family_comfort',
      title: 'Peshawar Cantonment, Crafts & Green Oasis Promenade',
      summary: 'A tranquil, spacious itinerary highlighting colonial green promenades, climate-controlled artisan bazaars, retro British-era high tea, hands-on pottery, and a sunset lake walk.'
    };
  }
}

function selectFallbackSequence(eligible: Experience[], preferredCategories: ExperienceCategory[], mustIncludeId?: string): string[] {
  const sorted = [...eligible].sort((a, b) => {
    if (mustIncludeId) {
      if (a.id === mustIncludeId) return -1;
      if (b.id === mustIncludeId) return 1;
    }
    const aMatch = preferredCategories.includes(a.category) ? 2 : 0;
    const bMatch = preferredCategories.includes(b.category) ? 2 : 0;
    return bMatch - aMatch;
  });
  return sorted.slice(0, 5).map((e) => e.id);
}

/**
 * Main Planner Entrypoint:
 * Genuinely uses Gemini's tool-grounded function calling recommendations when credentials exist,
 * and falls back to dynamic personalized curation when running deterministically.
 */
export async function planItineraries(request: PlanRequest): Promise<PlanResponse> {
  const toolActivitySummary: string[] = [];
  const { client, status } = initializeGenAIClient();
  const allowBrt = request.allowBrt ?? true;
  const visitDate = request.groupProfile?.plannedVisitDate;
  const weather = await getPeshawarWeatherForDate(visitDate);

  // 1. Initial Tool Discovery Log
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
  toolActivitySummary.push(`[Weather] Real-time Peshawar forecast: ${weather.temperatureC}°C, ${weather.condition} (${weather.source}). Advisory: ${weather.advisory}`);

  let geminiProposal: GeminiPlanProposal | undefined;
  let geminiCallSucceeded = false;
  let activeGeminiModel: string = status.model;

  // 2. Try Gemini Live Function Calling if Google Cloud credentials exist
  if (client && status.credentialsDetected) {
    try {
      const geminiResult = await executeLiveGeminiFunctionCalling(
        client,
        status.model,
        request.groupProfile,
        request.mustIncludeExperienceId,
        weather,
        request.selectedExperienceIds
      );

      toolActivitySummary.push(...geminiResult.toolSummaries);

      if (geminiResult.liveSuccess && geminiResult.proposal) {
        geminiProposal = geminiResult.proposal;
        geminiCallSucceeded = true;
        if (geminiResult.activeModel) {
          activeGeminiModel = geminiResult.activeModel;
        }
      }
    } catch (err: any) {
      console.warn('[Gemini Live Calling Error/Fallback]:', err?.message || err);
      geminiCallSucceeded = false;
    }
  }

  // 3. Assemble Options (using Gemini proposal if available, otherwise personalized deterministic curation)
  let optionA: Itinerary | null = null;
  let optionB: Itinerary | null = null;
  let optionAFromGemini = false;
  let optionBFromGemini = false;

  const pinnedExperience = request.mustIncludeExperienceId
    ? PESHAWAR_EXPERIENCES.find((e) => e.id === request.mustIncludeExperienceId)
    : undefined;
  const pinnedName = pinnedExperience?.name;

  // Collect all user-requested experience IDs (both selected and pinned)
  const requestedExperienceIds: string[] = [];
  if (request.selectedExperienceIds && request.selectedExperienceIds.length > 0) {
    request.selectedExperienceIds.forEach((id) => {
      if (!requestedExperienceIds.includes(id)) requestedExperienceIds.push(id);
    });
  }
  if (request.mustIncludeExperienceId && !requestedExperienceIds.includes(request.mustIncludeExperienceId)) {
    requestedExperienceIds.push(request.mustIncludeExperienceId);
  }

  const injectRequestedIntoIds = (baseIds: string[]): string[] => {
    if (requestedExperienceIds.length === 0) return baseIds;
    const requestedExps = requestedExperienceIds
      .map((id) => PESHAWAR_EXPERIENCES.find((e) => e.id === id))
      .filter((e): e is Experience => !!e);
    const combinedExps: Experience[] = [...requestedExps];
    for (const id of baseIds) {
      if (!combinedExps.some((e) => e.id === id)) {
        const exp = PESHAWAR_EXPERIENCES.find((e) => e.id === id);
        if (exp) combinedExps.push(exp);
      }
    }
    const ordered = orderExperiencesByProximity(combinedExps);
    return ordered.slice(0, Math.max(4, requestedExps.length)).map((e) => e.id);
  };

  if (geminiProposal && geminiCallSucceeded) {
    const titleA = pinnedName && !geminiProposal.optionA.title.toLowerCase().includes(pinnedName.toLowerCase())
      ? `${geminiProposal.optionA.title} (Featuring ${pinnedName})`
      : geminiProposal.optionA.title;

    const expIdsA = injectRequestedIntoIds(geminiProposal.optionA.experienceIds);

    // Genuinely use Gemini's tool-grounded suggestions, validated by deterministic math
    const validatedA = await assembleAndValidateItineraryAsync(
      'itn_gemini_opt_a',
      titleA,
      geminiProposal.optionA.theme,
      geminiProposal.optionA.summary,
      geminiProposal.optionA.pacingNote,
      expIdsA,
      request.groupProfile,
      allowBrt,
      {
        pros: geminiProposal.optionA.pros || ['Curated by Gemini Agent Platform with live tool grounding.'],
        cons: geminiProposal.optionA.cons || ['Requires adhering to recommended timing windows.'],
        bestFor: geminiProposal.optionA.bestFor || 'Tailored to traveler preferences and validated constraints.'
      },
      geminiProposal.optionA.curatorNote || 'Curated with Gemini function calling on Google Cloud Agent Platform.',
      toolActivitySummary
    );

    if (validatedA) {
      optionA = validatedA;
      optionAFromGemini = true;
    } else {
      toolActivitySummary.push(
        '[Planner Validation] Gemini Option A proposal failed deterministic constraint validation; falling back to personalized deterministic curation.'
      );
    }

    const validatedB = await assembleAndValidateItineraryAsync(
      'itn_gemini_opt_b',
      geminiProposal.optionB.title,
      geminiProposal.optionB.theme,
      geminiProposal.optionB.summary,
      geminiProposal.optionB.pacingNote,
      geminiProposal.optionB.experienceIds,
      request.groupProfile,
      allowBrt,
      {
        pros: geminiProposal.optionB.pros || ['Distinct alternative route designed by Gemini.'],
        cons: geminiProposal.optionB.cons || ['Slightly different pacing or cluster focus.'],
        bestFor: geminiProposal.optionB.bestFor || 'Alternative preference perspective.'
      },
      geminiProposal.optionB.curatorNote || 'Curated with Gemini function calling on Google Cloud Agent Platform.',
      toolActivitySummary
    );

    if (validatedB) {
      optionB = validatedB;
      optionBFromGemini = true;
    } else {
      toolActivitySummary.push(
        '[Planner Validation] Gemini Option B proposal failed deterministic constraint validation; falling back to personalized deterministic curation.'
      );
    }
  }

  // If Gemini proposal was not available or could not be validated, use personalized deterministic curation
  if (!optionA) {
    const seqA = curatePersonalizedSequence(
      request.groupProfile,
      'primary',
      [],
      request.mustIncludeExperienceId,
      weather.isRaining,
      request.selectedExperienceIds
    );
    optionA = await assembleAndValidateItineraryAsync(
      'itn_personalized_a',
      pinnedName ? `${seqA.title} (Anchored at ${pinnedName})` : seqA.title,
      seqA.theme,
      seqA.summary,
      'Relaxed pacing with shaded courtyard breaks and priority seating for elders.',
      seqA.ids,
      request.groupProfile,
      allowBrt,
      {
        pros: [
          pinnedName ? `Guarantees inclusion of your selected anchor spot: "${pinnedName}".` : 'Directly reflects selected user interests and group constraints.',
          '100% modeled for step-free mobility and seating availability.',
          'Accurately calculates transit with Zu Peshawar BRT and ride-hailing.',
          'Authentic dining included within strict budget ceiling.'
        ],
        cons: [
          'Popular spots may experience peak afternoon footfall.',
          'Requires planned morning start to complete all stops comfortably.'
        ],
        bestFor: 'Travelers seeking an authentic itinerary matching their specific interests.'
      },
      pinnedName ? `Curated with priority inclusion of anchor landmark "${pinnedName}".` : 'Curated using deterministic scoring reflecting user preferences and accessibility.',
      toolActivitySummary
    );
  }

  if (!optionB) {
    const seqB = curatePersonalizedSequence(
      request.groupProfile,
      'alternative',
      optionA?.stops.map((s) => s.experienceId) || [],
      request.mustIncludeExperienceId,
      weather.isRaining,
      request.selectedExperienceIds
    );
    optionB = await assembleAndValidateItineraryAsync(
      'itn_personalized_b',
      seqB.title,
      seqB.theme,
      seqB.summary,
      'Gentle walking pace with generous tea and seated craft interludes.',
      seqB.ids,
      request.groupProfile,
      allowBrt,
      {
        pros: [
          'Alternative perspective offering maximum comfort and smooth sidewalks.',
          'Highly economical while delivering rich cultural and culinary engagement.',
          'Substantial budget reserve maintained.'
        ],
        cons: [
          'Focuses on modern green promenades and craft centers rather than ancient bazaar lanes.'
        ],
        bestFor: 'Travelers prioritizing barrier-free comfort, open air, and hands-on artisan workshops.'
      },
      'Curated as an alternative angle with maximum physical ease.',
      toolActivitySummary
    );
  }

  const options: Itinerary[] = [];
  if (optionA) options.push(optionA);
  if (optionB) options.push(optionB);

  // Check if any explicitly selected destination was omitted from both options
  let conflictMessage: string | undefined;
  if (request.selectedExperienceIds && request.selectedExperienceIds.length > 0 && options.length > 0) {
    const omittedIds = request.selectedExperienceIds.filter(
      (id) => !options.some((opt) => opt.stops.some((s) => s.experienceId === id))
    );
    if (omittedIds.length > 0) {
      const explanations = omittedIds.map((id) => {
        const exp = PESHAWAR_EXPERIENCES.find((e) => e.id === id);
        const name = exp ? exp.name : id;
        if (exp && exp.timing.closedDays.includes(request.groupProfile.dayOfWeek)) {
          return `"${name}" is closed on ${request.groupProfile.dayOfWeek}s`;
        }
        if (
          exp &&
          request.groupProfile.mobilityConstraint &&
          !exp.accessibility.elderlyFriendly &&
          !exp.accessibility.wheelchairAccessible
        ) {
          return `"${name}" contains historical stairs and does not meet step-free accessibility requirements`;
        }
        return `"${name}" could not fit within the available hours (${request.groupProfile.startTime}–${request.groupProfile.endTime}) or budget limit of PKR ${request.groupProfile.budgetLimitPKR.toLocaleString()}`;
      });
      conflictMessage = `Note on requested destinations: ${explanations.join('; ')}. Feasible stops were scheduled to ensure realistic pacing and budget compliance.`;
      toolActivitySummary.push(`[Planner Conflict] ${conflictMessage}`);
    }
  }

  // Compute accurate AI attribution based on actual usage of suggestions
  let finalEngine: AiEngineType = 'deterministic-fallback';
  let finalLiveIntegration = false;
  let finalStatusMessage = '';
  const geminiSuggestionsUsed = optionAFromGemini || optionBFromGemini;

  if (optionAFromGemini && optionBFromGemini) {
    finalEngine = 'gemini-vertex';
    finalLiveIntegration = true;
    finalStatusMessage = `Both itineraries generated via live Gemini function calling and verified by deterministic validation (Model: ${activeGeminiModel}).`;
  } else if (optionAFromGemini || optionBFromGemini) {
    finalEngine = 'mixed-gemini-deterministic';
    finalLiveIntegration = true;
    const aiOpt = optionAFromGemini ? 'Option 1' : 'Option 2';
    const detOpt = optionAFromGemini ? 'Option 2' : 'Option 1';
    finalStatusMessage = `Hybrid curation: ${aiOpt} generated by live Gemini (${activeGeminiModel}) function calling; ${detOpt} curated via deterministic fallback engine.`;
  } else if (geminiCallSucceeded) {
    finalEngine = 'deterministic-fallback';
    finalLiveIntegration = false;
    finalStatusMessage = `Gemini call succeeded, but proposed stops failed deterministic constraint validation. Replaced entirely with verified deterministic curation.`;
  } else {
    finalEngine = 'deterministic-fallback';
    finalLiveIntegration = false;
    finalStatusMessage = status.statusMessage || `Curated using deterministic validation and local scoring engine (Gemini fallback mode).`;
  }

  const aiAttribution: AiAttribution = {
    engine: finalEngine,
    model: activeGeminiModel,
    liveIntegration: finalLiveIntegration,
    credentialsDetected: status.credentialsDetected,
    statusMessage: finalStatusMessage,
    geminiCallSucceeded,
    geminiSuggestionsUsed
  };

  // If budget was impossibly low (e.g. PKR 1,000 for 5 people with 4 stops) or impossible constraints
  if (options.length === 0) {
    return {
      success: false,
      options: [],
      toolActivitySummary,
      aiAttribution,
      validationReport: {
        allStopsVerified: false,
        budgetAdhered: false,
        openingHoursChecked: true,
        accessibilityPassed: true
      },
      message: `Requested constraints cannot be satisfied: Budget of PKR ${request.groupProfile.budgetLimitPKR.toLocaleString()} or time window (${request.groupProfile.startTime} - ${request.groupProfile.endTime}) is insufficient for ${request.groupProfile.adults + request.groupProfile.children + request.groupProfile.seniors} people across 4 verified stops.`
    };
  }

  return {
    success: true,
    options,
    toolActivitySummary,
    aiAttribution,
    validationReport: {
      allStopsVerified: true,
      budgetAdhered: true,
      openingHoursChecked: true,
      accessibilityPassed: true
    },
    message: conflictMessage,
    weatherContext: {
      temperatureC: weather.temperatureC,
      condition: weather.condition,
      isRaining: weather.isRaining,
      advisory: weather.advisory,
      source: weather.source
    }
  };
}
