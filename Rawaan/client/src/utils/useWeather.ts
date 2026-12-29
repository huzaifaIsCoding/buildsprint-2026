import { useState, useEffect } from 'react';
import { WeatherData } from '../components/common/WeatherBadge';

let cachedWeather: WeatherData | null = null;
let fetchPromise: Promise<WeatherData | null> | null = null;

/**
 * Singleton fetcher that guarantees only ONE live request to /api/weather
 * and caches the result for all components across the app.
 */
export async function fetchPeshawarWeather(): Promise<WeatherData | null> {
  if (cachedWeather) return cachedWeather;
  if (fetchPromise) return fetchPromise;

  fetchPromise = fetch('/api/weather')
    .then((res) => {
      if (!res.ok) throw new Error(`Weather error: ${res.status}`);
      return res.json();
    })
    .then((data) => {
      if (data && data.success && data.weather) {
        cachedWeather = data.weather;
        return data.weather;
      }
      return null;
    })
    .catch((err) => {
      console.warn('Weather fetch failed, will use fallback:', err);
      return null;
    })
    .finally(() => {
      fetchPromise = null;
    });

  return fetchPromise;
}

/**
 * React hook for consuming cached Peshawar weather.
 */
export function useWeather(initialWeather?: WeatherData | null) {
  const [weather, setWeather] = useState<WeatherData | null>(initialWeather || cachedWeather);
  const [loading, setLoading] = useState<boolean>(!initialWeather && !cachedWeather);

  useEffect(() => {
    if (initialWeather) {
      cachedWeather = initialWeather;
      setWeather(initialWeather);
      setLoading(false);
      return;
    }
    if (cachedWeather) {
      setWeather(cachedWeather);
      setLoading(false);
      return;
    }

    let isMounted = true;
    fetchPeshawarWeather().then((data) => {
      if (isMounted) {
        setWeather(data);
        setLoading(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [initialWeather]);

  return { weather, loading };
}
