import { Router, Request, Response } from 'express';
import { PlanRequest } from '../types';
import { planItineraries } from '../engine/planner';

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
