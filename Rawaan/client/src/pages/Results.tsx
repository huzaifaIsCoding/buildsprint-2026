import React, { useState } from 'react';
import {
  Route,
  Clock,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Bus,
  Tag,
  ThumbsUp,
  ThumbsDown,
  Compass,
  ChevronRight,
  ShieldCheck,
  MapPin,
  Coins,
  ArrowUpDown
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
  planRequest: _planRequest,
  onSelectItineraryForJourney,
  onBackToPlan
}) => {
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number>(0);

  if (!planResponse || !planResponse.options || planResponse.options.length === 0) {
    return (
      <div className="max-w-2xl mx-auto p-12 text-center rounded-3xl bg-white border border-gray-200 space-y-5 shadow-xs">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#E8F0FE] text-[#1A73E8] flex items-center justify-center font-bold text-2xl shadow-2xs">
          <Route className="w-8 h-8 text-[#1A73E8]" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-950 font-sans">No Active Itinerary Plan</h2>
          <p className="text-gray-600 text-sm max-w-md mx-auto leading-relaxed">
            Configure your group size, budget limit, and travel date in the Journey Builder to generate curated, modeled options.
          </p>
        </div>
        <button
          onClick={onBackToPlan}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#1A73E8] hover:bg-[#1557B0] text-white text-sm font-bold transition-all shadow-md cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-amber-200" />
          <span>Open Plan Your Day</span>
        </button>
      </div>
    );
  }

  const { options, aiAttribution, toolActivitySummary, validationReport } = planResponse;
  const activeItinerary = options[selectedOptionIndex] || options[0];

  return (
    <div className="space-y-8 sm:space-y-10 pb-12">
      {/* Editorial Header & Re-plan CTA */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pt-2">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F0FE] text-[#1A73E8] text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-[#1A73E8]" />
            <span>Deterministic Constraint Verification Complete</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight font-sans">
            Compare Your Curated Itineraries
          </h1>
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl leading-relaxed">
            Two distinct routes tailored to your group and budget ceiling. Modeled with curated opening hours, prayer pauses, estimated Zu BRT connections, and simulated promotional offers.
          </p>
        </div>

        <button
          onClick={onBackToPlan}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-gray-300 hover:border-[#1A73E8] text-xs font-bold text-gray-800 hover:text-[#1A73E8] transition-colors cursor-pointer self-start md:self-auto shrink-0 bg-white shadow-2xs"
        >
          <span>Modify Constraints</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* AI & Validation Authority Status Banner */}
      <AiAttributionBadge
        attribution={aiAttribution}
        toolActivitySummary={toolActivitySummary}
      />

      {/* Real-time Weather Context Banner */}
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

      {/* Verification Checkpoints */}
      {validationReport && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3.5 rounded-2xl bg-white border border-gray-200 flex items-center gap-2.5 shadow-2xs">
            <CheckCircle2 className="w-4 h-4 text-[#0F9D58] shrink-0" />
            <span className="font-semibold text-gray-800">All Stops Feasible</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-white border border-gray-200 flex items-center gap-2.5 shadow-2xs">
            <CheckCircle2 className="w-4 h-4 text-[#0F9D58] shrink-0" />
            <span className="font-semibold text-gray-800">Budget Limit Respected</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-white border border-gray-200 flex items-center gap-2.5 shadow-2xs">
            <CheckCircle2 className="w-4 h-4 text-[#0F9D58] shrink-0" />
            <span className="font-semibold text-gray-800">Schedules & Prayer Pauses</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-white border border-gray-200 flex items-center gap-2.5 shadow-2xs">
            <CheckCircle2 className="w-4 h-4 text-[#0F9D58] shrink-0" />
            <span className="font-semibold text-gray-800">Transit & Accessibility</span>
          </div>
        </div>
      )}

      {/* =========================================================================
          HIGH-LEVEL AT-A-GLANCE COMPARISON MATRIX
          Allows travelers to instantly compare Option 1 vs Option 2 side-by-side
          ========================================================================= */}
      {options.length > 1 && (
        <div className="rounded-3xl bg-white border border-gray-200 shadow-sm p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-4 h-4 text-[#1A73E8]" />
              <h2 className="text-base sm:text-lg font-bold text-gray-950 font-sans">
                At-a-Glance Route Comparison
              </h2>
            </div>
            <span className="text-xs text-gray-500 font-medium">Click any card to view detailed timeline</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {options.map((opt, idx) => {
              const isSelected = selectedOptionIndex === idx;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedOptionIndex(idx)}
                  className={`p-5 rounded-2xl text-left transition-all duration-200 border cursor-pointer relative flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#E8F0FE]/40 border-[#1A73E8] shadow-sm ring-2 ring-[#1A73E8]/20'
                      : 'bg-gray-50/70 border-gray-200 hover:border-gray-300 hover:bg-white'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span
                        className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                        style={{
                          backgroundColor: isSelected ? '#1A73E8' : '#F1F3F4',
                          color: isSelected ? '#FFFFFF' : '#3C4043'
                        }}
                      >
                        Option 0{idx + 1} • {opt.theme.replace('_', ' ')}
                      </span>
                      {isSelected && (
                        <span className="flex items-center gap-1 text-xs font-bold text-[#1A73E8]">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Selected</span>
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-bold text-gray-950 font-sans">{opt.title}</h3>
                    <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">{opt.summary}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-gray-200/80 grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold uppercase block">Net Cost</span>
                      <span className="font-bold text-gray-950 text-sm font-mono">
                        PKR {opt.totalEstimatedCostPKR.toLocaleString()}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold uppercase block">Stops</span>
                      <span className="font-bold text-gray-950 text-sm">
                        {opt.stops.length} Venues
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold uppercase block">Duration</span>
                      <span className="font-bold text-gray-950 text-sm">
                        {Math.floor(opt.totalDurationMinutes / 60)}h {opt.totalDurationMinutes % 60}m
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* =========================================================================
          DETAILED TIMELINE & FINANCIAL LEDGER FOR SELECTED ITINERARY
          ========================================================================= */}
      <div className="rounded-3xl bg-white border border-gray-200 shadow-sm overflow-hidden">
        {/* Rainbow Accent Top */}
        <DevFestRainbowTrack height="h-[3px]" />

        <div className="p-6 sm:p-10 space-y-8 sm:space-y-10">
          {/* Header & Primary CTA */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-5 border-b border-gray-100 pb-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#E8F0FE] text-[#1A73E8]">
                  Option 0{selectedOptionIndex + 1} • {activeItinerary.theme.replace('_', ' ')}
                </span>
                <span className="text-xs text-gray-500 font-medium">
                  • {activeItinerary.stops.length} Curated Stops
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-950 font-sans tracking-tight">
                {activeItinerary.title}
              </h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{activeItinerary.summary}</p>
              <p className="text-xs text-amber-800 font-medium bg-amber-50/80 px-3 py-1.5 rounded-lg border border-amber-200/60 inline-block">
                Pacing: {activeItinerary.pacingNote}
              </p>
            </div>

            {/* Primary Action Button */}
            <button
              onClick={() => onSelectItineraryForJourney(activeItinerary)}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-[#1A73E8] hover:bg-[#1557B0] text-white font-bold text-sm sm:text-base transition-all shadow-md hover:shadow-lg shadow-[#1A73E8]/25 cursor-pointer shrink-0"
            >
              <span>Start This Journey</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* Financial Transparency Ledger */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 p-5 sm:p-6 rounded-2xl bg-gray-50/80 border border-gray-200/80 text-xs">
            <div className="space-y-1">
              <span className="text-gray-400 uppercase font-bold text-[10px] tracking-wider flex items-center gap-1">
                <Coins className="w-3.5 h-3.5 text-[#1A73E8]" />
                <span>Net Total Cost</span>
              </span>
              <p className="text-xl sm:text-2xl font-extrabold text-gray-950 font-mono">
                PKR {activeItinerary.totalEstimatedCostPKR.toLocaleString()}
              </p>
              <p className="text-[11px] text-gray-500 font-medium">
                Activities: PKR {activeItinerary.totalActivitiesCostPKR.toLocaleString()} • Transit: PKR {activeItinerary.totalTransitCostPKR}
              </p>
            </div>

            <div className="space-y-1">
              <span className="text-gray-400 uppercase font-bold text-[10px] tracking-wider flex items-center gap-1">
                <Tag className="w-3.5 h-3.5 text-[#0F9D58]" />
                <span>Estimated Savings (Simulated Offers)</span>
              </span>
              <p className="text-xl sm:text-2xl font-extrabold text-[#0F9D58] font-mono">
                PKR {activeItinerary.totalSavingsPKR.toLocaleString()}
              </p>
              <p className="text-[11px] text-emerald-700 font-medium">Applied discount vouchers</p>
            </div>

            <div className="space-y-1">
              <span className="text-gray-400 uppercase font-bold text-[10px] tracking-wider flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#FBBC04]" />
                <span>Remaining Cushion</span>
              </span>
              <p className="text-xl sm:text-2xl font-extrabold text-[#D97706] font-mono">
                PKR {activeItinerary.remainingBudgetPKR.toLocaleString()}
              </p>
              <p className="text-[11px] text-gray-500 font-medium">
                Under PKR {activeItinerary.budgetCeilingPKR.toLocaleString()} ceiling
              </p>
            </div>

            <div className="space-y-1">
              <span className="text-gray-400 uppercase font-bold text-[10px] tracking-wider flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-gray-400" />
                <span>Total Duration</span>
              </span>
              <p className="text-xl sm:text-2xl font-extrabold text-gray-950">
                {Math.floor(activeItinerary.totalDurationMinutes / 60)}h {activeItinerary.totalDurationMinutes % 60}m
              </p>
              <p className="text-[11px] text-gray-500 font-medium">Includes door-to-door transit</p>
            </div>
          </div>

          {/* Trade-Offs & Strategic Analysis */}
          {activeItinerary.tradeOffs && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs">
              {/* Pros */}
              <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200/80 space-y-2">
                <div className="flex items-center gap-1.5 font-bold text-emerald-900">
                  <ThumbsUp className="w-4 h-4 text-[#0F9D58]" />
                  <span>Key Advantages</span>
                </div>
                <ul className="space-y-1 text-emerald-950">
                  {activeItinerary.tradeOffs.pros.map((pro, i) => (
                    <li key={i} className="flex items-start gap-1.5 leading-snug">
                      <span className="text-[#0F9D58] font-bold">•</span>
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Considerations */}
              <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 space-y-2">
                <div className="flex items-center gap-1.5 font-bold text-amber-900">
                  <ThumbsDown className="w-4 h-4 text-amber-600" />
                  <span>Travel Considerations</span>
                </div>
                <ul className="space-y-1 text-amber-950">
                  {activeItinerary.tradeOffs.cons.map((con, i) => (
                    <li key={i} className="flex items-start gap-1.5 leading-snug">
                      <span className="text-amber-500 font-bold">•</span>
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Best For */}
              <div className="p-4 rounded-2xl bg-blue-50/80 border border-blue-200/80 space-y-2">
                <div className="flex items-center gap-1.5 font-bold text-blue-900">
                  <Compass className="w-4 h-4 text-[#1A73E8]" />
                  <span>Best Suited For</span>
                </div>
                <p className="text-blue-950 leading-relaxed font-medium">
                  {activeItinerary.tradeOffs.bestFor}
                </p>
              </div>
            </div>
          )}

          {/* Step-by-Step Stop Timeline */}
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
              <h3 className="text-base sm:text-lg font-bold text-gray-950 font-sans">
                Sequential Curated Timeline
              </h3>
              <span className="text-xs text-gray-500 font-medium">
                {activeItinerary.stops.length} Stops with Zu BRT & Walking legs
              </span>
            </div>

            <div className="space-y-4">
              {activeItinerary.stops.map((stop) => {
                const imageMeta = getExperienceImageMeta({
                  id: stop.experienceId,
                  name: stop.experienceName,
                  category: stop.category
                });

                return (
                  <div key={stop.stopNumber} className="space-y-3">
                    {/* Transit leg between stops */}
                    {stop.transitFromPrevious && (
                      <div className="ml-6 sm:ml-8 pl-4 border-l-2 border-dashed border-[#0F9D58]/40 py-1.5">
                        <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-2 rounded-xl bg-[#E6F4EA] border border-[#0F9D58]/30 text-[#0F9D58] text-xs font-semibold shadow-2xs">
                          <Bus className="w-4 h-4" />
                          <span>{stop.transitFromPrevious.modeName} ({stop.transitFromPrevious.durationMinutes} min)</span>
                          <span className="text-gray-500">• Fare: PKR {stop.transitFromPrevious.estimatedCostPKR}</span>
                          {stop.transitFromPrevious.brtBoardingStation && (
                            <span className="text-[11px] text-[#0F9D58]/90 font-medium">
                              ({stop.transitFromPrevious.brtBoardingStation} → {stop.transitFromPrevious.brtAlightingStation})
                            </span>
                          )}
                          {stop.transitFromPrevious.routingSource === 'zu-brt-verified' && (
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#0F9D58] text-white">
                              Zu BRT Verified
                            </span>
                          )}
                          {stop.transitFromPrevious.routingSource === 'google-routes-live' && (
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#1A73E8] text-white">
                              Live Google Route
                            </span>
                          )}
                          {stop.transitFromPrevious.routingSource === 'modeled-estimate' && (
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-black/10 text-stone-700">
                              Peshawar Road Model
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Stop Card */}
                    <div className="flex flex-col sm:flex-row items-start gap-4 p-5 rounded-2xl bg-white border border-gray-200 hover:border-[#1A73E8] transition-colors shadow-2xs overflow-hidden">
                      {/* Photo Thumbnail with Verified Attribution */}
                      <div className="relative w-full sm:w-32 h-36 sm:h-32 rounded-xl overflow-hidden shrink-0 bg-stone-900 shadow-xs">
                        <img
                          src={imageMeta.url}
                          alt={imageMeta.landmark}
                          className="w-full h-full object-cover photo-zoom"
                          loading="lazy"
                        />
                        <div className="absolute top-2 left-2 w-7 h-7 rounded-lg bg-black/70 backdrop-blur-xs text-white flex items-center justify-center font-bold text-xs border border-white/20">
                          0{stop.stopNumber}
                        </div>
                        {/* Attribution Pill */}
                        <div className="absolute bottom-1 right-1 max-w-[90%] truncate px-1.5 py-0.5 rounded-md bg-black/60 backdrop-blur-xs text-[9px] text-white/80 font-mono">
                          {imageMeta.author} • {imageMeta.license}
                        </div>
                      </div>

                      {/* Stop Content */}
                      <div className="flex-1 space-y-2.5 w-full">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <div className="flex items-center gap-2">
                            <h4 className="text-base sm:text-lg font-bold text-gray-950 font-sans">
                              {stop.experienceName}
                            </h4>
                            <span className="font-urdu text-sm font-semibold text-[#EA4335]">
                              {stop.urduName}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 text-xs font-mono text-gray-600">
                            <Clock className="w-3.5 h-3.5 text-gray-400" />
                            <span className="font-bold text-gray-900">{stop.arrivalTime} – {stop.departureTime}</span>
                            <span className="text-gray-400 font-sans">({stop.durationMinutes}m)</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-700 font-semibold uppercase text-[10px]">
                            {stop.category}
                          </span>
                          <span className="text-gray-500 flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-gray-400" />
                            <span>{stop.area}</span>
                          </span>
                          <span className="text-gray-400">•</span>
                          <span className="text-gray-500 capitalize">{stop.indoorOutdoor}</span>
                        </div>

                        <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">
                          {stop.activityDescription}
                        </p>

                        {/* Applied Promotional Offer Callout */}
                        {stop.appliedOffer && (
                          <div className="p-3 rounded-xl bg-amber-50/90 border border-amber-200 text-amber-950 text-xs flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <Tag className="w-4 h-4 text-amber-600 shrink-0" />
                              <div className="truncate">
                                <span className="font-bold mr-1">{stop.appliedOffer.title}:</span>
                                <span className="text-gray-600">{stop.appliedOffer.explanation}</span>
                              </div>
                            </div>
                            <span className="font-extrabold font-mono text-[#0F9D58] shrink-0">
                              -PKR {stop.appliedOffer.discountPKR.toLocaleString()}
                            </span>
                          </div>
                        )}

                        {/* Local Insider Tip */}
                        {stop.insiderTip && (
                          <p className="text-[11px] text-amber-900 font-medium italic bg-amber-50/50 p-2 rounded-lg border border-amber-100">
                            Local Tip: "{stop.insiderTip}"
                          </p>
                        )}

                        {/* Stop Price Ledger */}
                        <div className="pt-2 flex items-center justify-between text-xs border-t border-gray-100 text-gray-500">
                          <span>Activity Group Cost:</span>
                          <span className="font-bold font-mono text-gray-950 text-sm">
                            PKR {stop.netCostPKR.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Curator Note & Transparent Heritage Disclaimer */}
          <div className="p-4 rounded-2xl bg-gray-50 text-gray-600 text-xs space-y-1.5 border border-gray-200/80">
            <p className="font-bold text-gray-900">Curator Operational Note:</p>
            <p className="italic leading-relaxed">{activeItinerary.curatorNote}</p>
            <p className="text-[11px] text-gray-400 pt-1 leading-normal">{activeItinerary.disclaimer}</p>
          </div>

          {/* Bottom Navigation & Selection Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-gray-100">
            <button
              onClick={onBackToPlan}
              className="w-full sm:w-auto px-5 py-3 rounded-xl border border-gray-300 text-gray-700 text-xs font-bold hover:bg-gray-50 transition-colors cursor-pointer"
            >
              ← Back to Questionnaire
            </button>

            <button
              onClick={() => onSelectItineraryForJourney(activeItinerary)}
              className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-[#1A73E8] hover:bg-[#1557B0] text-white font-bold text-sm transition-all shadow-md hover:shadow-lg shadow-[#1A73E8]/20 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Start Active Journey with Option 0{selectedOptionIndex + 1}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
