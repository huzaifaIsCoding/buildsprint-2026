import { Router, Request, Response } from 'express';
import { PESHAWAR_EXPERIENCES } from '../data/experiences';
import { calculateTransitOptionsAsync, ZU_PESHAWAR_BRT_STATIONS } from '../data/transit';
import { GroupProfile } from '../types';

export const transitRouter = Router();

// GET /api/transit/stations
transitRouter.get('/stations', (_req: Request, res: Response) => {
  res.json({
    network: 'Zu Peshawar BRT',
    description: 'Rapid transit busway corridor serving Chamkani through Karkhano',
    count: ZU_PESHAWAR_BRT_STATIONS.length,
    stations: ZU_PESHAWAR_BRT_STATIONS
  });
});

// GET /api/transit/calculate?originId=...&destId=...
transitRouter.get('/calculate', async (req: Request, res: Response) => {
  const { originId, destId, adults, children, seniors, mobilityConstraint } = req.query;

  const origin = PESHAWAR_EXPERIENCES.find((e) => e.id === originId);
  const dest = PESHAWAR_EXPERIENCES.find((e) => e.id === destId);

  if (!origin || !dest) {
    res.status(400).json({ error: 'Valid originId and destId are required.' });
    return;
  }

  const profile: GroupProfile = {
    adults: Number(adults) || 2,
    children: Number(children) || 0,
    seniors: Number(seniors) || 0,
    mobilityConstraint: mobilityConstraint === 'true',
    interests: [],
    budgetLimitPKR: 10000,
    startTime: '10:00',
    endTime: '18:00',
    dayOfWeek: 'Monday'
  };

  const options = await calculateTransitOptionsAsync(
    { lat: origin.location.lat, lng: origin.location.lng, area: origin.location.area, name: origin.name },
    { lat: dest.location.lat, lng: dest.location.lng, area: dest.location.area, name: dest.name },
    profile
  );

  res.json({
    origin: { id: origin.id, name: origin.name, area: origin.location.area },
    destination: { id: dest.id, name: dest.name, area: dest.location.area },
    options
  });
});
