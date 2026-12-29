import { useState, useEffect } from 'react';
import { WeatherData } from '../components/common/WeatherBadge';

let cachedWeather: WeatherData | null = null;
let lastFetchTime: number = 0;
let fetchPromise: Promise<WeatherData | null> | null = null;

// Re-fetch weather if cache is older than 10 minutes
export const WEATHER_CACHE_TTL_MS = 10 * 60 * 1000;

/**
 * Singleton fetcher that guarantees only ONE live request to /api/weather
 * at a time and caches the result with a periodic refresh TTL.
 */
export async function fetchPeshawarWeather(forceRefresh: boolean = false): Promise<WeatherData | null> {
  const isCacheValid = cachedWeather && Date.now() - lastFetchTime < WEATHER_CACHE_TTL_MS;
  if (!forceRefresh && isCacheValid) {
    return cachedWeather;
  }
  if (fetchPromise) return fetchPromise;

  fetchPromise = fetch('/api/weather')
    .then((res) => {
      if (!res.ok) throw new Error(`Weather error: ${res.status}`);
      return res.json();
    })
    .then((data) => {
      if (data && data.success && data.weather) {
        cachedWeather = data.weather;
        lastFetchTime = Date.now();
        return data.weather;
      }
      return cachedWeather;
    })
    .catch((err) => {
      console.warn('Weather fetch failed, will use fallback:', err);
      return cachedWeather;
    })
    .finally(() => {
      fetchPromise = null;
    });

  return fetchPromise;
}

/**
 * React hook for consuming cached Peshawar weather with periodic auto-refresh.
 */
export function useWeather(initialWeather?: WeatherData | null) {
  const [weather, setWeather] = useState<WeatherData | null>(initialWeather || cachedWeather);
  const [loading, setLoading] = useState<boolean>(!initialWeather && !cachedWeather);

  useEffect(() => {
    let isMounted = true;

    if (initialWeather) {
      cachedWeather = initialWeather;
      lastFetchTime = Date.now();
      setWeather(initialWeather);
      setLoading(false);
    } else {
      const isCacheValid = cachedWeather && Date.now() - lastFetchTime < WEATHER_CACHE_TTL_MS;
      if (isCacheValid) {
        setWeather(cachedWeather);
        setLoading(false);
      } else {
        fetchPeshawarWeather().then((data) => {
          if (isMounted && data) {
            setWeather(data);
            setLoading(false);
          }
        });
      }
    }

    // Periodic refresh timer (checks and refreshes every 10 minutes)
    const timer = setInterval(() => {
      fetchPeshawarWeather(true).then((data) => {
        if (isMounted && data) {
          setWeather(data);
        }
      });
    }, WEATHER_CACHE_TTL_MS);

    return () => {
      isMounted = false;
      clearInterval(timer);
    };
  }, [initialWeather]);

  const refresh = async () => {
    setLoading(true);
    const updated = await fetchPeshawarWeather(true);
    if (updated) setWeather(updated);
    setLoading(false);
  };

  return { weather, loading, refresh };
}
