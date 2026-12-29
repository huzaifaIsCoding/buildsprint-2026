import React from 'react';
import { Clock, MapPin, Bus, Footprints, ChevronRight, Check, ArrowRight } from 'lucide-react';
import { ItineraryStop } from '../../types';
import { getExperienceImageMeta } from '../../utils/experienceImages';

export interface DestinationTimelineCardProps {
  stop: ItineraryStop;
  stopIndex: number;
  onClick: (stop: ItineraryStop) => void;
  showTransit?: boolean;
  status?: 'completed' | 'current' | 'upcoming';
}

/**
 * Clean everyday duration formatter (e.g. 90m -> 1 hr 30 min, 45m -> 45 min)
 */
export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h} hr`;
  return `${h} hr ${m} min`;
}

/**
 * Shorten transport labels to Zu BRT, Walking and Rickshaw
 */
function getShortTransportLabel(mode?: string, modeName?: string): string {
  if (mode === 'brt' || modeName?.toLowerCase().includes('brt')) return 'Zu BRT';
  if (mode === 'walking' || modeName?.toLowerCase().includes('walk')) return 'Walking';
  if (
    mode === 'ride_hailing' ||
    modeName?.toLowerCase().includes('rickshaw') ||
    modeName?.toLowerCase().includes('ride')
  ) {
    return 'Rickshaw';
  }
  return modeName || 'Transit';
}

export const DestinationTimelineCard: React.FC<DestinationTimelineCardProps> = ({
  stop,
  stopIndex,
  onClick,
  showTransit = true,
  status
}) => {
  const isCompleted = status === 'completed';
  const isCurrent = status === 'current';
  const imageMeta = getExperienceImageMeta({
    id: stop.experienceId,
    name: stop.experienceName,
    category: stop.category
  });

  const transitLabel = stop.transitFromPrevious
    ? getShortTransportLabel(stop.transitFromPrevious.mode, stop.transitFromPrevious.modeName)
    : '';

  return (
    <div className="space-y-3 font-sans">
      {/* Transit Leg Between Stops (if applicable) */}
      {showTransit && stop.transitFromPrevious && (
        <div className="ml-5 sm:ml-7 pl-5 border-l-2 border-dashed border-stone-300 py-1.5">
          <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200/80 text-stone-700 text-xs font-medium">
            {stop.transitFromPrevious.mode === 'brt' ? (
              <Bus className="w-3.5 h-3.5 text-[#0F9D58]" />
            ) : stop.transitFromPrevious.mode === 'walking' ? (
              <Footprints className="w-3.5 h-3.5 text-stone-600" />
            ) : (
              <Bus className="w-3.5 h-3.5 text-[#1A73E8]" />
            )}
            <span className="font-semibold text-stone-900 font-sans">
              {transitLabel}
            </span>
            <span className="text-stone-300">•</span>
            <span className="font-sans">{formatDuration(stop.transitFromPrevious.durationMinutes)}</span>
            <span className="text-stone-300">•</span>
            {stop.transitFromPrevious.estimatedCostPKR > 0 ? (
              <span className="font-semibold text-stone-900 font-sans">
                PKR {stop.transitFromPrevious.estimatedCostPKR}
              </span>
            ) : (
              <span className="text-emerald-700 font-semibold font-sans">Free</span>
            )}
            {stop.transitFromPrevious.brtBoardingStation && (
              <span className="text-[11px] text-stone-500 font-sans inline-flex items-center gap-1">
                <span>({stop.transitFromPrevious.brtBoardingStation}</span>
                <ArrowRight className="w-2.5 h-2.5 inline text-stone-400" />
                <span>{stop.transitFromPrevious.brtAlightingStation})</span>
              </span>
            )}
          </div>
        </div>
      )}

      {/* Clickable Destination Card */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onClick(stop)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick(stop);
          }
        }}
        className={`group cursor-pointer flex flex-col sm:flex-row items-start sm:items-center gap-4 p-3.5 sm:p-4 rounded-2xl transition-all shadow-2xs select-none ${
          isCurrent
            ? 'bg-blue-50/40 border-2 border-[#1A73E8] ring-2 ring-[#1A73E8]/20 shadow-xs'
            : isCompleted
            ? 'bg-stone-50/80 border border-emerald-200/90 opacity-90'
            : 'bg-white border border-stone-200/90 hover:border-[#1A73E8] hover:shadow-md'
        }`}
        aria-label={`View details for ${stop.experienceName}`}
      >
        {/* Authentic Photography Thumbnail */}
        <div className="relative w-full sm:w-32 h-36 sm:h-24 rounded-xl overflow-hidden shrink-0 bg-stone-900 shadow-2xs">
          <img
            src={imageMeta.url}
            alt={imageMeta.landmark}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          <div
            className={`absolute top-2 left-2 w-6 h-6 rounded-md text-white flex items-center justify-center font-bold text-xs border border-white/20 font-sans shadow-xs ${
              isCompleted
                ? 'bg-[#0F9D58]'
                : isCurrent
                ? 'bg-[#1A73E8]'
                : 'bg-black/75 backdrop-blur-xs'
            }`}
          >
            {isCompleted ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : stopIndex + 1}
          </div>
          {/* Photo author attribution */}
          <div className="absolute bottom-1 right-1 max-w-[90%] truncate px-1.5 py-0.5 rounded bg-black/60 backdrop-blur-xs text-[9px] text-white/80 font-sans">
            {imageMeta.author}
          </div>
        </div>

        {/* Essential Card Details */}
        <div className="flex-1 space-y-1.5 w-full">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-base font-bold text-stone-900 group-hover:text-[#1A73E8] transition-colors font-sans">
                {stop.experienceName}
              </h3>
              {isCompleted && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#0F9D58]/10 text-[#0F9D58] font-sans">
                  Visited
                </span>
              )}
              {isCurrent && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#1A73E8] text-white font-sans inline-flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  <span>Current stop</span>
                </span>
              )}
            </div>

            {/* Visit Timings */}
            <div className="flex items-center gap-1.5 text-xs text-stone-600 bg-stone-50 px-2 py-0.5 rounded-lg border border-stone-200/60 font-sans self-start sm:self-auto">
              <Clock className="w-3 h-3 text-stone-400" />
              <span className="font-bold text-stone-900">{stop.arrivalTime} – {stop.departureTime}</span>
              <span className="text-stone-400">({formatDuration(stop.durationMinutes)})</span>
            </div>
          </div>

          {/* Neighborhood */}
          <div className="flex items-center gap-1.5 text-xs text-stone-500 font-sans">
            <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0" />
            <span className="font-medium text-stone-600">{stop.area}</span>
          </div>

          {/* Cost Row & Click prompt */}
          <div className="pt-2 flex items-center justify-between text-xs border-t border-stone-100">
            <div className="flex items-center gap-1.5">
              <span className="text-stone-500 font-medium">Activity & entry:</span>
              <span className="font-extrabold text-stone-900 text-sm font-sans">
                {stop.netCostPKR > 0 ? `PKR ${stop.netCostPKR.toLocaleString()}` : 'Free'}
              </span>
            </div>

            <div className="flex items-center gap-1 text-[11px] font-semibold text-[#1A73E8] group-hover:underline">
              <span>View details</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
