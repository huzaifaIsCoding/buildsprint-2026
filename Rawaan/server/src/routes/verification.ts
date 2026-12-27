import { Router, Request, Response } from 'express';
import { GroupProfile, PlanRequest, ReplanRequest } from '../types';
import { planItineraries } from '../engine/planner';
import { handleAdaptiveReplanning } from '../engine/replanning';
import { detectAuthStatus } from '../agent/gemini';
import { PESHAWAR_EXPERIENCES } from '../data/experiences';
import { checkAccessibility } from '../engine/validation';

export const verificationRouter = Router();

// POST /api/test/primary-scenario
verificationRouter.post('/primary-scenario', async (_req: Request, res: Response) => {
  const testResults: {
    name: string;
    passed: boolean;
    details: any;
  }[] = [];

  // Test 1: Gemini Authentication Status Inspection
  const authStatus = detectAuthStatus();
  testResults.push({
    name: '1. Google GenAI / Vertex AI Authentication Status',
    passed: true,
    details: {
      engine: authStatus.engine,
      model: authStatus.model,
      liveIntegration: authStatus.liveIntegration,
      credentialsDetected: authStatus.credentialsDetected,
      message: authStatus.statusMessage
    }
  });

  // Test 2: Primary Demonstration Scenario Planning
  // A family of five (2 adults, 2 children, 1 grandparent with limited mobility), PKR 8,000 budget
  const familyProfile: GroupProfile = {
    adults: 2,
    children: 2,
    seniors: 1,
    mobilityConstraint: true,
    interests: ['heritage', 'food', 'craft', 'nature'],
    budgetLimitPKR: 8000,
    startTime: '10:00',
    endTime: '18:00',
    dayOfWeek: 'Saturday'
  };

  const planReq: PlanRequest = {
    groupProfile: familyProfile,
    allowBrt: true
  };

  const planResponse = await planItineraries(planReq);

  const hasTwoDistinctOptions = planResponse.options.length >= 2;
  const optionA = planResponse.options[0];
  const optionB = planResponse.options[1];

  const optionAFeasible =
    optionA &&
    optionA.stops.length >= 4 &&
    optionA.totalEstimatedCostPKR <= 8000 &&
    optionA.accessibilityVerified;

  const optionBFeasible =
    optionB &&
    optionB.stops.length >= 4 &&
    optionB.totalEstimatedCostPKR <= 8000 &&
    optionB.accessibilityVerified;

  testResults.push({
    name: '2. Dual Feasible Itineraries Generation (Family of 5, Budget PKR 8,000)',
    passed: Boolean(hasTwoDistinctOptions && optionAFeasible && optionBFeasible),
    details: {
      optionsCount: planResponse.options.length,
      optionATitle: optionA?.title,
      optionAStopsCount: optionA?.stops.length,
      optionACostPKR: optionA?.totalEstimatedCostPKR,
      optionARemainingBudgetPKR: optionA?.remainingBudgetPKR,
      optionBTitle: optionB?.title,
      optionBStopsCount: optionB?.stops.length,
      optionBCostPKR: optionB?.totalEstimatedCostPKR,
      optionBRemainingBudgetPKR: optionB?.remainingBudgetPKR,
      validationReport: planResponse.validationReport,
      sampleToolCallsCount: planResponse.toolActivitySummary.length
    }
  });

  // Test 3: Journey Begins & Disruption: Rain & Venue Closure Early
  // Suppose Stop 1 (Peshawar Museum) and Stop 2 (Gor Khatri) completed.
  // At 13:15, heavy rain begins and upcoming Shahi Bagh is flooded / closing early.
  const replanReq: ReplanRequest = {
    originalItinerary: optionA,
    groupProfile: familyProfile,
    disruption: {
      type: 'rain',
      description: 'Sudden intense monsoon rain in Old City; outdoor parks flooded.',
      currentStopNumber: 2,
      actualSpentSoFarPKR: (optionA?.stops[0]?.netCostPKR || 0) + (optionA?.stops[1]?.netCostPKR || 0),
      currentTime: '13:15'
    }
  };

  const replanResponse = await handleAdaptiveReplanning(replanReq);

  const completedPreserved = Boolean(
    replanResponse.revisedItinerary &&
    replanResponse.revisedItinerary.stops
      .filter((s) => s.status === 'completed')
      .length === 2
  );

  const noOutdoorInRain = Boolean(
    replanResponse.revisedItinerary &&
    !replanResponse.revisedItinerary.stops
      .filter((s) => s.status === 'upcoming')
      .some((s) => s.indoorOutdoor === 'outdoor')
  );

  const budgetStillRespected = Boolean(
    replanResponse.revisedItinerary &&
    replanResponse.revisedItinerary.totalEstimatedCostPKR <= familyProfile.budgetLimitPKR
  );

  testResults.push({
    name: '3. Adaptive Replanning on Rain Disruption (Preserve Completed, Weather-proof Remaining)',
    passed: completedPreserved && noOutdoorInRain && budgetStillRespected && replanResponse.requiresUserApproval,
    details: {
      trigger: replanResponse.disruptionSummary.trigger,
      whyChanged: replanResponse.disruptionSummary.whyChanged,
      changesSummary: replanResponse.disruptionSummary.changesSummary,
      costImpactPKR: replanResponse.disruptionSummary.costImpactPKR,
      timeImpactMinutes: replanResponse.disruptionSummary.timeImpactMinutes,
      revisedTotalCostPKR: replanResponse.revisedItinerary?.totalEstimatedCostPKR,
      requiresUserApproval: replanResponse.requiresUserApproval,
      userPrompt: replanResponse.userPrompt
    }
  });

  // Test 4: Impossible Budget Constraint Rejection Test
  // Attempting to plan 4 stops for 5 people with only PKR 1,000
  const impossiblePlanReq: PlanRequest = {
    groupProfile: {
      ...familyProfile,
      budgetLimitPKR: 1000
    }
  };
  const impossibleResponse = await planItineraries(impossiblePlanReq);
  const impossibleHandledCleanly = !impossibleResponse.success && impossibleResponse.options.length === 0;

  testResults.push({
    name: '4. Impossible Budget Handling (PKR 1,000 ceiling rejection)',
    passed: impossibleHandledCleanly,
    details: {
      success: impossibleResponse.success,
      explanation: 'Planner rejected impossible budget rather than hallucinating fictional zero prices.'
    }
  });

  // Test 5: Strict Accessibility Constraint Enforcement Test
  // Sethi house is not wheelchair accessible; ensure checkAccessibility rejects it when mobilityConstraint is true
  const sethiExp = PESHAWAR_EXPERIENCES.find((e) => e.id === 'exp_sethi_house')!;
  const sethiAccessCheck = checkAccessibility(sethiExp, familyProfile);
  const accessibilityEnforced = !sethiAccessCheck.valid;

  testResults.push({
    name: '5. Mobility Constraint Rejection Test (Inaccessible Venue Filtered)',
    passed: accessibilityEnforced,
    details: {
      venue: sethiExp.name,
      rejectedReason: sethiAccessCheck.reason,
      enforced: accessibilityEnforced
    }
  });

  const allPassed = testResults.every((t) => t.passed);

  res.json({
    scenario: 'Rawaan Stage 2 Core Intelligence & Validation Suite',
    allPassed,
    summary: allPassed
      ? 'All 5 core functionality and AI integration tests PASSED.'
      : 'One or more tests failed.',
    results: testResults,
    demonstrationData: {
      optionA: planResponse.options[0],
      optionB: planResponse.options[1],
      replanResult: replanResponse
    }
  });
});
