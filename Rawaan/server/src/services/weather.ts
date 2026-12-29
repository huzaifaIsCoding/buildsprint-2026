export interface DailyForecast {
  date: string;
  maxTempC: number;
  minTempC: number;
  precipProbMax: number;
  weatherCode: number;
  condition: string;
}

export interface PeshawarWeather {
  temperatureC: number;
  apparentTemperatureC: number;
  relativeHumidity: number;
  precipitationMm: number;
  weatherCode: number;
  condition: string;
  isDay: boolean;
  windSpeedKmH: number;
  isRaining: boolean;
  advisory: string;
  source: 'open-meteo-live' | 'seasonal-fallback';
  timestamp: string;
  forecastDaily?: DailyForecast[];
}

const PESHAWAR_LAT = 34.0151;
const PESHAWAR_LNG = 71.5249;
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

let cachedWeather: { data: PeshawarWeather; expiresAt: number } | null = null;

export function interpretWmoCode(code: number): { condition: string; isRaining: boolean } {
  switch (code) {
    case 0:
      return { condition: 'Clear Sky', isRaining: false };
    case 1:
      return { condition: 'Mainly Clear', isRaining: false };
    case 2:
      return { condition: 'Partly Cloudy', isRaining: false };
    case 3:
      return { condition: 'Overcast', isRaining: false };
    case 45:
    case 48:
      return { condition: 'Foggy Mist', isRaining: false };
    case 51:
    case 53:
    case 55:
      return { condition: 'Light Drizzle', isRaining: true };
    case 56:
    case 57:
      return { condition: 'Freezing Drizzle', isRaining: true };
    case 61:
    case 63:
      return { condition: 'Moderate Rain', isRaining: true };
    case 65:
      return { condition: 'Heavy Rain', isRaining: true };
    case 80:
    case 81:
    case 82:
      return { condition: 'Rain Showers', isRaining: true };
    case 95:
    case 96:
    case 99:
      return { condition: 'Thunderstorm', isRaining: true };
    default:
      return { condition: 'Scattered Clouds', isRaining: false };
  }
}

function generateAdvisory(tempC: number, isRaining: boolean, condition: string): string {
  if (isRaining) {
    return 'Rain detected in Peshawar. Covered bazaars (Qissa Khwani), havelis (Sethi House), and Peshawar Museum recommended over open parks.';
  }
  if (tempC < 10) {
    return 'Brisk Peshawar winter chill. A warm woolen shawl or jacket is recommended for Old City open-air corridors and evening tea.';
  }
  if (tempC > 35) {
    return 'Warm afternoon temperatures. Early morning heritage walks and air-conditioned museum visits are advised.';
  }
  return `Pleasant ${condition.toLowerCase()} in Peshawar. Ideal conditions for Old City heritage walking and outdoor dining.`;
}

export function getFallbackWeather(): PeshawarWeather {
  return {
    temperatureC: 13.5,
    apparentTemperatureC: 12.8,
    relativeHumidity: 65,
    precipitationMm: 0,
    weatherCode: 1,
    condition: 'Mainly Clear',
    isDay: true,
    windSpeedKmH: 4.5,
    isRaining: false,
    advisory: 'Seasonal dry winter conditions in Peshawar. Comfortable for heritage walking along the Old City trail.',
    source: 'seasonal-fallback',
    timestamp: new Date().toISOString()
  };
}

/**
 * Fetches real-time weather for Peshawar using Open-Meteo API.
 * Includes in-memory caching to respect free API quotas and ensure low latency.
 */
export async function getPeshawarWeather(forceRefresh: boolean = false): Promise<PeshawarWeather> {
  const now = Date.now();
  if (!forceRefresh && cachedWeather && cachedWeather.expiresAt > now) {
    return cachedWeather.data;
  }

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${PESHAWAR_LAT}&longitude=${PESHAWAR_LNG}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FKarachi`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000); // 4 second network timeout

    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);

    if (!res.ok) {
      throw new Error(`Open-Meteo returned HTTP ${res.status}`);
    }

    const json = await res.json();
    const current = json.current;
    const daily = json.daily;

    const { condition, isRaining: codeIsRaining } = interpretWmoCode(current.weather_code);
    const raining = Boolean(codeIsRaining || (typeof current.precipitation === 'number' && current.precipitation > 0.1));

    const forecastDaily: DailyForecast[] = [];
    if (daily && Array.isArray(daily.time)) {
      for (let i = 0; i < daily.time.length; i++) {
        const dCode = daily.weather_code[i] ?? 0;
        forecastDaily.push({
          date: daily.time[i],
          maxTempC: daily.temperature_2m_max[i] ?? 15,
          minTempC: daily.temperature_2m_min[i] ?? 5,
          precipProbMax: daily.precipitation_probability_max[i] ?? 0,
          weatherCode: dCode,
          condition: interpretWmoCode(dCode).condition
        });
      }
    }

    const weatherData: PeshawarWeather = {
      temperatureC: Math.round(current.temperature_2m * 10) / 10,
      apparentTemperatureC: Math.round(current.apparent_temperature * 10) / 10,
      relativeHumidity: current.relative_humidity_2m,
      precipitationMm: current.precipitation ?? 0,
      weatherCode: current.weather_code,
      condition,
      isDay: Boolean(current.is_day),
      windSpeedKmH: Math.round(current.wind_speed_10m * 10) / 10,
      isRaining: raining,
      advisory: generateAdvisory(current.temperature_2m, raining, condition),
      source: 'open-meteo-live',
      timestamp: new Date().toISOString(),
      forecastDaily
    };

    cachedWeather = {
      data: weatherData,
      expiresAt: now + CACHE_TTL_MS
    };

    return weatherData;
  } catch (err: any) {
    console.warn('[Open-Meteo Weather Notice]:', err?.message || err, '- Using seasonal Peshawar fallback.');
    if (cachedWeather) {
      return cachedWeather.data;
    }
    return getFallbackWeather();
  }
}

/**
 * Retrieves weather corresponding to a specific target visit date.
 * If the date is within the available 7-day daily forecast, that day's forecast is used.
 * Otherwise, the general live/seasonal forecast is returned.
 */
export async function getPeshawarWeatherForDate(targetDate?: string): Promise<PeshawarWeather> {
  const weather = await getPeshawarWeather();
  if (!targetDate || !weather.forecastDaily || weather.forecastDaily.length === 0) {
    return weather;
  }

  const cleanTargetDate = targetDate.split('T')[0];
  const matchingDay = weather.forecastDaily.find((d) => d.date === cleanTargetDate);

  if (!matchingDay) {
    return weather;
  }

  const { condition, isRaining } = interpretWmoCode(matchingDay.weatherCode);
  const avgTemp = Math.round(((matchingDay.maxTempC + matchingDay.minTempC) / 2) * 10) / 10;

  return {
    ...weather,
    temperatureC: avgTemp,
    apparentTemperatureC: avgTemp,
    weatherCode: matchingDay.weatherCode,
    condition,
    isRaining: isRaining || matchingDay.precipProbMax > 50,
    advisory: generateAdvisory(avgTemp, isRaining || matchingDay.precipProbMax > 50, condition)
  };
}

