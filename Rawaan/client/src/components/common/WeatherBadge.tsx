import React, { useState, useEffect } from 'react';
import { CloudSun, CloudRain, Sun } from 'lucide-react';

export interface WeatherData {
  temperatureC: number;
  apparentTemperatureC?: number;
  relativeHumidity?: number;
  precipitationMm?: number;
  condition: string;
  isDay?: boolean;
  windSpeedKmH?: number;
  isRaining: boolean;
  advisory: string;
  source: 'open-meteo-live' | 'seasonal-fallback';
}

interface WeatherBadgeProps {
  weather?: WeatherData | null;
  mode?: 'pill' | 'banner';
  className?: string;
}

export const WeatherBadge: React.FC<WeatherBadgeProps> = ({
  weather: initialWeather,
  mode = 'pill',
  className = ''
}) => {
  const [weather, setWeather] = useState<WeatherData | null>(initialWeather || null);
  const [loading, setLoading] = useState<boolean>(!initialWeather);

  useEffect(() => {
    if (initialWeather) {
      setWeather(initialWeather);
      setLoading(false);
      return;
    }

    let isMounted = true;
    fetch('/api/weather')
      .then((res) => {
        if (!res.ok) throw new Error(`Weather error ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (isMounted && data.success && data.weather) {
          setWeather(data.weather);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.warn('Weather fetch fallback:', err);
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [initialWeather]);

  if (loading) {
    return (
      <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50/60 border border-blue-100 text-blue-600 text-xs animate-pulse ${className}`}>
        <CloudSun className="w-3.5 h-3.5" />
        <span>Loading Peshawar weather...</span>
      </div>
    );
  }

  if (!weather) return null;

  const WeatherIcon = weather.isRaining
    ? CloudRain
    : weather.condition.toLowerCase().includes('clear') || weather.condition.toLowerCase().includes('sun')
    ? Sun
    : CloudSun;

  if (mode === 'pill') {
    return (
      <div
        className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium border shadow-2xs transition-all ${
          weather.isRaining
            ? 'bg-blue-50 border-blue-200 text-blue-900'
            : 'bg-amber-50/80 border-amber-200/80 text-amber-950'
        } ${className}`}
        title={weather.advisory}
      >
        <WeatherIcon className={`w-3.5 h-3.5 ${weather.isRaining ? 'text-blue-600' : 'text-amber-600'}`} />
        <span className="font-bold">Peshawar {Math.round(weather.temperatureC)}°C</span>
        <span className="opacity-60">•</span>
        <span className="font-sans">{weather.condition}</span>
        {weather.source === 'open-meteo-live' && (
          <span className="hidden sm:inline-block px-1.5 py-0.2 rounded-sm bg-black/5 text-[9px] font-mono text-gray-500">
            Live
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`p-4 rounded-2xl border shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3.5 ${
        weather.isRaining
          ? 'bg-blue-50/80 border-blue-200 text-blue-950'
          : 'bg-gradient-to-r from-amber-50/80 via-white to-blue-50/50 border-amber-200/70 text-gray-900'
      } ${className}`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-2xs ${
            weather.isRaining ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
          }`}
        >
          <WeatherIcon className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm sm:text-base font-extrabold tracking-tight">
              Peshawar Current Forecast: {Math.round(weather.temperatureC)}°C
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-white/80 border border-gray-200 text-gray-700">
              {weather.condition}
            </span>
          </div>
          <p className="text-xs text-gray-600 mt-0.5 leading-snug">
            {weather.advisory}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 text-[11px] text-gray-500 font-mono self-end sm:self-auto shrink-0">
        <span className="px-2 py-1 rounded-lg bg-white border border-gray-200 shadow-2xs">
          {weather.source === 'open-meteo-live' ? '🛰️ Open-Meteo Live API' : '📅 Seasonal Model'}
        </span>
      </div>
    </div>
  );
};
