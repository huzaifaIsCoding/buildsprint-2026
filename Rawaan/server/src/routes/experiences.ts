import { Router, Request, Response } from 'express';
import { PESHAWAR_EXPERIENCES } from '../data/experiences';

export const experiencesRouter = Router();

// GET /api/experiences
experiencesRouter.get('/', (req: Request, res: Response) => {
  const { category, area, indoorOutdoor, accessible, maxCost, search } = req.query;

  let results = [...PESHAWAR_EXPERIENCES];

  if (category && typeof category === 'string') {
    results = results.filter((e) => e.category.toLowerCase() === category.toLowerCase());
  }

  if (area && typeof area === 'string') {
    results = results.filter((e) => e.location.area.toLowerCase().includes(area.toLowerCase()));
  }

  if (indoorOutdoor && typeof indoorOutdoor === 'string') {
    results = results.filter((e) => e.location.indoorOutdoor === indoorOutdoor);
  }

  if (accessible === 'true') {
    results = results.filter((e) => e.accessibility.wheelchairAccessible || e.accessibility.elderlyFriendly);
  }

  if (maxCost && !isNaN(Number(maxCost))) {
    const max = Number(maxCost);
    results = results.filter((e) => e.pricing.averageCostPerPerson <= max);
  }

  if (search && typeof search === 'string') {
    const q = search.toLowerCase();
    results = results.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.urduName.includes(q) ||
        e.culturalStory.toLowerCase().includes(q) ||
        e.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  res.json({
    count: results.length,
    totalInDataset: PESHAWAR_EXPERIENCES.length,
    data: results
  });
});

// GET /api/experiences/:id
experiencesRouter.get('/:id', (req: Request, res: Response) => {
  const exp = PESHAWAR_EXPERIENCES.find((e) => e.id === req.params.id);
  if (!exp) {
    res.status(404).json({ error: `Experience with ID '${req.params.id}' not found.` });
    return;
  }
  res.json(exp);
});
