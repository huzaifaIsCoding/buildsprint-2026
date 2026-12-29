import { Router, Request, Response } from 'express';
import { PlanRequest, Itinerary } from '../types';
import { planItineraries, assembleAndValidateItineraryAsync } from '../engine/planner';
import { PESHAWAR_EXPERIENCES } from '../data/experiences';

export const planRouter = Router();

// POST /api/plan
planRouter.post('/', async (req: Request, res: Response) => {
  try {
    const planRequest: PlanRequest = req.body;

    if (!planRequest || !planRequest.groupProfile) {
      res.status(400).json({
        error: 'Invalid plan request: "groupProfile" is required.'
      });
      return;
    }

    const { adults, children, seniors, budgetLimitPKR } = planRequest.groupProfile;
    if ((adults + children + seniors) <= 0) {
      res.status(400).json({
        error: 'Group size must be greater than zero.'
      });
      return;
    }

    if (budgetLimitPKR <= 0) {
      res.status(400).json({
        error: 'Budget limit must be greater than PKR 0.'
      });
      return;
    }

    const response = await planItineraries(planRequest);

    if (!response.success) {
      res.status(422).json({
        success: false,
        message: `Constraints cannot be satisfied: Requested budget limit (PKR ${budgetLimitPKR.toLocaleString()}) is insufficient for a group of ${adults + children + seniors} across 4 feasible stops with transit. Minimum recommended budget for this group is approximately PKR 2,800.`,
        details: response
      });
      return;
    }

    res.json(response);
  } catch (err: any) {
    console.error('[Plan Route Error]:', err);
    res.status(500).json({
      error: 'Internal server error processing itinerary plan',
      details: err?.message || String(err)
    });
  }
});

// POST /api/plan/customize
planRouter.post('/customize', async (req: Request, res: Response) => {
  try {
    const { originalItinerary, experienceIds, groupProfile, allowBrt } = req.body;

    if (!originalItinerary || !experienceIds || !Array.isArray(experienceIds) || !groupProfile) {
      res.status(400).json({
        success: false,
        message: 'Invalid request: "originalItinerary", "experienceIds", and "groupProfile" are required.'
      });
      return;
    }

    if (experienceIds.length < 4) {
      res.status(422).json({
        success: false,
        message: `A complete Peshawar day plan requires at least 4 scheduled stops (currently ${experienceIds.length}). Please add another destination.`
      });
      return;
    }

    // Check for duplicates
    const uniqueIds = new Set(experienceIds);
    if (uniqueIds.size !== experienceIds.length) {
      res.status(422).json({
        success: false,
        message: 'Duplicate destinations are not allowed in the schedule.'
      });
      return;
    }

    const toolSummaries: string[] = [];
    const effectiveAllowBrt = allowBrt ?? originalItinerary.allowBrt ?? true;

    const validatedItinerary = await assembleAndValidateItineraryAsync(
      `itn_custom_${Date.now()}`,
      originalItinerary.title,
      originalItinerary.theme,
      originalItinerary.summary,
      originalItinerary.pacingNote,
      experienceIds,
      groupProfile,
      effectiveAllowBrt,
      originalItinerary.tradeOffs,
      'Customized plan with updated destinations.',
      toolSummaries
    );

    if (!validatedItinerary) {
      res.status(422).json({
        success: false,
        message: `The updated plan could not be validated. Ensure the destinations fit within the budget of PKR ${groupProfile.budgetLimitPKR.toLocaleString()}, respect operating hours, and do not exceed the available time window (${groupProfile.startTime} - ${groupProfile.endTime}).`
      });
      return;
    }

    res.json({
      success: true,
      itinerary: validatedItinerary,
      toolSummaries
    });
  } catch (err: any) {
    console.error('[Plan Customize Error]:', err);
    res.status(500).json({
      success: false,
      message: 'Internal server error validating customized plan',
      details: err?.message || String(err)
    });
  }
});

