export interface RouteResult {
  distanceKm: number;
  durationMinutes: number;
  distanceMeters: number;
  durationSeconds: number;
  isLive: boolean;
  source: 'google-routes-live' | 'modeled-estimate';
  mode: 'DRIVE' | 'WALK';
}

const routesCache = new Map<string, { data: RouteResult; expiresAt: number }>();
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

// Haversine formula for distance in km
function haversineDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function calculateModeledRoute(
  origin: { lat: number; lng: number },
  destination: { lat: number; lng: number },
  mode: 'DRIVE' | 'WALK'
): RouteResult {
  const directKm = haversineDistanceKm(origin.lat, origin.lng, destination.lat, destination.lng);
  // Road multiplier for Peshawar street grid (approx 1.3x direct line)
  const roadDistanceKm = Math.round(directKm * 1.3 * 10) / 10;
  const distanceMeters = Math.round(roadDistanceKm * 1000);

  // Urban speeds: DRIVE ~ 22 km/h (including traffic/lights) + 2 min buffer; WALK ~ 4.2 km/h
  let durationMinutes: number;
  if (mode === 'DRIVE') {
    durationMinutes = Math.max(5, Math.round((roadDistanceKm / 22) * 60) + 2);
  } else {
    durationMinutes = Math.max(3, Math.round((roadDistanceKm / 4.2) * 60));
  }

  return {
    distanceKm: roadDistanceKm,
    durationMinutes,
    distanceMeters,
    durationSeconds: durationMinutes * 60,
    isLive: false,
    source: 'modeled-estimate',
    mode
  };
}

/**
 * Computes road travel distance and estimated duration between two locations.
 * Queries Google Routes API when available, otherwise computes calibrated Peshawar road model.
 */
export async function computeRoute(
  origin: { lat: number; lng: number },
  destination: { lat: number; lng: number },
  mode: 'DRIVE' | 'WALK' = 'DRIVE'
): Promise<RouteResult> {
  const cacheKey = `${origin.lat.toFixed(4)},${origin.lng.toFixed(4)}->${destination.lat.toFixed(4)},${destination.lng.toFixed(4)}:${mode}`;
  const cached = routesCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.data;
  }

  // Enforce explicit key isolation: only use dedicated Routes or Maps keys, never substitute unrelated GenAI keys
  const apiKey = process.env.GOOGLE_ROUTES_API_KEY || process.env.GOOGLE_MAPS_API_KEY;

  if (!apiKey || apiKey.trim().length === 0) {
    const modeled = calculateModeledRoute(origin, destination, mode);
    routesCache.set(cacheKey, { data: modeled, expiresAt: Date.now() + CACHE_TTL_MS });
    return modeled;
  }

  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const url = 'https://routes.googleapis.com/directions/v2:computeRoutes';
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 10000);

      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask': 'routes.duration,routes.distanceMeters'
        },
        body: JSON.stringify({
          origin: { location: { latLng: { latitude: origin.lat, longitude: origin.lng } } },
          destination: { location: { latLng: { latitude: destination.lat, longitude: destination.lng } } },
          travelMode: mode
        }),
        signal: controller.signal
      });
      clearTimeout(timeout);

      if (res.ok) {
        const json = await res.json();
        if (json.routes && json.routes.length > 0) {
          const primary = json.routes[0];
          const durationSec = parseInt(primary.duration?.replace('s', '') || '0', 10);
          const distanceM = primary.distanceMeters || 0;

          const liveResult: RouteResult = {
            distanceKm: Math.round((distanceM / 1000) * 10) / 10,
            durationMinutes: Math.max(1, Math.round(durationSec / 60)),
            distanceMeters: distanceM,
            durationSeconds: durationSec,
            isLive: true,
            source: 'google-routes-live',
            mode
          };

          routesCache.set(cacheKey, { data: liveResult, expiresAt: Date.now() + CACHE_TTL_MS });
          return liveResult;
        }
      }
    } catch (err: any) {
      if (attempt === 1) {
        await new Promise((r) => setTimeout(r, 500));
        continue;
      }
      console.warn(`[Routes API Notice (${mode})]:`, err?.message || err, '- Falling back to modeled Peshawar road routing.');
    }
  }

  const modeled = calculateModeledRoute(origin, destination, mode);
  routesCache.set(cacheKey, { data: modeled, expiresAt: Date.now() + CACHE_TTL_MS });
  return modeled;
}
