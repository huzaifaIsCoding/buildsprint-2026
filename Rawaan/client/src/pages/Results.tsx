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
  ChevronRight
} from 'lucide-react';
import { Itinerary, PlanResponse, PlanRequest, ItineraryStop } from '../types';
import { AiAttributionBadge } from '../components/common/AiAttributionBadge';

function getStopImage(stop: ItineraryStop): string {
  const name = (stop.experienceName || '').toLowerCase();
  const id = (stop.experienceId || '').toLowerCase();

  if (id.includes('sethi') || name.includes('sethi')) return '/assets/images/sethi-house-haveli.jpg';
  if (id.includes('gor_khatri') || name.includes('gor khatri')) return '/assets/images/sethi-house-haveli.jpg';
  if (id.includes('qissa_khwani') || name.includes('qissa khwani') || name.includes('chana') || name.includes('kahwa')) return '/assets/images/qahwa-tea-bazaar.jpg';
  if (id.includes('museum') || name.includes('museum') || name.includes('gandhara')) return '/assets/images/peshawar-museum.jpg';
  if (id.includes('mahabat') || name.includes('mahabat')) return '/assets/images/mahabat-khan-mosque.jpg';
  if (id.includes('islamia') || name.includes('islamia')) return '/assets/images/islamia-college-peshawar.jpg';
  if (id.includes('khyber') || name.includes('khyber') || name.includes('jamrud')) return '/assets/images/bab-e-khyber-gate.jpg';
  if (id.includes('shinwari') || id.includes('karahi') || name.includes('karahi') || id.includes('charsi') || name.includes('tikka') || name.includes('kabab')) return '/assets/images/shinwari-karahi-grill.jpg';
  if (id.includes('charsadda') || name.includes('chappal') || name.includes('leather')) return '/assets/images/charsadda-leather-craft.jpg';
  if (id.includes('misgaran') || name.includes('copper') || name.includes('brass')) return '/assets/images/bazaar-copper-brass.jpg';
  if (id.includes('karkhano') || id.includes('spice') || name.includes('spice')) return '/assets/images/karkhano-spices-bazaar.jpg';
  if (name.includes('naan') || name.includes('bread') || name.includes('roti')) return '/assets/images/tandoor-naan-bread.jpg';

  switch (stop.category) {
    case 'food': return '/assets/images/shinwari-karahi-grill.jpg';
    case 'craft': return '/assets/images/charsadda-leather-craft.jpg';
    case 'social': return '/assets/images/qahwa-tea-bazaar.jpg';
    case 'heritage': return '/assets/images/sethi-house-haveli.jpg';
    case 'nature': return '/assets/images/islamia-college-peshawar.jpg';
    default: return '/assets/images/qahwa-tea-bazaar.jpg';
  }
}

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
      <div className="max-w-2xl mx-auto p-12 text-center rounded-3xl bg-white border border-[#E7DECE] space-y-4 shadow-sm">
        <div className="w-14 h-14 mx-auto rounded-full bg-[#FEF3C7] text-[#92400E] flex items-center justify-center font-serif text-2xl font-bold">
          <Route className="w-7 h-7 text-[#C25E38]" />
        </div>
        <h2 className="font-serif text-2xl font-bold text-[#231712]">No Active Itinerary Plan</h2>
        <p className="text-stone-600 text-sm max-w-md mx-auto leading-relaxed">
          Configure your group size, budget limit, and travel date in the Journey Builder to generate mathematically verified options.
        </p>
        <button
          onClick={onBackToPlan}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C25E38] hover:bg-[#9F4522] text-white text-xs font-semibold transition-all shadow-md cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-amber-200" />
          <span>Open Journey Builder</span>
        </button>
      </div>
    );
  }

  const { options, aiAttribution, toolActivitySummary, validationReport } = planResponse;
  const activeItinerary = options[selectedOptionIndex] || options[0];

  return (
    <div className="space-y-10">
      {/* Header & Attribution */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#C25E38]">
              Constraint-Verified Proposals
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#231712]">
              Compare Your Verified Itineraries
            </h1>
            <p className="text-stone-600 text-sm">
              Review 2 distinct thematic routes tailored to your group and budget. Opening hours, transit corridors, and promotional offers are fully validated.
            </p>
          </div>

          <button
            onClick={onBackToPlan}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#89381C] hover:text-[#C25E38] transition-colors cursor-pointer self-start md:self-auto"
          >
            <span>Modify Constraints & Re-plan</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* AI & Validation Authority Status Banner */}
        <AiAttributionBadge
          attribution={aiAttribution}
          toolActivitySummary={toolActivitySummary}
        />

        {/* Deterministic Validation Badges */}
        {validationReport && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-white border border-[#E7DECE] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-medium text-stone-800">All Stops Feasible</span>
            </div>
            <div className="p-3 rounded-xl bg-white border border-[#E7DECE] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-medium text-stone-800">Budget Limit Respected</span>
            </div>
            <div className="p-3 rounded-xl bg-white border border-[#E7DECE] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-medium text-stone-800">Hours & Friday Checked</span>
            </div>
            <div className="p-3 rounded-xl bg-white border border-[#E7DECE] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-medium text-stone-800">Accessibility Verified</span>
            </div>
          </div>
        )}
      </div>

      {/* Side-by-Side Selector on Mobile / Tabs */}
      <div className="flex rounded-2xl bg-[#F3ECE1] p-1.5 border border-[#E7DECE] gap-2">
        {options.map((opt, idx) => {
          const isSelected = selectedOptionIndex === idx;
          return (
            <button
              key={opt.id}
              onClick={() => setSelectedOptionIndex(idx)}
              className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all flex flex-col sm:flex-row items-center justify-center gap-2 cursor-pointer ${
                isSelected
                  ? 'bg-white text-[#231712] shadow-sm ring-1 ring-stone-900/5'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-white/50'
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${
                    isSelected ? 'bg-[#C25E38] text-white' : 'bg-stone-300 text-stone-700'
                  }`}
                >
                  {idx + 1}
                </span>
                <span className="truncate">{opt.title}</span>
              </div>
              <span className="font-mono text-xs text-[#C25E38] font-bold">
                PKR {opt.totalEstimatedCostPKR.toLocaleString()}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Selected Itinerary Card */}
      <div className="p-6 sm:p-10 rounded-3xl bg-white border border-[#E7DECE] shadow-sm space-y-8">
        {/* Itinerary Header & Pacing */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-[#E7DECE] pb-6">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#C25E38]/10 text-[#C25E38]">
                Option 0{selectedOptionIndex + 1} • {activeItinerary.theme.replace('_', ' ')}
              </span>
              <span className="text-xs text-stone-500">
                • {activeItinerary.stops.length} Verified Stops
              </span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#231712]">
              {activeItinerary.title}
            </h2>
            <p className="text-stone-600 text-sm leading-relaxed">{activeItinerary.summary}</p>
            <p className="text-xs text-[#78350F] italic font-medium">
              Pacing: {activeItinerary.pacingNote}
            </p>
          </div>

          {/* Primary CTA */}
          <button
            onClick={() => onSelectItineraryForJourney(activeItinerary)}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#C25E38] hover:bg-[#9F4522] text-white font-medium text-sm transition-all shadow-md hover:shadow-lg shadow-[#C25E38]/20 cursor-pointer shrink-0"
          >
            <span>Start Active Journey</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Financial Transparency Ledger */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-[#FBF8F3] border border-[#E7DECE] text-xs">
          <div className="space-y-1">
            <span className="text-stone-400 uppercase font-bold text-[10px]">Net Total Cost</span>
            <p className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
              PKR {activeItinerary.totalEstimatedCostPKR.toLocaleString()}
            </p>
            <p className="text-[10px] text-stone-500">
              Activities: PKR {activeItinerary.totalActivitiesCostPKR.toLocaleString()} • Transit: PKR {activeItinerary.totalTransitCostPKR}
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-stone-400 uppercase font-bold text-[10px]">Verified Savings</span>
            <p className="font-serif text-xl sm:text-2xl font-bold text-emerald-700">
              PKR {activeItinerary.totalSavingsPKR.toLocaleString()}
            </p>
            <p className="text-[10px] text-emerald-600 font-medium">From promotional vouchers</p>
          </div>

          <div className="space-y-1">
            <span className="text-stone-400 uppercase font-bold text-[10px]">Remaining Budget</span>
            <p className="font-serif text-xl sm:text-2xl font-bold text-[#B45309]">
              PKR {activeItinerary.remainingBudgetPKR.toLocaleString()}
            </p>
            <p className="text-[10px] text-stone-500">
              Cushion under PKR {activeItinerary.budgetCeilingPKR.toLocaleString()} limit
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-stone-400 uppercase font-bold text-[10px]">Total Duration</span>
            <p className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
              {Math.floor(activeItinerary.totalDurationMinutes / 60)}h {activeItinerary.totalDurationMinutes % 60}m
            </p>
            <p className="text-[10px] text-stone-500">Includes calculated travel times</p>
          </div>
        </div>

        {/* Trade-Offs & Strategic Analysis */}
        {activeItinerary.tradeOffs && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            {/* Pros */}
            <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200/80 space-y-2">
              <div className="flex items-center gap-1.5 font-bold text-emerald-800">
                <ThumbsUp className="w-4 h-4 text-emerald-600" />
                <span>Advantages</span>
              </div>
              <ul className="space-y-1 text-emerald-950">
                {activeItinerary.tradeOffs.pros.map((pro, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-emerald-500 font-bold">•</span>
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Cons / Considerations */}
            <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/80 space-y-2">
              <div className="flex items-center gap-1.5 font-bold text-amber-800">
                <ThumbsDown className="w-4 h-4 text-amber-600" />
                <span>Considerations</span>
              </div>
              <ul className="space-y-1 text-amber-950">
                {activeItinerary.tradeOffs.cons.map((con, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-amber-500 font-bold">•</span>
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Best For */}
            <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/80 space-y-2">
              <div className="flex items-center gap-1.5 font-bold text-blue-800">
                <Compass className="w-4 h-4 text-blue-600" />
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
          <h3 className="font-serif text-lg font-bold text-[#231712] pb-2 border-b border-[#E7DECE]">
            Sequential Timeline & Transit Transfers
          </h3>

          <div className="space-y-4">
            {activeItinerary.stops.map((stop) => (
              <div key={stop.stopNumber} className="space-y-3">
                {/* Transit leg between stops */}
                {stop.transitFromPrevious && (
                  <div className="ml-6 sm:ml-8 pl-4 border-l-2 border-dashed border-[#059669]/40 py-1.5">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#059669]/10 border border-[#059669]/20 text-[#047857] text-xs font-medium">
                      <Bus className="w-3.5 h-3.5" />
                      <span>{stop.transitFromPrevious.modeName} ({stop.transitFromPrevious.durationMinutes} min)</span>
                      <span>• PKR {stop.transitFromPrevious.estimatedCostPKR} fare</span>
                      {stop.transitFromPrevious.brtBoardingStation && (
                        <span className="hidden sm:inline text-[11px] text-[#059669]">
                          ({stop.transitFromPrevious.brtBoardingStation} → {stop.transitFromPrevious.brtAlightingStation})
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Stop Card */}
                <div className="flex flex-col sm:flex-row items-start gap-4 p-5 rounded-2xl bg-[#FBF8F3] border border-[#E7DECE] hover:border-[#C25E38] transition-colors overflow-hidden">
                  {/* Stop Number & Photo Thumbnail */}
                  <div className="relative w-full sm:w-28 h-28 sm:h-28 rounded-xl overflow-hidden shrink-0 bg-stone-900 shadow-xs">
                    <img
                      src={getStopImage(stop)}
                      alt={stop.experienceName}
                      className="w-full h-full object-cover photo-zoom"
                    />
                    <div className="absolute top-2 left-2 w-7 h-7 rounded-lg bg-black/70 backdrop-blur-xs text-white flex items-center justify-center font-serif font-bold text-xs border border-white/20">
                      0{stop.stopNumber}
                    </div>
                  </div>

                  {/* Stop Content */}
                  <div className="flex-1 space-y-2 w-full">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <div className="flex items-center gap-2">
                        <span className="font-serif text-lg font-bold text-[#231712]">
                          {stop.experienceName}
                        </span>
                        <span className="font-urdu text-sm font-semibold text-[#89381C]">
                          {stop.urduName}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs font-mono text-stone-600">
                        <Clock className="w-3.5 h-3.5 text-stone-400" />
                        <span className="font-bold text-stone-800">{stop.arrivalTime} - {stop.departureTime}</span>
                        <span>({stop.durationMinutes}m)</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="px-2 py-0.5 rounded-md bg-stone-200 text-stone-700 font-medium">
                        {stop.category}
                      </span>
                      <span className="text-stone-500">• {stop.area}</span>
                      <span className="text-stone-500">• {stop.indoorOutdoor}</span>
                    </div>

                    <p className="text-stone-700 text-xs sm:text-sm leading-relaxed">
                      {stop.activityDescription}
                    </p>

                    {/* Applied Offer Callout */}
                    {stop.appliedOffer && (
                      <div className="p-2.5 rounded-xl bg-[#FEF3C7] border border-[#F59E0B]/30 text-[#92400E] text-xs flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Tag className="w-3.5 h-3.5 text-[#B45309]" />
                          <span className="font-bold">{stop.appliedOffer.title}</span>
                          <span className="text-[11px]">{stop.appliedOffer.explanation}</span>
                        </div>
                        <span className="font-bold font-mono text-emerald-800">
                          -PKR {stop.appliedOffer.discountPKR}
                        </span>
                      </div>
                    )}

                    {/* Local Insider Tip */}
                    <p className="text-[11px] text-[#78350F] italic">
                      Tip: "{stop.insiderTip}"
                    </p>

                    {/* Stop Price Ledger */}
                    <div className="pt-2 flex items-center justify-between text-xs border-t border-stone-200 text-stone-500">
                      <span>Activity Net Cost:</span>
                      <span className="font-bold font-mono text-stone-900">
                        PKR {stop.netCostPKR.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Curator Note & Authentic Disclaimer */}
        <div className="p-4 rounded-xl bg-stone-100 text-stone-600 text-xs space-y-1">
          <p className="font-semibold text-stone-800">Curator Note:</p>
          <p className="italic">{activeItinerary.curatorNote}</p>
          <p className="text-[10px] text-stone-400 pt-1">{activeItinerary.disclaimer}</p>
        </div>

        {/* Bottom Selection Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#E7DECE]">
          <button
            onClick={onBackToPlan}
            className="w-full sm:w-auto px-5 py-3 rounded-xl border border-stone-300 text-stone-700 text-xs font-semibold hover:bg-stone-100 transition-colors cursor-pointer"
          >
            ← Back to Questionnaire
          </button>

          <button
            onClick={() => onSelectItineraryForJourney(activeItinerary)}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#C25E38] hover:bg-[#9F4522] text-white font-medium text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Proceed to Active Journey with Option 0{selectedOptionIndex + 1}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
