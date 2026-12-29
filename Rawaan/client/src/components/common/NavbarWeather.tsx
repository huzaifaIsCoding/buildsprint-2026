import React, { useState, useRef, useEffect } from 'react';
import { Sun, CloudSun, CloudRain, Droplets, Wind, X, MapPin, RotateCw } from 'lucide-react';
import { useWeather } from '../../utils/useWeather';

export const NavbarWeather: React.FC = () => {
  const { weather, loading, refresh } = useWeather();
  const [isOpen, setIsOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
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

  const handleManualRefresh = async () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    await refresh();
    setTimeout(() => setIsRefreshing(false), 500);
  };

  if (loading && !weather) {
    return (
      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 border border-stone-200/80 text-stone-400 text-xs font-sans animate-pulse shadow-2xs">
        <CloudSun className="w-3.5 h-3.5" />
        <span className="text-[11px] font-medium hidden sm:inline">Peshawar...</span>
      </div>
    );
  }

  if (!weather) return null;

  const isRain = weather.isRaining;
  const isSunny = !isRain && (weather.condition.toLowerCase().includes('sun') || weather.condition.toLowerCase().includes('clear'));
  const tempRounded = Math.round(weather.temperatureC);

  const WeatherIcon = isRain ? CloudRain : isSunny ? Sun : CloudSun;
  const iconColor = isRain ? 'text-blue-500' : isSunny ? 'text-amber-500' : 'text-sky-500';

  return (
    <div className="relative font-sans" ref={containerRef}>
      {/* Refined dynamic weather pill button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={`Peshawar weather: ${tempRounded}°C, ${weather.condition}`}
        className={`group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer font-sans select-none shadow-2xs ${
          isOpen
            ? 'bg-white text-stone-900 border-[#1A73E8] ring-2 ring-[#1A73E8]/20 shadow-xs'
            : 'bg-white/95 hover:bg-white text-stone-800 border-stone-200/90 hover:border-stone-300 hover:shadow-xs'
        }`}
      >
        <span className="relative flex items-center justify-center">
          <WeatherIcon className={`w-3.5 h-3.5 ${iconColor} shrink-0 transition-transform group-hover:scale-110`} />
        </span>
        <span className="font-extrabold text-stone-900 font-sans tracking-tight">{tempRounded}°C</span>
        <span className="text-[11px] text-stone-500 font-medium font-sans hidden sm:inline truncate max-w-[90px]">
          {weather.condition}
        </span>
      </button>

      {/* Weather Details Popover */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-72 sm:w-80 rounded-2xl bg-white border border-stone-200/90 shadow-xl overflow-hidden z-50 animate-fadeIn font-sans">
          {/* Subtle DevFest Accent Line */}
          <div className="h-[2px] w-full bg-gradient-to-r from-[#1A73E8] via-[#FBBC04] to-[#0F9D58]" />

          <div className="p-4 space-y-3">
            {/* Header */}
            <div className="flex items-center justify-between pb-2 border-b border-stone-100">
              <div className="flex items-center gap-1.5 text-xs font-bold text-stone-800">
                <MapPin className="w-3.5 h-3.5 text-[#1A73E8]" />
                <span>Peshawar, Pakistan</span>
                <span className="text-stone-300">•</span>
                <span className="text-emerald-700 font-semibold text-[10px] bg-emerald-50 px-1.5 py-0.5 rounded-full border border-emerald-200/60">
                  Live
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={handleManualRefresh}
                  disabled={isRefreshing}
                  className={`p-1 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer ${
                    isRefreshing ? 'animate-spin text-[#1A73E8]' : ''
                  }`}
                  aria-label="Refresh weather"
                  title="Refresh weather"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
                  aria-label="Close weather details"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Current Temp & Main Condition */}
            <div className="flex items-center justify-between gap-3 pt-0.5">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-stone-900 font-sans tracking-tight">
                  {tempRounded}°C
                </span>
                {weather.apparentTemperatureC !== undefined && (
                  <span className="text-xs text-stone-500 font-sans">
                    Feels like {Math.round(weather.apparentTemperatureC)}°C
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-stone-50 border border-stone-200/80 text-xs font-medium text-stone-700 shadow-2xs">
                <WeatherIcon className={`w-3.5 h-3.5 ${iconColor}`} />
                <span className="font-semibold">{weather.condition}</span>
              </div>
            </div>

            {/* Weather Advisory */}
            {weather.advisory && (
              <p className="text-xs text-stone-600 leading-relaxed bg-stone-50/80 p-2.5 rounded-xl border border-stone-200/60">
                {weather.advisory}
              </p>
            )}

            {/* Secondary Metrics */}
            <div className="grid grid-cols-2 gap-2 text-xs pt-1 border-t border-stone-100">
              {weather.relativeHumidity !== undefined && (
                <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-stone-50/70 border border-stone-100">
                  <Droplets className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-stone-400 block font-medium">Humidity</span>
                    <span className="font-extrabold text-stone-800 font-sans">{weather.relativeHumidity}%</span>
                  </div>
                </div>
              )}
              {weather.windSpeedKmH !== undefined && (
                <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-stone-50/70 border border-stone-100">
                  <Wind className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-stone-400 block font-medium">Wind Speed</span>
                    <span className="font-extrabold text-stone-800 font-sans">{Math.round(weather.windSpeedKmH)} km/h</span>
                  </div>
                </div>
              )}
            </div>

            {/* Source & Cache Status */}
            <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-[10px] text-stone-400 font-sans">
              <span>Auto-refreshes every 10 min</span>
              <span>{weather.source === 'open-meteo-live' ? 'Open-Meteo API' : 'Peshawar Met Cache'}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
