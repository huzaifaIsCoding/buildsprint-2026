import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  SlidersHorizontal,
  ChevronDown,
  Check,
  Route,
  Coins,
  CloudRain,
  AlertCircle,
  Sliders,
  X,
  Trash2,
  RotateCw,
  Plus,
  AlertTriangle
} from 'lucide-react';
import { Itinerary, PlanResponse, PlanRequest, Experience } from '../types';
import { AiAttributionBadge } from '../components/common/AiAttributionBadge';
import { DestinationTimelineCard, formatDuration } from '../components/itinerary/DestinationTimelineCard';
import { DestinationModal } from '../components/common/DestinationModal';
import { getExperienceByIdSync, getAllExperiences } from '../utils/experiences';
import { getExperienceImageMeta } from '../utils/experienceImages';
import { sanitizePlanTitle } from '../utils/friendlyCopy';

interface ResultsProps {
  planResponse?: PlanResponse | null;
  planRequest?: PlanRequest | null;
  onSelectItineraryForJourney: (itinerary: Itinerary) => void;
  onBackToPlan: () => void;
  onUpdatePlanResponse?: (updated: PlanResponse) => void;
}

/**
 * Short, clean, destination-based plan titles reflecting actual activities and transit
 */
function getShortPlanTitle(itinerary: Itinerary, idx: number): string {
  let rawTitle = sanitizePlanTitle(itinerary.title)
    .replace(/^Day Plan \d+:\s*/i, '')
    .replace(/^Plan \d+:\s*/i, '')
    .trim();

  // If title is already punchy and authentic (and does not mislabel walks), use it
  if (rawTitle && rawTitle.length <= 38 && !rawTitle.toLowerCase().includes('day plan')) {
    return rawTitle;
  }

  const stops = itinerary.stops || [];
  const hasBrt = stops.some((s) => s.transitFromPrevious?.mode === 'brt');
  const allWalking =
    stops.length > 1 && stops.every((s) => !s.transitFromPrevious || s.transitFromPrevious.mode === 'walking');
  const categories = stops.map((s) => s.category);
  const hasFood = categories.includes('food');
  const hasHeritage = categories.includes('heritage');
  const hasCraft = categories.includes('craft');
  const hasNature = categories.includes('nature') || categories.includes('recreation');

  const transitSuffix = hasBrt ? ' via Zu BRT' : allWalking ? ' (Walk)' : '';

  if (hasHeritage && hasFood) {
    return `Heritage & Flavors${transitSuffix}`;
  }
  if (hasFood) {
    return `Peshawar Food Trail${transitSuffix}`;
  }
  if (hasCraft) {
    return `Artisans & Bazaars${transitSuffix}`;
  }
  if (hasNature) {
    return `Gardens & Promenades${transitSuffix}`;
  }
  if (hasHeritage) {
    return `Historic Walled City${transitSuffix}`;
  }

  return rawTitle.length <= 36 ? rawTitle : `Peshawar Plan 0${idx + 1}`;
}

/**
 * Concise destination-focused summary
 */
function getShortPlanSummary(itinerary: Itinerary): string {
  if (itinerary.stops && itinerary.stops.length > 0) {
    const stopsList = itinerary.stops
      .map((s) => s.experienceName.split(' (')[0].replace(' Complex', '').replace(' Haveli', ''))
      .slice(0, 3)
      .join(', ');
    const extraCount = itinerary.stops.length - 3;
    return `${stopsList}${extraCount > 0 ? `, +${extraCount} more` : ''}.`;
  }
  return itinerary.summary;
}

export const Results: React.FC<ResultsProps> = ({
  planResponse,
  planRequest,
  onSelectItineraryForJourney,
  onBackToPlan,
  onUpdatePlanResponse
}) => {
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number>(0);
  const [selectedStopExpId, setSelectedStopExpId] = useState<string | null>(null);

  // Customization state
  const [catalog, setCatalog] = useState<Experience[]>([]);
  const [isCustomizeOpen, setIsCustomizeOpen] = useState<boolean>(false);
  const [customizing, setCustomizing] = useState<boolean>(false);
  const [customizeError, setCustomizeError] = useState<string | null>(null);
  const [customizeSuccess, setCustomizeSuccess] = useState<string | null>(null);
  const [replacingStopNumber, setReplacingStopNumber] = useState<number | null>(null);
  const [isAddOpen, setIsAddOpen] = useState<boolean>(false);

  useEffect(() => {
    getAllExperiences().then((map) => {
      setCatalog(Array.from(map.values()));
    }).catch(() => {});
  }, []);

  if (!planResponse || !planResponse.options || planResponse.options.length === 0) {
    return (
      <div className="max-w-2xl mx-auto p-12 text-center rounded-3xl bg-white border border-stone-200/90 space-y-5 shadow-xs font-sans">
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
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#1A73E8] hover:bg-[#1557B0] text-white text-sm font-bold transition-all shadow-md cursor-pointer font-sans"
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
        return { label: 'Heritage', color: 'bg-amber-100 text-amber-900 border-amber-200' };
      case 'culinary_and_social':
        return { label: 'Food & Chai', color: 'bg-red-100 text-red-900 border-red-200' };
      case 'family_comfort':
        return { label: 'Leisure', color: 'bg-emerald-100 text-emerald-900 border-emerald-200' };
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

  // Execute plan customization via backend API
  const executePlanCustomization = async (newExperienceIds: string[]) => {
    setCustomizing(true);
    setCustomizeError(null);
    setCustomizeSuccess(null);

    try {
      const res = await fetch('/api/plan/customize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          originalItinerary: activeItinerary,
          experienceIds: newExperienceIds,
          groupProfile: planRequest?.groupProfile,
          allowBrt: activeItinerary.allowBrt ?? planRequest?.allowBrt ?? true
        })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setCustomizeError(data.message || 'Could not validate this plan modification.');
        setCustomizing(false);
        return;
      }

      if (onUpdatePlanResponse && planResponse) {
        const updatedOptions = [...planResponse.options];
        updatedOptions[selectedOptionIndex] = data.itinerary;
        const updatedPlanResponse: PlanResponse = {
          ...planResponse,
          options: updatedOptions
        };
        onUpdatePlanResponse(updatedPlanResponse);
      }

      setCustomizeSuccess('Schedule updated! Transit routes, timings, and costs recalculated.');
      setReplacingStopNumber(null);
      setIsAddOpen(false);
    } catch (err: any) {
      setCustomizeError('Network error connecting to planning service. Please try again.');
    } finally {
      setCustomizing(false);
    }
  };

  const handleRemoveStop = (stopNumber: number) => {
    const remaining = activeItinerary.stops
      .filter((s) => s.stopNumber !== stopNumber)
      .map((s) => s.experienceId);

    if (remaining.length < 4) {
      setCustomizeError('A complete Peshawar day plan requires at least 4 scheduled stops.');
      return;
    }
    executePlanCustomization(remaining);
  };

  const handleReplaceStop = (stopNumber: number, newExpId: string) => {
    const updated = activeItinerary.stops.map((s) =>
      s.stopNumber === stopNumber ? newExpId : s.experienceId
    );
    executePlanCustomization(updated);
  };

  const handleAddStop = (newExpId: string) => {
    const existingIds = activeItinerary.stops.map((s) => s.experienceId);
    if (existingIds.includes(newExpId)) {
      setCustomizeError('This destination is already in your schedule.');
      return;
    }
    executePlanCustomization([...existingIds, newExpId]);
  };

  return (
    <div className="space-y-8 sm:space-y-10 pb-24 lg:pb-16 font-sans">
      {/* Standardized Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-gray-200/80">
        <div className="space-y-1.5 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-gray-950 font-sans">
            Your day plans
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-sans">
            We put together two routes for your trip to Peshawar. Compare both options below and pick the schedule that fits your pace.
          </p>
        </div>

        <button
          onClick={onBackToPlan}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 hover:border-[#1A73E8] text-xs font-bold text-gray-700 hover:text-[#1A73E8] transition-colors cursor-pointer self-start sm:self-auto shrink-0 bg-white shadow-2xs font-sans"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-gray-500" />
          <span>Edit plan</span>
        </button>
      </div>

      {/* Relevant Weather Forecast / Disruption Notice (if rain or severe weather) */}
      {planResponse.weatherContext?.isRaining && (
        <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-200 text-blue-900 text-xs flex items-center gap-2.5 shadow-2xs">
          <CloudRain className="w-4 h-4 text-blue-600 shrink-0" />
          <p className="leading-snug">
            <strong className="font-semibold">Weather advisory: </strong>
            {planResponse.weatherContext.advisory || 'Rain forecasted on your trip date. Indoor havelis and museums have been prioritized.'}
          </p>
        </div>
      )}

      {/* Selected Destinations Conflict Explanation Notice */}
      {planResponse.message && (
        <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center gap-2.5 shadow-2xs font-sans">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
          <p className="leading-snug">{planResponse.message}</p>
        </div>
      )}

      {/* =========================================================================
          DAY PLANS COMPARISON CARDS
          Two distinct, easily comparable cards showing short name, cost, duration & stops
          ========================================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {options.map((opt, idx) => {
          const isSelected = selectedOptionIndex === idx;
          const themeTag = getThemeTag(opt.theme);
          const shortTitle = getShortPlanTitle(opt, idx);
          const shortSummary = getShortPlanSummary(opt);

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSelectedOptionIndex(idx)}
              className={`group text-left p-5 sm:p-6 rounded-3xl transition-all duration-200 border cursor-pointer relative flex flex-col justify-between font-sans select-none ${
                isSelected
                  ? 'bg-white border-[#1A73E8] shadow-md ring-2 ring-[#1A73E8]/20'
                  : 'bg-stone-50/70 hover:bg-white border-stone-200/90 hover:border-[#1A73E8]/80 shadow-2xs hover:shadow-md hover:-translate-y-0.5'
              }`}
            >
              <div className="space-y-3 w-full">
                {/* Top Header Tag & Selection Status */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-stone-100 text-stone-800 font-sans">
                      Plan 0{idx + 1}
                    </span>
                    <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${themeTag.color} font-sans`}>
                      {themeTag.label}
                    </span>
                  </div>

                  {isSelected ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#E8F0FE] text-[#1A73E8] font-sans ring-1 ring-[#1A73E8]/20 shadow-2xs">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Active schedule</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-white text-stone-700 border border-stone-300 group-hover:bg-[#1A73E8] group-hover:text-white group-hover:border-[#1A73E8] transition-all font-sans shadow-2xs">
                      <span>View this plan</span>
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  )}
                </div>

                {/* Plan Name & Summary */}
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-stone-900 font-sans tracking-tight group-hover:text-[#1A73E8] transition-colors">
                    {shortTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 line-clamp-2 mt-1 leading-relaxed font-sans">
                    {shortSummary}
                  </p>
                </div>
              </div>

              {/* Metrics Row */}
              <div className="mt-5 pt-3.5 border-t border-stone-100 grid grid-cols-3 gap-2 text-xs w-full">
                <div>
                  <span className="text-[10px] text-stone-500 font-bold uppercase tracking-wider block font-sans">Total Cost</span>
                  <span className="font-extrabold text-stone-900 text-base sm:text-lg font-sans">
                    PKR {opt.totalEstimatedCostPKR.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-stone-500 block font-normal mt-0.5">Places & transit</span>
                </div>
                <div>
                  <span className="text-[10px] text-stone-500 font-bold uppercase tracking-wider block font-sans">Stops</span>
                  <span className="font-extrabold text-stone-900 text-base sm:text-lg font-sans">
                    {opt.stops.length} places
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-stone-500 font-bold uppercase tracking-wider block font-sans">Duration</span>
                  <span className="font-extrabold text-stone-900 text-base sm:text-lg font-sans">
                    {formatDuration(opt.totalDurationMinutes)}
                  </span>
                </div>
              </div>

              {/* Bottom selection feedback */}
              <div className="mt-3 pt-2 text-[11px] flex items-center justify-between border-t border-stone-100/70 w-full font-sans">
                {isSelected ? (
                  <>
                    <span className="font-bold text-[#1A73E8]">Currently viewing schedule below</span>
                    <span className="w-2 h-2 rounded-full bg-[#1A73E8] animate-pulse" />
                  </>
                ) : (
                  <>
                    <span className="font-medium text-stone-500 group-hover:text-[#1A73E8] transition-colors">Click to switch to this plan</span>
                    <span className="font-bold text-stone-400 group-hover:text-[#1A73E8] transition-colors inline-flex items-center gap-1">
                      <span>Switch view</span>
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* =========================================================================
          DETAILED SCHEDULE & STICKY SUMMARY LAYOUT
          Two-column desktop layout (8 cols schedule, 4 cols sticky summary)
          ========================================================================= */}
      <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-start">
        {/* Left Column (8 cols): Selected Plan Schedule */}
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-3xl bg-white border border-stone-200/90 shadow-sm overflow-hidden">
            <div className="p-5 sm:p-8 space-y-6">
              {/* Schedule Section Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-stone-100 text-stone-800 font-sans">
                      Plan 0{selectedOptionIndex + 1}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 font-sans tracking-tight">
                      Your schedule
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-500 mt-0.5 font-sans">
                    {activeItinerary.stops.length} stops across Peshawar • {formatDuration(activeItinerary.totalDurationMinutes)} total
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsCustomizeOpen(true);
                      setCustomizeError(null);
                      setCustomizeSuccess(null);
                      setReplacingStopNumber(null);
                      setIsAddOpen(false);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 bg-white hover:border-[#1A73E8] hover:text-[#1A73E8] text-xs font-bold text-stone-700 transition-colors shadow-2xs cursor-pointer font-sans"
                    title="Add, remove, or swap destinations"
                  >
                    <Sliders className="w-3.5 h-3.5 text-stone-500" />
                    <span>Customize stops</span>
                  </button>

                  {/* Truthful Accessibility Status (Distinguishes between checked and step-free satisfied) */}
                  {(() => {
                    const inaccessibleStops = activeItinerary.stops.filter((s) => {
                      if (s.isWheelchairAccessible !== undefined) return !s.isWheelchairAccessible;
                      const exp = getExperienceByIdSync(s.experienceId);
                      if (exp) return !exp.accessibility.wheelchairAccessible;
                      return s.experienceId === 'exp_sethi_house' || s.experienceName.toLowerCase().includes('sethi');
                    });
                    const isTrulyStepFree =
                      activeItinerary.isStepFree !== undefined
                        ? activeItinerary.isStepFree
                        : inaccessibleStops.length === 0;

                    return isTrulyStepFree ? (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200/70 self-start sm:self-auto font-sans shadow-2xs">
                        <Check className="w-3.5 h-3.5 text-[#0F9D58]" />
                        <span>Step-free verified (all stops accessible)</span>
                      </div>
                    ) : (
                      <div
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-900 text-xs font-semibold border border-amber-200/80 self-start sm:self-auto font-sans shadow-2xs"
                        title={activeItinerary.accessibilitySummary || 'Contains historical steps or stairs'}
                      >
                        <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                        <span>Accessibility checked • Historical stairs present</span>
                      </div>
                    );
                  })()}
                </div>
              </div>

              {/* Simplified Photography-First Timeline (Clickable cards) */}
              <div className="space-y-4">
                {activeItinerary.stops.map((stop, stopIdx) => (
                  <DestinationTimelineCard
                    key={stop.stopNumber}
                    stop={stop}
                    stopIndex={stopIdx}
                    onClick={(st) => setSelectedStopExpId(st.experienceId)}
                    showTransit={true}
                  />
                ))}
              </div>

              {/* Progressive Disclosure: Verified Details & Planning Engine */}
              <div className="pt-4 border-t border-stone-100">
                <details className="group rounded-2xl bg-stone-50/80 border border-stone-200/80 p-4 text-xs text-stone-600 font-sans">
                  <summary className="font-bold text-stone-800 cursor-pointer flex items-center justify-between select-none">
                    <span>Plan details & verification</span>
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

                    {/* Accessibility Verification Summary */}
                    {activeItinerary.accessibilitySummary && (
                      <div className="space-y-1">
                        <p className="font-bold text-stone-800">Accessibility evaluation:</p>
                        <p className="text-stone-600 leading-relaxed">
                          {activeItinerary.accessibilitySummary}
                        </p>
                      </div>
                    )}

                    {/* Curator Notes */}
                    {activeItinerary.curatorNote && (
                      <div className="space-y-1">
                        <p className="font-bold text-stone-800">Travel notes:</p>
                        <p className="text-stone-600 leading-relaxed">{activeItinerary.curatorNote}</p>
                      </div>
                    )}

                    {/* Disclaimer */}
                    {activeItinerary.disclaimer && (
                      <p className="text-[11px] text-stone-500 italic">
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
        <div className="hidden lg:block lg:col-span-4 space-y-4 font-sans">
          <div className="sticky top-24 rounded-3xl bg-white border border-stone-200/90 shadow-sm p-6 space-y-5">
            {/* Summary Header */}
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <h3 className="font-bold text-stone-900 text-sm font-sans">Trip summary</h3>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-800 font-sans">
                Plan 0{selectedOptionIndex + 1}
              </span>
            </div>

            {/* Compact Budget Summary */}
            <div className="space-y-3 p-4 rounded-2xl bg-stone-50 border border-stone-200/80">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-stone-600 font-medium flex items-center gap-1 font-sans">
                  <Coins className="w-3.5 h-3.5 text-stone-400" />
                  <span>Total estimated cost</span>
                </span>
                <span className="text-2xl font-extrabold text-stone-900 font-sans">
                  PKR {activeItinerary.totalEstimatedCostPKR.toLocaleString()}
                </span>
              </div>

              {/* Cost Breakdown */}
              <div className="text-[11px] text-stone-600 flex items-center justify-between pt-1.5 border-t border-stone-200/60 font-sans">
                <span>Places & food: PKR {activeItinerary.totalActivitiesCostPKR.toLocaleString()}</span>
                <span>Transit: PKR {activeItinerary.totalTransitCostPKR.toLocaleString()}</span>
              </div>

              {/* Budget Left Indicator */}
              {budgetCeiling > 0 && (
                <div className="pt-2 border-t border-stone-200/60 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-stone-600 font-medium font-sans">Budget left:</span>
                    <span className="font-bold text-[#0F9D58] font-sans">
                      PKR {budgetLeft.toLocaleString()}
                    </span>
                  </div>

                  {/* Clean progress bar without redundant percentage text */}
                  <div className="w-full h-1.5 rounded-full bg-stone-200 overflow-hidden">
                    <div
                      className="h-full bg-[#1A73E8] rounded-full transition-all duration-300"
                      style={{ width: `${budgetPercent}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Discount Savings (Only if > 0) */}
              {activeItinerary.totalSavingsPKR > 0 && (
                <div className="pt-1.5 text-xs text-[#0F9D58] font-semibold flex items-center justify-between font-sans">
                  <span>Special offers savings:</span>
                  <span className="font-bold">PKR {activeItinerary.totalSavingsPKR.toLocaleString()}</span>
                </div>
              )}
            </div>

            {/* Plan Quick Facts */}
            <div className="space-y-2.5 text-xs text-stone-600 font-sans">
              <div className="flex items-center justify-between">
                <span>Total time:</span>
                <span className="font-semibold text-stone-900 font-sans">
                  {formatDuration(activeItinerary.totalDurationMinutes)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Stops:</span>
                <span className="font-semibold text-stone-900 font-sans">
                  {activeItinerary.stops.length} destinations
                </span>
              </div>
            </div>

            {/* Prominent Primary Action: Start Journey */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onSelectItineraryForJourney(activeItinerary)}
                className="w-full py-4 px-6 rounded-2xl bg-[#1A73E8] hover:bg-[#1557B0] text-white font-bold text-base transition-all duration-200 shadow-md hover:shadow-lg shadow-[#1A73E8]/25 flex items-center justify-center gap-2 cursor-pointer font-sans"
              >
                <span>Start journey</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          DESTINATION DETAILS MODAL
          Shared with Explore page; shows rich details when clicking any stop card
          ========================================================================= */}
      <DestinationModal
        experienceId={selectedStopExpId}
        isOpen={!!selectedStopExpId}
        onClose={() => setSelectedStopExpId(null)}
        isAlreadyAdded={true}
      />

      {/* =========================================================================
          PLAN CUSTOMIZATION MODAL
          Compact modal to remove, replace, or add stops and revalidate routes & budget
          ========================================================================= */}
      {isCustomizeOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 font-sans animate-fadeIn">
          <div className="w-full max-w-xl rounded-3xl bg-white border border-stone-200 shadow-xl overflow-hidden space-y-4 p-5 sm:p-6 relative max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-start justify-between gap-4 border-b border-stone-100 pb-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-stone-100 text-stone-800 font-sans">
                    Plan 0{selectedOptionIndex + 1}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-stone-900 tracking-tight font-sans">
                    Customize your schedule
                  </h3>
                </div>
                <p className="text-xs text-stone-500 font-sans">
                  Add, remove, or swap destinations. Transit routes, timings, and costs will be verified automatically.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCustomizeOpen(false)}
                className="p-1.5 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
                aria-label="Close customization"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Error Message */}
            {customizeError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2 animate-fadeIn font-sans">
                <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="font-bold">Cannot update plan</p>
                  <p className="mt-0.5 text-stone-700">{customizeError}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setCustomizeError(null)}
                  className="p-1 text-stone-400 hover:text-stone-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Success Message */}
            {customizeSuccess && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 animate-fadeIn font-sans">
                <Check className="w-4 h-4 text-[#0F9D58] shrink-0" />
                <span className="font-medium">{customizeSuccess}</span>
              </div>
            )}

            {/* Stops List */}
            <div className="space-y-2.5">
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wide font-sans">
                Scheduled Stops ({activeItinerary.stops.length})
              </label>

              <div className="space-y-2">
                {activeItinerary.stops.map((stop) => {
                  const meta = getExperienceImageMeta({
                    id: stop.experienceId,
                    name: stop.experienceName,
                    category: stop.category
                  });
                  const canRemove = activeItinerary.stops.length > 4;
                  const isReplacingThis = replacingStopNumber === stop.stopNumber;

                  // Unselected experiences in catalog suitable for swap
                  const currentStopExpIds = activeItinerary.stops.map((s) => s.experienceId);
                  const availableForSwap = catalog.filter((c) => !currentStopExpIds.includes(c.id));

                  return (
                    <div
                      key={stop.stopNumber}
                      className="p-3 rounded-2xl border border-stone-200 bg-stone-50/60 space-y-2 font-sans"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-6 h-6 rounded-full bg-stone-200 text-stone-800 text-xs font-bold flex items-center justify-center shrink-0">
                            {stop.stopNumber}
                          </span>
                          <div className="w-10 h-10 rounded-lg overflow-hidden bg-stone-900 shrink-0">
                            <img src={meta.url} alt={stop.experienceName} className="w-full h-full object-cover" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-bold text-xs sm:text-sm text-stone-900 truncate">
                              {stop.experienceName}
                            </p>
                            <p className="text-[11px] text-stone-500 truncate">
                              {stop.area} • {stop.arrivalTime}–{stop.departureTime} • PKR {stop.netCostPKR.toLocaleString()}
                            </p>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            disabled={customizing}
                            onClick={() => setReplacingStopNumber(isReplacingThis ? null : stop.stopNumber)}
                            className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer flex items-center gap-1 ${
                              isReplacingThis
                                ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                                : 'bg-white text-stone-700 border-stone-200 hover:border-stone-300 hover:bg-stone-50'
                            }`}
                            title="Swap with another destination"
                          >
                            <RotateCw className="w-3 h-3" />
                            <span className="hidden sm:inline">Swap</span>
                          </button>

                          <button
                            type="button"
                            disabled={customizing || !canRemove}
                            onClick={() => handleRemoveStop(stop.stopNumber)}
                            className={`p-1.5 rounded-lg border text-xs font-semibold transition-all ${
                              canRemove
                                ? 'bg-white text-rose-600 border-stone-200 hover:border-rose-300 hover:bg-rose-50 cursor-pointer'
                                : 'bg-stone-100 text-stone-300 border-stone-200 cursor-not-allowed'
                            }`}
                            title={canRemove ? 'Remove this stop' : 'At least 4 stops required'}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Inline Swap Destination Selector */}
                      {isReplacingThis && (
                        <div className="pt-2 border-t border-stone-200/80 space-y-1.5 animate-fadeIn">
                          <label className="block text-[11px] font-bold text-stone-600">
                            Swap "{stop.experienceName}" with:
                          </label>
                          <select
                            onChange={(e) => {
                              if (e.target.value) {
                                handleReplaceStop(stop.stopNumber, e.target.value);
                              }
                            }}
                            defaultValue=""
                            disabled={customizing}
                            className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-stone-900 text-xs font-medium outline-none focus:border-[#1A73E8] focus:ring-2 focus:ring-[#1A73E8]/20"
                          >
                            <option value="" disabled>
                              Select an alternative Peshawar landmark...
                            </option>
                            {availableForSwap.map((exp) => (
                              <option key={exp.id} value={exp.id}>
                                {exp.name} ({exp.location.area} • {exp.category})
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Add Destination Section */}
            <div className="pt-2 border-t border-stone-100 space-y-2">
              {!isAddOpen ? (
                <button
                  type="button"
                  disabled={customizing}
                  onClick={() => setIsAddOpen(true)}
                  className="w-full py-2.5 px-4 rounded-xl border border-dashed border-stone-300 hover:border-[#1A73E8] hover:text-[#1A73E8] text-stone-600 text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 bg-stone-50/50"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add another destination</span>
                </button>
              ) : (
                <div className="p-3 rounded-2xl border border-blue-200 bg-blue-50/50 space-y-2 animate-fadeIn font-sans">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-bold text-stone-800">
                      Choose destination to add:
                    </label>
                    <button
                      type="button"
                      onClick={() => setIsAddOpen(false)}
                      className="text-stone-400 hover:text-stone-600 p-0.5"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <select
                    onChange={(e) => {
                      if (e.target.value) {
                        handleAddStop(e.target.value);
                      }
                    }}
                    defaultValue=""
                    disabled={customizing}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-stone-900 text-xs font-medium outline-none focus:border-[#1A73E8] focus:ring-2 focus:ring-[#1A73E8]/20"
                  >
                    <option value="" disabled>
                      Select an experience to add...
                    </option>
                    {catalog
                      .filter((c) => !activeItinerary.stops.some((s) => s.experienceId === c.id))
                      .map((exp) => (
                        <option key={exp.id} value={exp.id}>
                          {exp.name} ({exp.location.area} • {exp.category})
                        </option>
                      ))}
                  </select>
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-between pt-3 border-t border-stone-100 font-sans">
              <button
                type="button"
                onClick={() => {
                  setIsCustomizeOpen(false);
                  onBackToPlan();
                }}
                className="text-xs font-bold text-[#1A73E8] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <SlidersHorizontal className="w-3 h-3" />
                <span>Regenerate with updated preferences</span>
              </button>

              <button
                type="button"
                onClick={() => setIsCustomizeOpen(false)}
                className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs transition-colors cursor-pointer"
              >
                <span>Done</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MOBILE STICKY ACTION BAR
          Convenient bottom bar on mobile with cost, budget left & start journey CTA
          ========================================================================= */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-stone-200/90 p-3.5 shadow-lg z-30 flex items-center justify-between gap-3 font-sans">
        <div className="space-y-0.5">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-stone-100 text-stone-700 font-sans">
              Plan 0{selectedOptionIndex + 1}
            </span>
            <span className="text-xs font-bold text-stone-900 font-sans">
              PKR {activeItinerary.totalEstimatedCostPKR.toLocaleString()}
            </span>
          </div>
          {budgetCeiling > 0 && (
            <span className="text-[11px] text-[#0F9D58] font-medium block font-sans">
              PKR {budgetLeft.toLocaleString()} budget left
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelectItineraryForJourney(activeItinerary)}
          className="py-3 px-5 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white font-bold text-xs transition-all shadow-md flex items-center gap-2 cursor-pointer shrink-0 font-sans"
        >
          <span>Start journey</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
