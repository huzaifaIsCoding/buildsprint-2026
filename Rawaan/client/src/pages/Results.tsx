import React, { useState } from 'react';
import {
  Clock,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Bus,
  MapPin,
  SlidersHorizontal,
  ChevronDown,
  Check,
  Footprints,
  Route,
  Coins
} from 'lucide-react';
import { Itinerary, PlanResponse, PlanRequest } from '../types';
import { AiAttributionBadge } from '../components/common/AiAttributionBadge';
import { DevFestRainbowTrack } from '../components/common/CulturalGraphics';
import { getExperienceImageMeta } from '../utils/experienceImages';
import { WeatherBadge } from '../components/common/WeatherBadge';

interface ResultsProps {
  planResponse?: PlanResponse | null;
  planRequest?: PlanRequest | null;
  onSelectItineraryForJourney: (itinerary: Itinerary) => void;
  onBackToPlan: () => void;
}

export const Results: React.FC<ResultsProps> = ({
  planResponse,
  planRequest,
  onSelectItineraryForJourney,
  onBackToPlan
}) => {
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number>(0);

  if (!planResponse || !planResponse.options || planResponse.options.length === 0) {
    return (
      <div className="max-w-2xl mx-auto p-12 text-center rounded-3xl bg-white border border-stone-200/90 space-y-5 shadow-xs">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#E8F0FE] text-[#1A73E8] flex items-center justify-center font-bold text-2xl shadow-2xs">
          <Route className="w-8 h-8 text-[#1A73E8]" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-sans tracking-tight">No active day plan</h2>
          <p className="text-stone-600 text-sm max-w-md mx-auto leading-relaxed">
            Choose your travelers, budget, and date in the planner to generate your custom day plans.
          </p>
        </div>
        <button
          onClick={onBackToPlan}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#1A73E8] hover:bg-[#1557B0] text-white text-sm font-bold transition-all shadow-md cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-amber-200" />
          <span>Plan a day</span>
        </button>
      </div>
    );
  }

  const { options, aiAttribution, toolActivitySummary } = planResponse;
  const activeItinerary = options[selectedOptionIndex] || options[0];

  // Friendly theme labels with corresponding accent pill colors
  const getThemeTag = (theme: string) => {
    switch (theme) {
      case 'cultural_heritage':
        return { label: 'Heritage & Culture', color: 'bg-amber-100 text-amber-900 border-amber-200' };
      case 'culinary_and_social':
        return { label: 'Food & Chai', color: 'bg-red-100 text-red-900 border-red-200' };
      case 'family_comfort':
        return { label: 'Family & Leisure', color: 'bg-emerald-100 text-emerald-900 border-emerald-200' };
      case 'compact_explorer':
        return { label: 'Highlights', color: 'bg-blue-100 text-blue-900 border-blue-200' };
      default:
        return { label: theme.replace(/_/g, ' '), color: 'bg-stone-100 text-stone-800 border-stone-200' };
    }
  };

  const budgetCeiling = activeItinerary.budgetCeilingPKR || planRequest?.groupProfile?.budgetLimitPKR || 0;
  const budgetSpent = activeItinerary.totalEstimatedCostPKR;
  const budgetLeft = activeItinerary.remainingBudgetPKR;
  const budgetPercent = budgetCeiling > 0 ? Math.min(100, Math.round((budgetSpent / budgetCeiling) * 100)) : 0;

  return (
    <div className="space-y-8 sm:space-y-10 pb-24 lg:pb-16">
      {/* Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#0F9D58]" />
            <span>Opening hours & routes verified</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 tracking-tight font-sans">
            Choose your day plan
          </h1>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            We put together two routes for your trip to Peshawar. Compare both options below and pick the schedule that fits your pace.
          </p>
        </div>

        <button
          onClick={onBackToPlan}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-stone-300 hover:border-[#1A73E8] text-xs font-bold text-stone-800 hover:text-[#1A73E8] transition-colors cursor-pointer self-start sm:self-auto shrink-0 bg-white shadow-2xs"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-stone-500" />
          <span>Edit plan</span>
        </button>
      </div>

      {/* Real-time Weather Context (if live weather available) */}
      {planResponse.weatherContext && (
        <WeatherBadge
          weather={{
            temperatureC: planResponse.weatherContext.temperatureC,
            condition: planResponse.weatherContext.condition,
            isRaining: planResponse.weatherContext.isRaining,
            advisory: planResponse.weatherContext.advisory,
            source: planResponse.weatherContext.source
          }}
          mode="banner"
        />
      )}

      {/* =========================================================================
          DAY PLANS COMPARISON CARDS
          Clean, easily comparable cards showing short name, cost, duration, stops & differences
          ========================================================================= */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold uppercase tracking-wider text-stone-500">
            Compare plans ({options.length} options)
          </h2>
          <span className="text-xs text-stone-400 font-medium">Click to view full schedule</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {options.map((opt, idx) => {
            const isSelected = selectedOptionIndex === idx;
            const themeTag = getThemeTag(opt.theme);
            const durationHours = Math.floor(opt.totalDurationMinutes / 60);
            const durationMins = opt.totalDurationMinutes % 60;
            const differentiator = opt.tradeOffs?.bestFor || opt.pacingNote;

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelectedOptionIndex(idx)}
                className={`text-left p-5 sm:p-6 rounded-3xl transition-all duration-200 border cursor-pointer relative flex flex-col justify-between ${
                  isSelected
                    ? 'bg-white border-[#1A73E8] shadow-md ring-2 ring-[#1A73E8]/20'
                    : 'bg-white/80 hover:bg-white border-stone-200/90 hover:border-stone-300 shadow-xs'
                }`}
              >
                <div className="space-y-3 w-full">
                  {/* Top Header Tag & Selection Status */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-stone-100 text-stone-800">
                        Plan 0{idx + 1}
                      </span>
                      <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${themeTag.color}`}>
                        {themeTag.label}
                      </span>
                    </div>

                    {isSelected ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#E8F0FE] text-[#1A73E8]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Selected</span>
                      </span>
                    ) : (
                      <span className="text-xs font-semibold text-stone-400 group-hover:text-stone-700">
                        Select plan
                      </span>
                    )}
                  </div>

                  {/* Plan Name & Summary */}
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-stone-900 font-sans tracking-tight">
                      {opt.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 line-clamp-2 mt-1 leading-relaxed">
                      {opt.summary}
                    </p>
                  </div>

                  {/* Meaningful Difference / Why Pick This */}
                  {differentiator && (
                    <div className="p-3 rounded-2xl bg-amber-50/70 border border-amber-200/60 text-xs text-amber-950 flex items-start gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                      <div className="leading-snug">
                        <span className="font-semibold text-amber-900">Best for: </span>
                        <span>{differentiator}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Metrics Row */}
                <div className="mt-5 pt-3.5 border-t border-stone-100 grid grid-cols-3 gap-2 text-xs w-full">
                  <div>
                    <span className="text-[10px] text-stone-600 font-bold uppercase tracking-wider block">Estimated Cost</span>
                    <span className="font-extrabold text-stone-900 text-base sm:text-lg font-mono">
                      PKR {opt.totalEstimatedCostPKR.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-stone-600 font-bold uppercase tracking-wider block">Stops</span>
                    <span className="font-extrabold text-stone-900 text-base sm:text-lg">
                      {opt.stops.length} places
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-stone-600 font-bold uppercase tracking-wider block">Duration</span>
                    <span className="font-extrabold text-stone-900 text-base sm:text-lg">
                      {durationHours}h {durationMins}m
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* =========================================================================
          SELECTED PLAN: DETAILED SCHEDULE + DESKTOP STICKY SUMMARY
          ========================================================================= */}
      <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-start">
        {/* Left Column (8 cols): Selected Plan Schedule */}
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-3xl bg-white border border-stone-200/90 shadow-sm overflow-hidden">
            <DevFestRainbowTrack height="h-[3px]" />

            <div className="p-5 sm:p-8 space-y-6">
              {/* Schedule Section Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-stone-100 text-stone-800">
                      Plan 0{selectedOptionIndex + 1}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 font-sans tracking-tight">
                      Your schedule
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
                    {activeItinerary.stops.length} stops across Peshawar • {Math.floor(activeItinerary.totalDurationMinutes / 60)} hours total
                  </p>
                </div>

                {/* Important schedule context / accessibility badge */}
                {activeItinerary.accessibilityVerified && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-medium border border-emerald-200/60 self-start sm:self-auto">
                    <Check className="w-3.5 h-3.5 text-[#0F9D58]" />
                    <span>Step-free routes checked</span>
                  </div>
                )}
              </div>

              {/* Photography-First Timeline */}
              <div className="space-y-4">
                {activeItinerary.stops.map((stop, stopIdx) => {
                  const imageMeta = getExperienceImageMeta({
                    id: stop.experienceId,
                    name: stop.experienceName,
                    category: stop.category
                  });

                  return (
                    <div key={stop.stopNumber} className="space-y-3">
                      {/* Transit Leg Between Stops */}
                      {stop.transitFromPrevious && (
                        <div className="ml-5 sm:ml-7 pl-5 border-l-2 border-dashed border-stone-300 py-2">
                          <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200/80 text-stone-700 text-xs font-medium">
                            {stop.transitFromPrevious.mode === 'brt' ? (
                              <Bus className="w-3.5 h-3.5 text-[#0F9D58]" />
                            ) : stop.transitFromPrevious.mode === 'walking' ? (
                              <Footprints className="w-3.5 h-3.5 text-stone-600" />
                            ) : (
                              <Bus className="w-3.5 h-3.5 text-[#1A73E8]" />
                            )}
                            <span className="font-semibold text-stone-900">
                              {stop.transitFromPrevious.modeName}
                            </span>
                            <span className="text-stone-400">•</span>
                            <span>{stop.transitFromPrevious.durationMinutes} min</span>
                            {stop.transitFromPrevious.estimatedCostPKR > 0 ? (
                              <>
                                <span className="text-stone-400">•</span>
                                <span className="font-semibold text-stone-900">
                                  PKR {stop.transitFromPrevious.estimatedCostPKR}
                                </span>
                              </>
                            ) : (
                              <>
                                <span className="text-stone-400">•</span>
                                <span className="text-emerald-700 font-medium">Free</span>
                              </>
                            )}
                            {stop.transitFromPrevious.brtBoardingStation && (
                              <span className="text-[11px] text-stone-500">
                                ({stop.transitFromPrevious.brtBoardingStation} → {stop.transitFromPrevious.brtAlightingStation})
                              </span>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Stop Card */}
                      <div className="flex flex-col sm:flex-row items-start gap-4 p-4 sm:p-5 rounded-2xl bg-white border border-stone-200/90 hover:border-stone-300 transition-colors shadow-2xs">
                        {/* Authentic Photography Thumbnail */}
                        <div className="relative w-full sm:w-36 h-40 sm:h-32 rounded-xl overflow-hidden shrink-0 bg-stone-900 shadow-xs">
                          <img
                            src={imageMeta.url}
                            alt={imageMeta.landmark}
                            className="w-full h-full object-cover photo-zoom"
                            loading="lazy"
                          />
                          <div className="absolute top-2 left-2 w-6 h-6 rounded-md bg-black/75 backdrop-blur-xs text-white flex items-center justify-center font-bold text-xs border border-white/20">
                            {stopIdx + 1}
                          </div>
                          {/* Unobtrusive Image Attribution */}
                          <div className="absolute bottom-1 right-1 max-w-[90%] truncate px-1.5 py-0.5 rounded bg-black/60 backdrop-blur-xs text-[9px] text-white/80 font-mono">
                            {imageMeta.author}
                          </div>
                        </div>

                        {/* Stop Details */}
                        <div className="flex-1 space-y-2 w-full">
                          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                            <h3 className="text-base sm:text-lg font-bold text-stone-900 font-sans">
                              {stop.experienceName}
                            </h3>

                            {/* Timing */}
                            <div className="flex items-center gap-1.5 text-xs font-mono text-stone-600 bg-stone-50 px-2.5 py-1 rounded-lg border border-stone-200/60 self-start sm:self-auto">
                              <Clock className="w-3.5 h-3.5 text-stone-400" />
                              <span className="font-bold text-stone-900">{stop.arrivalTime} – {stop.departureTime}</span>
                              <span className="text-stone-400 font-sans">({stop.durationMinutes}m)</span>
                            </div>
                          </div>

                          {/* Category & Location */}
                          <div className="flex items-center gap-2 text-xs text-stone-500">
                            <span className="px-2 py-0.5 rounded bg-stone-100 text-stone-700 font-semibold uppercase text-[10px]">
                              {stop.category}
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-stone-400" />
                              <span>{stop.area}</span>
                            </span>
                          </div>

                          {/* Short Activity Description */}
                          <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                            {stop.activityDescription}
                          </p>

                          {/* Discount Offer (Only displayed if actual savings exist) */}
                          {stop.appliedOffer && stop.appliedOffer.discountPKR > 0 && (
                            <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-950 text-xs flex items-center justify-between">
                              <span className="font-medium">{stop.appliedOffer.title}</span>
                              <span className="font-bold font-mono text-emerald-800">
                                -PKR {stop.appliedOffer.discountPKR.toLocaleString()} savings
                              </span>
                            </div>
                          )}

                          {/* Cost Row */}
                          <div className="pt-2 flex items-center justify-between text-xs border-t border-stone-100">
                            <span className="text-stone-500 font-medium">Estimated cost:</span>
                            <span className="font-extrabold font-mono text-stone-900 text-sm">
                              {stop.netCostPKR > 0 ? `PKR ${stop.netCostPKR.toLocaleString()}` : 'Free entry'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Progressive Disclosure: Verified Details & Disclaimers */}
              <div className="pt-4 border-t border-stone-100">
                <details className="group rounded-2xl bg-stone-50/80 border border-stone-200/80 p-4 text-xs text-stone-600">
                  <summary className="font-bold text-stone-800 cursor-pointer flex items-center justify-between select-none">
                    <span>Plan details & verified checks</span>
                    <ChevronDown className="w-4 h-4 text-stone-500 transition-transform group-open:rotate-180" />
                  </summary>

                  <div className="mt-4 pt-3 border-t border-stone-200 space-y-4">
                    {/* Truthful AI Attribution */}
                    <div>
                      <p className="font-bold text-stone-800 mb-2">Planning engine:</p>
                      <AiAttributionBadge
                        attribution={aiAttribution}
                        toolActivitySummary={toolActivitySummary}
                      />
                    </div>

                    {/* Curator Notes */}
                    {activeItinerary.curatorNote && (
                      <div className="space-y-1">
                        <p className="font-bold text-stone-800">Travel notes:</p>
                        <p className="text-stone-600 leading-relaxed">{activeItinerary.curatorNote}</p>
                      </div>
                    )}

                    {/* Disclaimer */}
                    {activeItinerary.disclaimer && (
                      <p className="text-[11px] text-stone-600 italic">
                        {activeItinerary.disclaimer}
                      </p>
                    )}
                  </div>
                </details>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (4 cols): Sticky Trip & Budget Summary (Desktop) */}
        <div className="hidden lg:block lg:col-span-4 space-y-4">
          <div className="sticky top-24 rounded-3xl bg-white border border-stone-200/90 shadow-sm p-6 space-y-5">
            {/* Summary Header */}
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <h3 className="font-bold text-stone-900 text-sm">Trip summary</h3>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-800">
                Plan 0{selectedOptionIndex + 1}
              </span>
            </div>

            {/* Compact Budget Summary */}
            <div className="space-y-3 p-4 rounded-2xl bg-stone-50 border border-stone-200/80">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-stone-600 font-medium flex items-center gap-1">
                  <Coins className="w-3.5 h-3.5 text-stone-400" />
                  <span>Estimated cost</span>
                </span>
                <span className="text-2xl font-extrabold text-stone-900 font-mono">
                  PKR {activeItinerary.totalEstimatedCostPKR.toLocaleString()}
                </span>
              </div>

              {/* Cost Breakdown */}
              <div className="text-[11px] text-stone-500 flex items-center justify-between pt-1 border-t border-stone-200/60">
                <span>Activities: PKR {activeItinerary.totalActivitiesCostPKR.toLocaleString()}</span>
                <span>Transit: PKR {activeItinerary.totalTransitCostPKR.toLocaleString()}</span>
              </div>

              {/* Budget Left Indicator */}
              {budgetCeiling > 0 && (
                <div className="pt-2 border-t border-stone-200/60 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-stone-600 font-medium">Budget left:</span>
                    <span className="font-bold text-[#0F9D58] font-mono">
                      PKR {budgetLeft.toLocaleString()}
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full h-1.5 rounded-full bg-stone-200 overflow-hidden">
                    <div
                      className="h-full bg-[#1A73E8] rounded-full transition-all duration-300"
                      style={{ width: `${budgetPercent}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-stone-400 block text-right">
                    {budgetPercent}% of PKR {budgetCeiling.toLocaleString()} budget used
                  </span>
                </div>
              )}

              {/* Discount Savings (Only if > 0) */}
              {activeItinerary.totalSavingsPKR > 0 && (
                <div className="pt-1.5 text-xs text-[#0F9D58] font-semibold flex items-center justify-between">
                  <span>Special offers savings:</span>
                  <span className="font-mono">PKR {activeItinerary.totalSavingsPKR.toLocaleString()}</span>
                </div>
              )}
            </div>

            {/* Plan Quick Facts */}
            <div className="space-y-2.5 text-xs text-stone-600">
              <div className="flex items-center justify-between">
                <span>Total time:</span>
                <span className="font-semibold text-stone-900">
                  {Math.floor(activeItinerary.totalDurationMinutes / 60)}h {activeItinerary.totalDurationMinutes % 60}m
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Stops:</span>
                <span className="font-semibold text-stone-900">
                  {activeItinerary.stops.length} destinations
                </span>
              </div>
              {activeItinerary.pacingNote && (
                <div className="pt-2 border-t border-stone-200/60 space-y-1">
                  <span className="text-[11px] text-stone-500 font-medium">Pacing & rhythm:</span>
                  <p className="text-xs text-stone-800 leading-snug">
                    {activeItinerary.pacingNote}
                  </p>
                </div>
              )}
            </div>

            {/* Prominent Primary Action: Start Journey */}
            <div className="pt-2 space-y-2">
              <button
                type="button"
                onClick={() => onSelectItineraryForJourney(activeItinerary)}
                className="w-full py-4 px-6 rounded-2xl bg-[#1A73E8] hover:bg-[#1557B0] text-white font-bold text-base transition-all duration-200 shadow-md hover:shadow-lg shadow-[#1A73E8]/25 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Start journey</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={onBackToPlan}
                className="w-full py-2.5 text-xs text-stone-500 hover:text-[#1A73E8] font-semibold text-center transition-colors cursor-pointer"
              >
                Edit plan
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          MOBILE STICKY ACTION BAR
          Convenient bottom bar on mobile with cost, budget left & start journey CTA
          ========================================================================= */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-stone-200/90 p-3.5 shadow-lg z-30 flex items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-stone-100 text-stone-700">
              Plan 0{selectedOptionIndex + 1}
            </span>
            <span className="text-xs font-bold text-stone-900 font-mono">
              PKR {activeItinerary.totalEstimatedCostPKR.toLocaleString()}
            </span>
          </div>
          {budgetCeiling > 0 && (
            <span className="text-[11px] text-[#0F9D58] font-medium block">
              PKR {budgetLeft.toLocaleString()} budget left
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelectItineraryForJourney(activeItinerary)}
          className="py-3 px-5 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white font-bold text-xs transition-all shadow-md flex items-center gap-2 cursor-pointer shrink-0"
        >
          <span>Start journey</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
