import { Router, Request, Response } from 'express';
import { getPeshawarWeather } from '../services/weather';

export const weatherRouter = Router();

weatherRouter.get('/', async (req: Request, res: Response) => {
  try {
    const forceRefresh = req.query.refresh === 'true';
    const weather = await getPeshawarWeather(forceRefresh);
    res.json({
      success: true,
      city: 'Peshawar, Pakistan',
      weather
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      error: err?.message || 'Failed to fetch weather forecast for Peshawar'
    });
  }
});
