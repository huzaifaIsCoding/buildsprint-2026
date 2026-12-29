import React, { useState, useRef, useEffect } from 'react';
import { Sun, CloudSun, CloudRain, Droplets, Wind, X, MapPin } from 'lucide-react';
import { useWeather } from '../../utils/useWeather';

export const NavbarWeather: React.FC = () => {
  const { weather, loading } = useWeather();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close popover when clicking outside or pressing Escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  if (loading || !weather) {
    return (
      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-stone-100/70 text-stone-400 text-xs font-sans animate-pulse">
        <CloudSun className="w-3.5 h-3.5" />
        <span className="text-[11px] font-medium hidden sm:inline">Peshawar</span>
      </div>
    );
  }

  const isRain = weather.isRaining;
  const isSunny = !isRain && (weather.condition.toLowerCase().includes('sun') || weather.condition.toLowerCase().includes('clear'));
  const tempRounded = Math.round(weather.temperatureC);

  const WeatherIcon = isRain ? CloudRain : isSunny ? Sun : CloudSun;
  const iconColor = isRain ? 'text-blue-500' : isSunny ? 'text-amber-500' : 'text-sky-500';

  return (
    <div className="relative" ref={containerRef}>
      {/* Compact dynamic weather pill button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={`Peshawar weather: ${tempRounded}°C, ${weather.condition}`}
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-stone-100/90 hover:bg-stone-200/80 active:bg-stone-200 text-stone-800 text-xs font-medium border border-stone-200/70 shadow-2xs transition-all cursor-pointer font-sans select-none"
      >
        <WeatherIcon className={`w-3.5 h-3.5 ${iconColor} shrink-0`} />
        <span className="font-bold text-stone-900 font-sans">{tempRounded}°C</span>
        <span className="text-[11px] text-stone-500 font-sans hidden sm:inline truncate max-w-[85px]">
          {weather.condition}
        </span>
      </button>

      {/* Weather Details Popover */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-72 sm:w-80 rounded-2xl bg-white border border-stone-200/90 shadow-xl p-4 z-50 animate-fadeIn space-y-3 font-sans">
          {/* Header */}
          <div className="flex items-center justify-between pb-2.5 border-b border-stone-100">
            <div className="flex items-center gap-1.5 text-xs font-bold text-stone-800">
              <MapPin className="w-3.5 h-3.5 text-[#1A73E8]" />
              <span>Peshawar, PK</span>
              <span className="text-stone-300">•</span>
              <span className="text-stone-500 font-normal">Live conditions</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
              aria-label="Close weather details"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Current Temp & Main Condition */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-stone-900 font-sans tracking-tight">
                {tempRounded}°C
              </span>
              {weather.apparentTemperatureC !== undefined && (
                <span className="text-xs text-stone-500">
                  Feels like {Math.round(weather.apparentTemperatureC)}°C
                </span>
              )}
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-stone-50 border border-stone-200/70 text-xs font-medium text-stone-700">
              <WeatherIcon className={`w-3.5 h-3.5 ${iconColor}`} />
              <span>{weather.condition}</span>
            </div>
          </div>

          {/* Weather Advisory */}
          {weather.advisory && (
            <p className="text-xs text-stone-600 leading-relaxed bg-stone-50 p-2.5 rounded-xl border border-stone-100">
              {weather.advisory}
            </p>
          )}

          {/* Secondary Metrics */}
          <div className="grid grid-cols-2 gap-2 text-xs pt-1 border-t border-stone-100">
            {weather.relativeHumidity !== undefined && (
              <div className="flex items-center gap-2 p-2 rounded-xl bg-stone-50/60">
                <Droplets className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                <div className="space-y-0.5">
                  <span className="text-[10px] text-stone-400 block">Humidity</span>
                  <span className="font-bold text-stone-800">{weather.relativeHumidity}%</span>
                </div>
              </div>
            )}
            {weather.windSpeedKmH !== undefined && (
              <div className="flex items-center gap-2 p-2 rounded-xl bg-stone-50/60">
                <Wind className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                <div className="space-y-0.5">
                  <span className="text-[10px] text-stone-400 block">Wind Speed</span>
                  <span className="font-bold text-stone-800">{Math.round(weather.windSpeedKmH)} km/h</span>
                </div>
              </div>
            )}
          </div>

          {/* Source Attribution */}
          <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-[10px] text-stone-400">
            <span>Verified weather</span>
            <span>{weather.source === 'open-meteo-live' ? 'Open-Meteo API' : 'Seasonal historical'}</span>
          </div>
        </div>
      )}
    </div>
  );
};
