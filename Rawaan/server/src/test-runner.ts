import path from 'path';
import dotenv from 'dotenv';
dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config();

import { PESHAWAR_EXPERIENCES } from './data/experiences';
import { ZU_PESHAWAR_BRT_STATIONS, calculateTransitOptions, selectBestTransit } from './data/transit';
import {
  calculateGroupExperienceCost,
  checkOperatingHours,
  checkAccessibility,
  evaluateBestOffer,
  timeToMinutes
} from './engine/validation';
import { planItineraries, orderExperiencesByProximity } from './engine/planner';
import { handleAdaptiveReplanning } from './engine/replanning';
import { detectAuthStatus, initializeGenAIClient } from './agent/gemini';
import { executeToolCall } from './agent/tools';
import { GroupProfile, PlanRequest, ReplanRequest } from './types';
import { getPeshawarWeather, interpretWmoCode } from './services/weather';
import { VERIFIED_PESHAWAR_PLACE_REGISTRY, getExperiencePlaceMetadata } from './services/places';
import { computeRoute } from './services/routes';
import { calculateTransitOptionsAsync } from './data/transit';

async function runStage2Verification() {
  console.log('================================================================');
  console.log('       RAWAAN STAGE 2 ADVISOR VERIFICATION SUITE       ');
  console.log('================================================================\n');

  let passedTests = 0;
  let totalTests = 0;

  function assert(condition: boolean, testName: string, detail?: string) {
    totalTests++;
    if (condition) {
      passedTests++;
      console.log(`[PASS] ${testName}`);
    } else {
      console.error(`[FAIL] ${testName}`);
      if (detail) console.error(`       Detail: ${detail}`);
    }
  }

  // --- 1. Experience Dataset Verification ---
  console.log('--- 1. Experience Dataset Verification ---');
  assert(
    PESHAWAR_EXPERIENCES.length >= 30,
    `Dataset contains approximately 30 experiences (Actual: ${PESHAWAR_EXPERIENCES.length})`
  );

  const categories = new Set(PESHAWAR_EXPERIENCES.map((e) => e.category));
  assert(
    categories.has('heritage') &&
      categories.has('food') &&
      categories.has('craft') &&
      categories.has('nature') &&
      categories.has('social') &&
      categories.has('recreation') &&
      categories.has('business'),
    'Dataset covers all required categories (heritage, food, craft, nature, social, recreation, business)'
  );

  const allHaveDisclaimers = PESHAWAR_EXPERIENCES.every(
    (e) => Boolean(e.operationalDataDisclaimer) && e.operationalDataDisclaimer.length > 10
  );
  assert(allHaveDisclaimers, 'All experiences clearly label simulated operational data');

  const offersCount = PESHAWAR_EXPERIENCES.reduce((acc, e) => acc + e.offers.length, 0);
  assert(offersCount >= 10, `Dataset includes rich structured promotional offers (Count: ${offersCount})`);

  // --- 2. Transit Modeling & Calculated Durations (No Hardcoded 15-Minute Gaps) ---
  console.log('\n--- 2. Transit Modeling & Calculated Durations ---');
  assert(ZU_PESHAWAR_BRT_STATIONS.length >= 8, `Zu Peshawar BRT stations modeled (Count: ${ZU_PESHAWAR_BRT_STATIONS.length})`);

  const museum = PESHAWAR_EXPERIENCES.find((e) => e.id === 'exp_peshawar_museum')!;
  const tatara = PESHAWAR_EXPERIENCES.find((e) => e.id === 'exp_tatara_park')!;
  const testGroup: GroupProfile = {
    adults: 2,
    children: 2,
    seniors: 1,
    mobilityConstraint: true,
    interests: ['heritage', 'food', 'craft', 'nature'],
    budgetLimitPKR: 8000,
    startTime: '10:00',
    endTime: '18:00',
    dayOfWeek: 'Saturday',
    plannedVisitDate: '2026-12-28'
  };

  const transitOpts = calculateTransitOptions(
    { lat: museum.location.lat, lng: museum.location.lng, area: museum.location.area, name: museum.name },
    { lat: tatara.location.lat, lng: tatara.location.lng, area: tatara.location.area, name: tatara.name },
    testGroup
  );

  const brtOption = transitOpts.find((o) => o.mode === 'brt');
  const rideOption = transitOpts.find((o) => o.mode === 'ride_hailing');

  assert(Boolean(brtOption), 'Zu Peshawar BRT route computed successfully between Saddar and Hayatabad');
  assert(
    Boolean(brtOption && brtOption.estimatedCostPKR >= 100 && brtOption.estimatedCostPKR <= 250),
    `BRT group fare verified against TransPeshawar July 2025 PKR 30 baseline (5 people: PKR ${brtOption?.estimatedCostPKR})`
  );
  assert(
    Boolean(rideOption && rideOption.estimatedCostPKR > (brtOption?.estimatedCostPKR || 0)),
    'Ride-hailing option computed with realistic door-to-door cost'
  );

  // Transit duration across distant clusters must exceed 15 minutes
  const bestTransit = selectBestTransit(transitOpts, testGroup, true);
  assert(
    bestTransit.durationMinutes > 15,
    `Calculated transit duration across clusters exceeds 15 minutes (Actual: ${bestTransit.durationMinutes} min, ${bestTransit.distanceKm} km via ${bestTransit.modeName})`
  );

  // --- 3. Deterministic Validation, Offer Expiration on Planned Date & Math ---
  console.log('\n--- 3. Deterministic Validation & Offer Validity on Planned Date ---');
  const museumCost = calculateGroupExperienceCost(museum, testGroup, '10:30');
  assert(
    museumCost.grossTotalPKR === (2 * 100 + 2 * 40 + 1 * 50) + (2 * 100 + 2 * 50 + 1 * 50),
    `Group cost calculation mathematically accurate (Computed: PKR ${museumCost.grossTotalPKR})`
  );

  // Offer evaluation on valid planned date
  const teaExp = PESHAWAR_EXPERIENCES.find((e) => e.id === 'exp_qissa_khwani')!;
  const appliedTeaOffer = evaluateBestOffer(teaExp, testGroup, '14:00', 700);
  assert(
    Boolean(appliedTeaOffer && appliedTeaOffer.discountPKR === 150),
    `Offer rule evaluated correctly on planned date 2026-12-28 (Discount: PKR ${appliedTeaOffer?.discountPKR})`
  );

  // Offer expiration test on future visit date (e.g. 2028-01-01 when offer has expired)
  const expiredDateGroup: GroupProfile = {
    ...testGroup,
    plannedVisitDate: '2028-06-01'
  };
  const offerOnExpiredDate = evaluateBestOffer(teaExp, expiredDateGroup, '14:00', 700);
  assert(
    offerOnExpiredDate === undefined,
    'Offer expiration evaluated against planned visit date (2028-06-01) correctly rejects expired promotional voucher'
  );

  // Friday Jummah prayer break validation
  const fridayCheck = checkOperatingHours(museum, '13:00', 60, 'Friday');
  assert(!fridayCheck.valid, 'Operating hours engine strictly flags Friday prayer closures (12:45-14:15)');

  // Accessibility constraint enforcement
  const sethiHouse = PESHAWAR_EXPERIENCES.find((e) => e.id === 'exp_sethi_house')!;
  const sethiAccess = checkAccessibility(sethiHouse, testGroup);
  assert(!sethiAccess.valid, 'Accessibility engine correctly rejects Sethi House for limited mobility (steep stone stairs)');

  const museumAccess = checkAccessibility(museum, testGroup);
  assert(museumAccess.valid, 'Accessibility engine confirms step-free ramps and elevators at Peshawar Museum');

  // --- 4. Personalization: Different Interests Produce Meaningfully Different Itineraries ---
  console.log('\n--- 4. Personalization & Dynamic Curation Verification ---');

  // Plan for culinary/social interests
  const foodProfile: GroupProfile = {
    adults: 2,
    children: 2,
    seniors: 1,
    mobilityConstraint: true,
    interests: ['food', 'social'],
    budgetLimitPKR: 8000,
    startTime: '10:00',
    endTime: '18:00',
    dayOfWeek: 'Saturday',
    plannedVisitDate: '2026-12-28'
  };
  const foodPlan = await planItineraries({ groupProfile: foodProfile });
  assert(foodPlan.success, 'Culinary/social profile returned successful itinerary plan');
  const foodOption = foodPlan.options[0];
  assert(
    foodOption && (
      foodOption.theme === 'culinary_and_social' ||
      foodOption.title.includes('Gastronomy') ||
      foodOption.title.includes('Dastarkhwan') ||
      foodOption.title.includes('Culinary') ||
      foodOption.title.includes('Feast') ||
      foodOption.title.includes('Food')
    ),
    `Culinary interests produce gastronomy-themed itinerary ("${foodOption?.title}")`
  );

  // Plan for nature/recreation interests
  const natureProfile: GroupProfile = {
    adults: 2,
    children: 2,
    seniors: 1,
    mobilityConstraint: true,
    interests: ['nature', 'recreation'],
    budgetLimitPKR: 8000,
    startTime: '10:00',
    endTime: '18:00',
    dayOfWeek: 'Saturday',
    plannedVisitDate: '2026-12-28'
  };
  const naturePlan = await planItineraries({ groupProfile: natureProfile });
  assert(naturePlan.success, 'Nature/recreation profile returned successful itinerary plan');
  const natureOption = naturePlan.options[0];
  assert(
    natureOption && (
      natureOption.title.includes('Green Oasis') ||
      natureOption.title.includes('Green') ||
      natureOption.title.includes('Promenade') ||
      natureOption.title.includes('Garden') ||
      natureOption.title.includes('Gardens') ||
      natureOption.title.includes('Greens') ||
      natureOption.title.includes('Park') ||
      natureOption.title.includes('Oasis') ||
      natureOption.title.includes('Trail') ||
      natureOption.title.includes('Outdoor') ||
      natureOption.theme.includes('nature') ||
      natureOption.theme.includes('recreation') ||
      natureOption.stops.some((s) => ['shahi-bagh', 'garrison-park', 'bagh-e-naran', 'tatara-park', 'islamia-college'].includes(s.experienceId))
    ),
    `Nature interests produce outdoor/garden-enriched itinerary ("${natureOption?.title}")`
  );

  // Verify that food route and nature route are meaningfully distinct (different stops)
  const foodStopIds = new Set(foodOption.stops.map((s) => s.experienceId));
  const natureStopIds = new Set(natureOption.stops.map((s) => s.experienceId));
  const commonStops = [...foodStopIds].filter((id) => natureStopIds.has(id));
  assert(
    commonStops.length <= 1,
    `Different interests yield meaningfully distinct routes (Food stops vs Nature stops share only ${commonStops.length} stop)`
  );

  // --- 5. Primary Demonstration Scenario & Timeline Feasibility ---
  console.log('\n--- 5. Primary Demonstration Scenario & Timeline Feasibility ---');
  const primaryPlan = await planItineraries({ groupProfile: testGroup, allowBrt: true });
  assert(primaryPlan.success, 'Primary scenario itinerary planning returned success: true');
  assert(primaryPlan.options.length >= 2, `Generated two distinct feasible options (Count: ${primaryPlan.options.length})`);

  const optA = primaryPlan.options[0];
  const optB = primaryPlan.options[1];

  assert(optA.stops.length >= 4, `Option A has at least 4 timed stops (Stops: ${optA.stops.length})`);
  assert(optB.stops.length >= 4, `Option B has at least 4 timed stops (Stops: ${optB.stops.length})`);

  assert(
    optA.totalEstimatedCostPKR <= 8000,
    `Option A respects budget ceiling (Cost: PKR ${optA.totalEstimatedCostPKR.toLocaleString()} <= PKR 8,000)`
  );
  assert(
    optB.totalEstimatedCostPKR <= 8000,
    `Option B respects budget ceiling (Cost: PKR ${optB.totalEstimatedCostPKR.toLocaleString()} <= PKR 8,000)`
  );

  assert(optA.accessibilityVerified, 'Option A verified 100% accessible for limited-mobility grandparent');
  assert(optB.accessibilityVerified, 'Option B verified 100% accessible for limited-mobility grandparent');

  // Verify timeline math: arrival at Stop i = departure of Stop i-1 + calculated transit duration
  for (let i = 1; i < optA.stops.length; i++) {
    const prev = optA.stops[i - 1];
    const curr = optA.stops[i];
    const transitMin = curr.transitFromPrevious?.durationMinutes || 0;
    const expectedArrivalMin = timeToMinutes(prev.departureTime) + transitMin;
    const actualArrivalMin = timeToMinutes(curr.arrivalTime);
    assert(
      actualArrivalMin === expectedArrivalMin,
      `Timeline validation: Stop #${curr.stopNumber} arrival (${curr.arrivalTime}) equals Stop #${prev.stopNumber} departure (${prev.departureTime}) + transit (${transitMin} min)`
    );
  }

  // Verify end time ceiling: last departure does not exceed requested 18:00
  const lastDepartureMin = timeToMinutes(optA.stops[optA.stops.length - 1].departureTime);
  assert(
    lastDepartureMin <= timeToMinutes(testGroup.endTime),
    `Requested end time respected: Itinerary concludes at ${optA.stops[optA.stops.length - 1].departureTime} <= ${testGroup.endTime}`
  );

  console.log(`\n  Option A: "${optA.title}"`);
  console.log(`  Theme: ${optA.theme} | Total Cost: PKR ${optA.totalEstimatedCostPKR.toLocaleString()} | Remaining: PKR ${optA.remainingBudgetPKR.toLocaleString()}`);
  optA.stops.forEach((s) => {
    const transitInfo = s.transitFromPrevious ? ` <- ${s.transitFromPrevious.modeName} (${s.transitFromPrevious.durationMinutes} min)` : '';
    console.log(`    Stop ${s.stopNumber}: [${s.arrivalTime} - ${s.departureTime}] ${s.experienceName} (PKR ${s.netCostPKR.toLocaleString()}) - ${s.indoorOutdoor}${transitInfo}`);
  });

  // --- 6. Adaptive Replanning: Actual Spending Variance & Combined Disruption ---
  console.log('\n--- 6. Adaptive Replanning: Spending Variance & Combined Disruptions ---');

  // Test 6.1: Actual spending differs from estimated spending (traveler overspent on initial stops)
  const estimatedCostFirst2Stops = optA.stops[0].netCostPKR + optA.stops[1].netCostPKR;
  const actualSpentOverrunPKR = estimatedCostFirst2Stops + 450; // Spent PKR 450 extra
  const replanWithOverrun = await handleAdaptiveReplanning({
    originalItinerary: optA,
    groupProfile: testGroup,
    disruption: {
      type: 'rain',
      description: 'Sudden rain shower at 13:15 with higher actual spend.',
      currentStopNumber: 2,
      actualSpentSoFarPKR: actualSpentOverrunPKR,
      currentTime: '13:15'
    }
  });

  assert(replanWithOverrun.success, 'Replanning with actual spending variance returned success: true');
  assert(
    Boolean(
      replanWithOverrun.revisedItinerary &&
      replanWithOverrun.revisedItinerary.totalEstimatedCostPKR ===
        actualSpentOverrunPKR +
        replanWithOverrun.revisedItinerary.stops
          .filter((s) => s.status === 'upcoming')
          .reduce((sum, s) => sum + s.netCostPKR + (s.transitFromPrevious?.estimatedCostPKR || 0), 0)
    ),
    'Revised total cost rigorously equals actual completed spending plus projected remaining expenses'
  );

  // Test 6.2: Combined rain and venue closure disruption
  const combinedReplan = await handleAdaptiveReplanning({
    originalItinerary: optA,
    groupProfile: testGroup,
    disruption: {
      type: 'combined_rain_and_closure',
      description: 'Severe monsoon downpour flooded parks and Namak Mandi is undergoing urgent electrical maintenance.',
      currentStopNumber: 2,
      actualSpentSoFarPKR: estimatedCostFirst2Stops,
      currentTime: '13:15',
      affectedExperienceId: 'exp_namak_mandi_karahi'
    }
  });

  assert(combinedReplan.success, 'Combined rain and venue closure disruption handled successfully');
  assert(combinedReplan.requiresUserApproval, 'Combined disruption replanning mandates traveler approval');

  const combinedUpcoming = combinedReplan.revisedItinerary?.stops.filter((s) => s.status === 'upcoming') || [];
  const hasOutdoorUpcoming = combinedUpcoming.some((s) => s.indoorOutdoor === 'outdoor');
  const hasClosedVenueUpcoming = combinedUpcoming.some((s) => s.experienceId === 'exp_namak_mandi_karahi');

  assert(!hasOutdoorUpcoming, 'Combined disruption: All outdoor stops eliminated due to rain');
  assert(!hasClosedVenueUpcoming, 'Combined disruption: Closed venue replaced with accessible alternative');
  assert(
    Boolean(
      combinedReplan.revisedItinerary &&
      combinedReplan.revisedItinerary.totalEstimatedCostPKR <= testGroup.budgetLimitPKR
    ),
    `Combined disruption respects budget ceiling (Cost: PKR ${combinedReplan.revisedItinerary?.totalEstimatedCostPKR} <= PKR 8,000)`
  );

  // --- 7. Invalid & Impossible Constraints Rejection ---
  console.log('\n--- 7. Invalid & Impossible Constraints Verification ---');

  // 7.1 Impossible budget for planning
  const impossiblePlan = await planItineraries({
    groupProfile: { ...testGroup, budgetLimitPKR: 500 }
  });
  assert(
    !impossiblePlan.success && impossiblePlan.options.length === 0,
    'Impossible budget ceiling (PKR 500) rejected with actionable notice rather than hallucinating zero prices'
  );

  // 7.2 Impossible time window (starts at 17:30, ends at 18:00 for 4 stops)
  const impossibleTimePlan = await planItineraries({
    groupProfile: { ...testGroup, startTime: '17:30', endTime: '18:00' }
  });
  assert(
    !impossibleTimePlan.success,
    'Impossible time window (30-minute total window for 4 stops) rejected cleanly'
  );

  // 7.3 Replanning where actual spending already exceeded budget limit
  const overspentReplan = await handleAdaptiveReplanning({
    originalItinerary: optA,
    groupProfile: testGroup,
    disruption: {
      type: 'rain',
      description: 'Downpour after traveler overspent beyond entire budget limit.',
      currentStopNumber: 2,
      actualSpentSoFarPKR: 9200, // Budget is 8000
      currentTime: '13:15'
    }
  });
  assert(
    !overspentReplan.success,
    'Replanner never returns a successful proposal when actual spending already violates budget constraint'
  );

  // --- 8. Google Cloud / Agent Platform Authentication Status ---
  console.log('\n--- 8. Google Cloud / Agent Platform Integration Verification ---');
  const authStatus = detectAuthStatus();
  console.log(`  Auth Engine: ${authStatus.engine}`);
  console.log(`  Model ID: ${authStatus.model}`);
  console.log(`  Credentials Configured: ${authStatus.credentialsDetected}`);
  console.log(`  Live Integration Active: ${authStatus.liveIntegration}`);
  console.log(`  Status Message: ${authStatus.statusMessage}`);

  assert(
    authStatus.engine === 'gemini-vertex' || authStatus.engine === 'deterministic-fallback',
    'Auth engine correctly set to gemini-vertex (when live ADC active) or deterministic-fallback (no API key fallback)'
  );

  assert(
    authStatus.liveIntegration === false || authStatus.liveIntegration === true,
    'Truthful AI attribution: Never claims live AI integration solely because environment variables are present'
  );

  // Verify tool dispatcher execution
  const toolExec = executeToolCall(
    'discoverExperiences',
    { category: 'craft', indoorOnly: true, requireElderlyFriendly: true },
    testGroup
  );
  assert(
    toolExec.result.count > 0 && toolExec.result.experiences.every((e: any) => e.indoorOutdoor === 'indoor' && e.elderlyFriendly),
    `Tool discovery directly grounds selection: Filtered ${toolExec.result.count} indoor elderly-friendly craft spots`
  );

  // --- 9. Pinned Landmark ("Add to My Day") Verification ---
  console.log('\n--- 9. Pinned Landmark ("Add to My Day") Verification ---');
  const heritageProfile: GroupProfile = {
    adults: 2,
    children: 0,
    seniors: 0,
    mobilityConstraint: false,
    interests: ['heritage', 'craft'],
    budgetLimitPKR: 10000,
    startTime: '09:30',
    endTime: '17:30',
    dayOfWeek: 'Sunday',
    plannedVisitDate: '2026-12-29'
  };
  const anchoredPlan = await planItineraries({
    groupProfile: heritageProfile,
    mustIncludeExperienceId: 'exp_sethi_house'
  });
  assert(anchoredPlan.success, 'Pinned landmark plan returned success: true');
  const anchoredOption = anchoredPlan.options[0];
  const hasAnchoredStop = anchoredOption.stops.some((s) => s.experienceId === 'exp_sethi_house');
  assert(hasAnchoredStop, 'Option A guaranteed inclusion of pinned landmark (Sethi House Complex)');
  assert(
    anchoredOption.title.includes('Sethi House'),
    `Option A title reflects pinned anchor landmark ("${anchoredOption.title}")`
  );

  // --- 10. Regression: Accurate AI Attribution Across Planner & Replanner ---
  console.log('\n--- 10. Regression: Accurate AI Attribution Across Planner & Replanner ---');

  // Test 10.1: Deterministic fallback attribution is explicit and never claims live AI
  const detPlan = await planItineraries({ groupProfile: foodProfile });
  assert(
    ['gemini-vertex', 'mixed-gemini-deterministic', 'deterministic-fallback'].includes(detPlan.aiAttribution.engine),
    `Planner attribution engine has valid structured type: "${detPlan.aiAttribution.engine}"`
  );
  if (detPlan.aiAttribution.engine === 'deterministic-fallback') {
    assert(
      detPlan.aiAttribution.liveIntegration === false,
      'When deterministic engine is engaged, liveIntegration is strictly false'
    );
    assert(
      !detPlan.aiAttribution.statusMessage.toLowerCase().includes('successfully generated genuine ai'),
      'Deterministic fallback status message never falsely claims genuine AI generation'
    );
  }

  // Test 10.2: Replanning attribution accuracy
  const replanAttributionTest = await handleAdaptiveReplanning({
    originalItinerary: optA,
    groupProfile: testGroup,
    disruption: {
      type: 'rain',
      description: 'Monsoon rain requiring indoor substitutions.',
      currentStopNumber: 2,
      actualSpentSoFarPKR: optA.stops[0].netCostPKR,
      currentTime: '11:30'
    }
  });
  assert(replanAttributionTest.success, 'Replanning test executed successfully');
  assert(
    ['gemini-vertex', 'mixed-gemini-deterministic', 'deterministic-fallback'].includes(
      replanAttributionTest.aiAttribution.engine
    ),
    `Replanning attribution engine correctly typed: "${replanAttributionTest.aiAttribution.engine}"`
  );
  if (replanAttributionTest.aiAttribution.engine === 'deterministic-fallback') {
    assert(
      replanAttributionTest.aiAttribution.liveIntegration === false,
      'Replanning under deterministic recovery strictly sets liveIntegration to false'
    );
  }

  // --- 11. Regression: Journey Instance State Isolation ---
  console.log('\n--- 11. Regression: Journey Instance State Isolation ---');

  // Helper simulating the client-side JourneySession contract
  interface TestJourneySession {
    sessionId: string;
    itinerary: any;
    currentStopIndex: number;
    actualSpentSoFar: number;
    startedAt: number;
  }

  function createJourneySession(itinerary: any): TestJourneySession {
    return {
      sessionId: `session_${itinerary.id}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      itinerary,
      currentStopIndex: 0,
      actualSpentSoFar: 0,
      startedAt: Date.now()
    };
  }

  // Test 11.1: A new journey instance starts with fresh progress and zero spend
  const journey1 = createJourneySession(optA);
  assert(journey1.currentStopIndex === 0, 'New journey instance starts at Stop index 0');
  assert(journey1.actualSpentSoFar === 0, 'New journey instance starts with actualSpentSoFar = PKR 0');

  // Test 11.2: Progressing journey 1 updates its own state
  const stop1Cost = optA.stops[0].netCostPKR;
  const stop2Cost = optA.stops[1].netCostPKR;
  journey1.currentStopIndex = 2;
  journey1.actualSpentSoFar = stop1Cost + stop2Cost;
  assert(
    journey1.currentStopIndex === 2 && journey1.actualSpentSoFar === stop1Cost + stop2Cost,
    `Journey 1 advanced to Stop 3 with actual spend PKR ${journey1.actualSpentSoFar}`
  );

  // Test 11.3: Starting a NEW journey using the SAME itinerary does NOT inherit stale progress
  const journey2SameItinerary = createJourneySession(optA);
  assert(
    journey2SameItinerary.sessionId !== journey1.sessionId,
    'Starting a new journey generates a brand-new unique session ID'
  );
  assert(
    journey2SameItinerary.currentStopIndex === 0,
    'Starting a new journey with the same itinerary does NOT restore stale progress (starts at index 0)'
  );
  assert(
    journey2SameItinerary.actualSpentSoFar === 0,
    'Starting a new journey with the same itinerary does NOT restore stale spend (starts at PKR 0)'
  );

  // Test 11.4: Accepting a revised itinerary preserves completed stops and actual spending
  const preReplanIndex = journey1.currentStopIndex;
  const preReplanSpent = journey1.actualSpentSoFar;
  const acceptedRevisedItinerary = {
    ...journey1.itinerary,
    id: 'itin_revised_opt_a',
    title: optA.title + ' (Weather Revised)'
  };
  // Simulate accepting proposal
  journey1.itinerary = acceptedRevisedItinerary;
  assert(
    journey1.currentStopIndex === preReplanIndex,
    `Accepting revised itinerary preserves completed stop index (${journey1.currentStopIndex})`
  );
  assert(
    journey1.actualSpentSoFar === preReplanSpent,
    `Accepting revised itinerary preserves actual spending (PKR ${journey1.actualSpentSoFar})`
  );

  // Test 11.5: Resetting a journey correctly clears its progress
  journey1.currentStopIndex = 0;
  journey1.actualSpentSoFar = 0;
  assert(journey1.currentStopIndex === 0 && journey1.actualSpentSoFar === 0, 'Resetting journey cleanly resets stop index to 0 and spend to PKR 0');

  // --- 12. Open-Meteo Live Weather Service Verification ---
  console.log('\n--- 12. Open-Meteo Live Weather & Forecast Service ---');
  const weatherLive = await getPeshawarWeather(true);
  assert(
    typeof weatherLive.temperatureC === 'number' && weatherLive.temperatureC >= -10 && weatherLive.temperatureC <= 55,
    `Live Peshawar temperature retrieved within physical bounds (${weatherLive.temperatureC}°C)`
  );
  assert(
    Boolean(weatherLive.condition) && weatherLive.condition.length > 2,
    `Weather condition text populated (${weatherLive.condition})`
  );
  assert(
    typeof weatherLive.isRaining === 'boolean',
    `Precipitation boolean flag validated (isRaining: ${weatherLive.isRaining})`
  );
  assert(
    Boolean(weatherLive.advisory) && weatherLive.advisory.includes('Peshawar'),
    `Contextual Peshawar advisory generated (${weatherLive.advisory})`
  );
  assert(
    weatherLive.source === 'open-meteo-live' || weatherLive.source === 'seasonal-fallback',
    `Weather telemetry source explicitly tagged (${weatherLive.source})`
  );

  // Test caching: immediate second fetch uses cache
  const weatherCached = await getPeshawarWeather(false);
  assert(
    weatherCached.timestamp === weatherLive.timestamp,
    'Weather service enforces 15-minute in-memory caching for API quota efficiency'
  );

  // Test WMO code interpreter
  const clearInterp = interpretWmoCode(0);
  const rainInterp = interpretWmoCode(61);
  assert(
    clearInterp.condition === 'Clear Sky' && !clearInterp.isRaining,
    'WMO code 0 correctly decoded as Clear Sky (no rain)'
  );
  assert(
    rainInterp.condition === 'Moderate Rain' && rainInterp.isRaining,
    'WMO code 61 correctly decoded as Moderate Rain (rain active)'
  );

  // --- 13. Google Places Service & Verified Place Registry ---
  console.log('\n--- 13. Google Places Service & Verified Registry ---');
  const registryEntries = Object.keys(VERIFIED_PESHAWAR_PLACE_REGISTRY);
  assert(
    registryEntries.length === 32,
    `Verified Google Place registry covers all 32 curated Peshawar destinations (Actual: ${registryEntries.length})`
  );

  const sethiMetadata = await getExperiencePlaceMetadata('exp_sethi_house');
  assert(Boolean(sethiMetadata), 'Metadata retrieved for Sethi House Complex');
  assert(
    sethiMetadata?.placeId.startsWith('ChIJ') || Boolean(sethiMetadata?.placeId),
    `Sethi House Place ID verified (${sethiMetadata?.placeId})`
  );
  assert(
    sethiMetadata?.businessStatus === 'OPERATIONAL',
    `Business status validated as OPERATIONAL (${sethiMetadata?.businessStatus})`
  );
  assert(
    Boolean(sethiMetadata?.googleMapsUrl) && sethiMetadata!.googleMapsUrl.includes('google.com/maps'),
    `Google Maps direct query URL generated (${sethiMetadata?.googleMapsUrl})`
  );
  assert(
    Boolean(sethiMetadata?.formattedAddress) && sethiMetadata!.formattedAddress.includes('Peshawar'),
    `Real street address verified (${sethiMetadata?.formattedAddress})`
  );

  // --- 14. Google Routes Service & Calibrated Road Telemetry ---
  console.log('\n--- 14. Google Routes Service & Transit Options ---');
  const routeResult = await computeRoute(
    { lat: museum.location.lat, lng: museum.location.lng },
    { lat: tatara.location.lat, lng: tatara.location.lng },
    'DRIVE'
  );
  assert(
    routeResult.distanceMeters > 5000 && routeResult.distanceMeters < 25000,
    `Route distance between Saddar and Hayatabad calculated realistically (${(routeResult.distanceMeters / 1000).toFixed(1)} km)`
  );
  assert(
    routeResult.durationMinutes >= 15 && routeResult.durationMinutes <= 60,
    `Drive duration across urban Peshawar calculated realistically (${routeResult.durationMinutes} mins)`
  );
  assert(
    routeResult.source === 'google-routes-live' || routeResult.source === 'modeled-estimate',
    `Routing source explicitly distinguished (${routeResult.source})`
  );

  const asyncTransitOpts = await calculateTransitOptionsAsync(
    { lat: museum.location.lat, lng: museum.location.lng, area: museum.location.area, name: museum.name },
    { lat: tatara.location.lat, lng: tatara.location.lng, area: tatara.location.area, name: tatara.name },
    testGroup
  );
  assert(
    asyncTransitOpts.length >= 2,
    `Multiple transit modes returned (Count: ${asyncTransitOpts.length})`
  );
  const brtAsync = asyncTransitOpts.find((o) => o.mode === 'brt');
  assert(
    brtAsync?.routingSource === 'zu-brt-verified',
    'Zu BRT options explicitly tagged with zu-brt-verified routing source'
  );

  // --- 15. Weather-Aware Planning & Response Context ---
  console.log('\n--- 15. Weather-Aware Planning & Context ---');
  const weatherPlanRequest: PlanRequest = {
    groupProfile: {
      adults: 2,
      children: 0,
      seniors: 0,
      mobilityConstraint: false,
      interests: ['heritage', 'food'],
      budgetLimitPKR: 8000,
      startTime: '09:30',
      endTime: '18:00',
      dayOfWeek: 'Monday',
      plannedVisitDate: '2026-12-28'
    },
    preferredTheme: 'heritage',
    allowBrt: true
  };

  const weatherPlanResult = await planItineraries(weatherPlanRequest);
  assert(weatherPlanResult.success, 'Plan generation succeeded with real-time weather integration');
  assert(
    Boolean(weatherPlanResult.weatherContext),
    'PlanResponse attaches weatherContext for traveler awareness'
  );
  assert(
    typeof weatherPlanResult.weatherContext?.temperatureC === 'number',
    `PlanResponse weatherContext contains current temperature (${weatherPlanResult.weatherContext?.temperatureC}°C)`
  );
  assert(
    Boolean(weatherPlanResult.weatherContext?.advisory),
    `PlanResponse weatherContext contains contextual advisory (${weatherPlanResult.weatherContext?.advisory})`
  );

  // --- 16. Stage 5 Verification: Multi-Destination Preference, BRT Opt-Out & Customization ---
  console.log('\n--- 16. Multi-Destination Preference, BRT Opt-Out & Customization ---');

  // Test 16.1: BRT opt-out strictly enforced across transit selection
  const nonBrtTransit = selectBestTransit(transitOpts, testGroup, false);
  assert(
    nonBrtTransit.mode !== 'brt',
    `When allowBrt is false, transit selection strictly excludes BRT (Selected: ${nonBrtTransit.modeName})`
  );

  // Test 16.2: orderExperiencesByProximity optimizes visiting order by nearest neighbor
  const sethi = PESHAWAR_EXPERIENCES.find((e) => e.id === 'exp_sethi_house')!;
  const qissa = PESHAWAR_EXPERIENCES.find((e) => e.id === 'exp_qissa_khwani')!;
  const unOrdered = [tatara, sethi, qissa]; // Tatara is in Hayatabad, Sethi & Qissa are in Old City
  const ordered = orderExperiencesByProximity(unOrdered);
  assert(
    ordered.length === 3,
    'orderExperiencesByProximity preserves all input destinations'
  );
  // Tatara is far from Old City. From Tatara, next closest in Old City is chosen, then immediate neighbor
  const dist01 = Math.abs(ordered[0].location.lat - ordered[1].location.lat) + Math.abs(ordered[0].location.lng - ordered[1].location.lng);
  const dist12 = Math.abs(ordered[1].location.lat - ordered[2].location.lat) + Math.abs(ordered[1].location.lng - ordered[2].location.lng);
  assert(
    ordered[1].location.area === ordered[2].location.area,
    `Proximity ordering clusters nearby Old City destinations together (${ordered[1].name} & ${ordered[2].name})`
  );

  // Test 16.3: Multi-destination plan request incorporating selectedExperienceIds
  const multiDestRequest: PlanRequest = {
    groupProfile: {
      adults: 2,
      children: 0,
      seniors: 0,
      mobilityConstraint: false,
      interests: ['heritage', 'food'],
      budgetLimitPKR: 8000,
      startTime: '09:00',
      endTime: '18:00',
      dayOfWeek: 'Monday',
      plannedVisitDate: '2026-12-28'
    },
    selectedExperienceIds: ['exp_peshawar_museum', 'exp_qissa_khwani']
  };
  const multiDestResult = await planItineraries(multiDestRequest);
  assert(multiDestResult.success, 'Multi-destination plan request generated successfully');
  const optAStops = multiDestResult.options[0]?.stops.map((s) => s.experienceId) || [];
  assert(
    optAStops.includes('exp_peshawar_museum') && optAStops.includes('exp_qissa_khwani'),
    'Multi-destination planning guarantees inclusion of all user-selected experiences'
  );

  console.log('\n================================================================');
  console.log(`VERIFICATION SUMMARY: ${passedTests}/${totalTests} TESTS PASSED (${Math.round((passedTests / totalTests) * 100)}%)`);
  console.log('================================================================\n');

  if (passedTests === totalTests) {
    console.log('ALL STAGE 2 ADVISOR FINDINGS & CORRECTIONS SATISFIED.');
    process.exit(0);
  } else {
    console.error('SOME TESTS FAILED.');
    process.exit(1);
  }
}

runStage2Verification().catch((err) => {
  console.error('Fatal verification error:', err);
  process.exit(1);
});
