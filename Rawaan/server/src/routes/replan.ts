import { Router, Request, Response } from 'express';
import { ReplanRequest } from '../types';
import { handleAdaptiveReplanning } from '../engine/replanning';

export const replanRouter = Router();

// POST /api/replan
replanRouter.post('/', async (req: Request, res: Response) => {
  try {
    const replanRequest: ReplanRequest = req.body;

    if (!replanRequest || !replanRequest.originalItinerary || !replanRequest.disruption) {
      res.status(400).json({
        error: 'Invalid replan request: "originalItinerary" and "disruption" are required.'
      });
      return;
    }

    const response = await handleAdaptiveReplanning(replanRequest);

    if (!response.success) {
      res.status(422).json({
        success: false,
        message: response.message || 'Adaptive replanning could not satisfy constraints.',
        details: response
      });
      return;
    }

    res.json(response);
  } catch (err: any) {
    console.error('[Replan Route Error]:', err);
    res.status(500).json({
      error: 'Internal server error processing adaptive replanning',
      details: err?.message || String(err)
    });
  }
});
