import { Router, Request, Response } from 'express';
import { getExperiencePlaceMetadata, getExperienceLivePhoto, VERIFIED_PESHAWAR_PLACE_REGISTRY } from '../services/places';

export const placesRouter = Router();

// GET /api/places/registry - Returns full verified Place ID registry
placesRouter.get('/registry', (_req: Request, res: Response) => {
  res.json({
    success: true,
    totalVerified: Object.keys(VERIFIED_PESHAWAR_PLACE_REGISTRY).length,
    registry: VERIFIED_PESHAWAR_PLACE_REGISTRY
  });
});

// GET /api/places/:id/photo - Returns live photo media URI and attribution for experience (on-demand, uncached)
placesRouter.get('/:id/photo', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const photoData = await getExperienceLivePhoto(id);

    res.json({
      success: true,
      experienceId: id,
      placeId: photoData.placeId,
      photoUri: photoData.photoUri || null,
      photoAttribution: photoData.photoAttribution || null,
      isLive: photoData.isLive
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      error: err?.message || 'Failed to retrieve place photo media'
    });
  }
});

// GET /api/places/:id - Returns metadata for specific experience
placesRouter.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const metadata = await getExperiencePlaceMetadata(id);
    res.json({
      success: true,
      experienceId: id,
      metadata
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      error: err?.message || 'Failed to retrieve place metadata'
    });
  }
});
