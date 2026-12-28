import React, { useState } from 'react';
import {
  AlertTriangle,
  CloudRain,
  ShieldAlert,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
  Bus,
  Sparkles,
  X,
  Check,
  Zap,
  Tag,
  Car
} from 'lucide-react';
import {
  Itinerary,
  GroupProfile,
  ReplanRequest,
  ReplanResponse,
  DisruptionType,
  ItineraryStop
} from '../types';
import { AiAttributionBadge } from '../components/common/AiAttributionBadge';
import { DevFestRainbowTrack } from '../components/common/CulturalGraphics';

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

interface JourneyProps {
  currentItinerary?: Itinerary | null;
  groupProfile?: GroupProfile | null;
  onPlanNewJourney: () => void;
}

// Fallback authentic itinerary for direct demonstration
const DEFAULT_ITINERARY: Itinerary = {
  id: 'itin_demo_heritage_gastronomy',
  title: 'Old City Living Heritage & Dastarkhwan Trail',
  theme: 'cultural_heritage',
  summary: 'A curated journey through Sethi merchant havelis, Qissa Khwani tea culture, and authentic Namak Mandi feast.',
  pacingNote: 'Balanced cultural stroll with shaded midday rests and authentic Zu BRT transfers.',
  stops: [
    {
      stopNumber: 1,
      experienceId: 'exp_sethi_house',
      experienceName: 'Sethi House Complex',
      urduName: 'سیٹھی ہاؤس کمپلیکس',
      category: 'heritage',
      area: 'Old City (Andar Shehr)',
      arrivalTime: '09:30',
      departureTime: '10:45',
      durationMinutes: 75,
      baseCostPKR: 400,
      entryFeesPKR: 400,
      netCostPKR: 320,
      indoorOutdoor: 'indoor',
      accessibilityNotes: 'Historical basement has steep stone stairs.',
      activityDescription: 'Guided exploration of 1884 merchant haveli deodar timber woodwork and stained glass.',
      insiderTip: 'Visit the subterranean cellar (tahkhana) for pre-electric air-cooling architecture.',
      appliedOffer: {
        offerId: 'off_sethi_family',
        title: 'Heritage Family Pass',
        originalCostPKR: 400,
        discountPKR: 80,
        finalCostPKR: 320,
        explanation: '20% family discount applied'
      },
      status: 'completed'
    },
    {
      stopNumber: 2,
      experienceId: 'exp_qissa_khwani',
      experienceName: 'Qissa Khwani Bazaar & Chai Khana',
      urduName: 'قصہ خوانی بازار اور چائے خانہ',
      category: 'social',
      area: 'Old City (Andar Shehr)',
      arrivalTime: '11:05',
      departureTime: '12:15',
      durationMinutes: 70,
      baseCostPKR: 600,
      entryFeesPKR: 0,
      netCostPKR: 600,
      indoorOutdoor: 'outdoor',
      accessibilityNotes: 'Paved market street with light pedestrian crowding.',
      activityDescription: 'Sip cardamom green tea (Qahwa) in the historic Street of Storytellers.',
      insiderTip: 'Order fresh bakarkhani pastries from the adjacent century-old bakery.',
      transitFromPrevious: {
        mode: 'walking',
        modeName: 'Historic Alley Walk',
        durationMinutes: 20,
        estimatedCostPKR: 0,
        distanceKm: 0.8,
        notes: 'Walk through Bazaar Kalan'
      },
      status: 'in_progress'
    },
    {
      stopNumber: 3,
      experienceId: 'exp_peshawar_museum',
      experienceName: 'Peshawar Museum (Gandhara Art)',
      urduName: 'پشاور عجائب گھر (گندھارا آرٹ)',
      category: 'heritage',
      area: 'Saddar Cantonment',
      arrivalTime: '12:45',
      departureTime: '14:30',
      durationMinutes: 105,
      baseCostPKR: 300,
      entryFeesPKR: 300,
      netCostPKR: 300,
      indoorOutdoor: 'indoor',
      accessibilityNotes: 'Ramped entrance with wheelchair-accessible ground gallery.',
      activityDescription: 'Examine the world’s most comprehensive collection of Gandharan Buddhist sculptures.',
      insiderTip: 'Notice the synthesis of Greek, Roman, and Buddhist iconography on the Buddha statues.',
      transitFromPrevious: {
        mode: 'brt',
        modeName: 'Zu Peshawar BRT',
        durationMinutes: 30,
        estimatedCostPKR: 124,
        distanceKm: 3.5,
        notes: 'Malik Saad Shaheed Station to Saddar Bazaar Station',
        brtBoardingStation: 'Malik Saad Shaheed Station',
        brtAlightingStation: 'Saddar Bazaar Station'
      },
      status: 'upcoming'
    },
    {
      stopNumber: 4,
      experienceId: 'exp_charsi_tikka',
      experienceName: 'Charsi Tikka & Namak Mandi Karahi',
      urduName: 'چارسی تکہ اور نمک منڈی کڑاہی',
      category: 'food',
      area: 'Old City (Andar Shehr)',
      arrivalTime: '15:10',
      departureTime: '17:00',
      durationMinutes: 110,
      baseCostPKR: 4200,
      entryFeesPKR: 0,
      netCostPKR: 3780,
      indoorOutdoor: 'mixed',
      accessibilityNotes: 'Ground floor family dastarkhwan seating available.',
      activityDescription: 'Feast on fresh lamb cooked solely in its own rendered fat and salt in heavy iron woks.',
      insiderTip: 'Specify half lamb karahi and half grilled ribs for the ideal balance.',
      appliedOffer: {
        offerId: 'off_charsi_lunch',
        title: 'Midday Dastarkhwan Special',
        originalCostPKR: 4200,
        discountPKR: 420,
        finalCostPKR: 3780,
        explanation: '10% lunch discount applied'
      },
      transitFromPrevious: {
        mode: 'brt',
        modeName: 'Zu Peshawar BRT',
        durationMinutes: 40,
        estimatedCostPKR: 124,
        distanceKm: 4.2,
        notes: 'Saddar Bazaar Station to Malik Saad Shaheed Station'
      },
      status: 'upcoming'
    }
  ],
  totalActivitiesCostPKR: 5000,
  totalTransitCostPKR: 248,
  totalEstimatedCostPKR: 5248,
  totalSavingsPKR: 500,
  budgetCeilingPKR: 8500,
  remainingBudgetPKR: 3252,
  totalDurationMinutes: 450,
  accessibilityVerified: true,
  accessibilitySummary: 'Verified for family with children and seniors',
  tradeOffs: {
    pros: ['Deep cultural immersion', 'Authentic culinary peak at Namak Mandi'],
    cons: ['Moderate walking across bazaar alleys'],
    bestFor: 'Heritage and food lovers'
  },
  curatorNote: 'Authentic Peshawar loop connecting Old City and Cantonment via Zu BRT corridor.',
  disclaimer: 'Simulated operational parameters for Rawaan evaluation.'
};

const DEFAULT_PROFILE: GroupProfile = {
  adults: 2,
  children: 1,
  seniors: 1,
  mobilityConstraint: false,
  interests: ['heritage', 'food', 'social'],
  budgetLimitPKR: 8500,
  startTime: '09:30',
  endTime: '18:00',
  dayOfWeek: 'Monday',
  plannedVisitDate: '2026-12-28'
};

export const Journey: React.FC<JourneyProps> = ({
  currentItinerary,
  groupProfile,
  onPlanNewJourney
}) => {
  // Active itinerary state
  const [itinerary, setItinerary] = useState<Itinerary>(currentItinerary || DEFAULT_ITINERARY);
  const profile = groupProfile || DEFAULT_PROFILE;

  // Active progress & spending
  const [currentStopIndex, setCurrentStopIndex] = useState<number>(1); // Currently at stop 2
  const [actualSpentSoFar, setActualSpentSoFar] = useState<number>(1200); // PKR 1,200 already spent

  // Disruption Simulation Controls
  const [disruptionType, setDisruptionType] = useState<DisruptionType>('rain');
  const [disruptionNote, setDisruptionNote] = useState<string>(
    'Sudden heavy monsoon downpour flooding outdoor bazaar stalls.'
  );

  // Replanning execution states
  const [replanning, setReplanning] = useState<boolean>(false);
  const [replanError, setReplanError] = useState<string | null>(null);
  const [proposal, setProposal] = useState<ReplanResponse | null>(null);

  // Quick Disruption Scenario Presets
  const selectDisruptionPreset = (type: DisruptionType) => {
    setDisruptionType(type);
    switch (type) {
      case 'rain':
        setDisruptionNote('Sudden monsoon downpour flooding outdoor bazaar stalls and open-air seating.');
        break;
      case 'venue_closure':
        setDisruptionNote('Peshawar Museum closed unexpectedly for emergency conservation work.');
        break;
      case 'traffic_congestion':
        setDisruptionNote('Heavy gridlock along GT Road delaying cross-cluster transit by 45 minutes.');
        break;
      case 'expired_offer':
        setDisruptionNote('Promotional voucher expired or rejected at venue counter.');
        break;
      case 'combined_rain_and_closure':
        setDisruptionNote('Combined emergency: Sudden torrential rain AND indoor venue closed for private event.');
        break;
    }
  };

  // Trigger Adaptive Replanning via POST /api/replan
  const handleTriggerReplan = async () => {
    setReplanning(true);
    setReplanError(null);
    setProposal(null);

    const affectedStop = itinerary.stops[currentStopIndex] || itinerary.stops[0];

    const replanRequest: ReplanRequest = {
      originalItinerary: itinerary,
      groupProfile: profile,
      disruption: {
        type: disruptionType,
        description: disruptionNote,
        affectedStopNumber: affectedStop.stopNumber,
        affectedExperienceId: affectedStop.experienceId,
        currentStopNumber: currentStopIndex + 1,
        actualSpentSoFarPKR: actualSpentSoFar,
        currentTime: affectedStop.arrivalTime || '13:00'
      }
    };

    try {
      const res = await fetch('/api/replan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(replanRequest)
      });

      const data = await res.json();

      if (!res.ok) {
        setReplanError(
          data.message || data.error || 'Replanning engine could not satisfy constraints under this disruption.'
        );
        setReplanning(false);
        return;
      }

      setProposal(data as ReplanResponse);
      setReplanning(false);
    } catch (err: any) {
      console.error('Replanning call failed:', err);
      setReplanError('Network error connecting to /api/replan. Check server connection on port 3001.');
      setReplanning(false);
    }
  };

  // Apply Revised Itinerary on User Approval
  const handleAcceptProposal = () => {
    if (proposal && proposal.revisedItinerary) {
      setItinerary(proposal.revisedItinerary);
      setProposal(null);
    }
  };

  // Spending calculations
  const remainingBudget = profile.budgetLimitPKR - actualSpentSoFar;
  const spendVariance = actualSpentSoFar - (itinerary.stops[0]?.netCostPKR || 0);

  return (
    <div className="space-y-10">
      {/* Active Journey Top Banner */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0F9D58] animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#1A73E8]">
                Live Active Journey Tracker
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              {itinerary.title}
            </h1>
            <p className="text-gray-600 text-sm max-w-2xl leading-relaxed">
              Track your live progress across Peshawar. When weather changes or venues close, trigger adaptive replanning without exceeding your allocated budget ceiling.
            </p>
          </div>

          <button
            onClick={onPlanNewJourney}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-300 text-xs font-bold text-gray-700 hover:bg-gray-50 hover:text-[#1A73E8] transition-all cursor-pointer self-start md:self-auto shadow-xs"
          >
            <span>Plan Another Journey</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Live Financial & Progress Status Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-white border border-gray-200/80 shadow-xs text-xs">
          <div className="space-y-1">
            <span className="text-gray-400 uppercase font-bold text-[10px] tracking-wider">Budget Ceiling</span>
            <p className="text-xl sm:text-2xl font-black text-gray-900">
              PKR {profile.budgetLimitPKR.toLocaleString()}
            </p>
            <p className="text-[10px] text-gray-500 font-medium">Immutable spending ceiling</p>
          </div>

          <div className="space-y-1">
            <span className="text-gray-400 uppercase font-bold text-[10px] tracking-wider">Actual Spent So Far</span>
            <p className="text-xl sm:text-2xl font-black text-[#EA4335]">
              PKR {actualSpentSoFar.toLocaleString()}
            </p>
            <p className="text-[10px] text-gray-500 font-medium">
              {spendVariance > 0 ? `+PKR ${spendVariance} above projection` : 'Within projected allocation'}
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-gray-400 uppercase font-bold text-[10px] tracking-wider">Remaining Cushion</span>
            <p className={`text-xl sm:text-2xl font-black ${remainingBudget >= 0 ? 'text-[#0F9D58]' : 'text-[#EA4335]'}`}>
              PKR {remainingBudget.toLocaleString()}
            </p>
            <p className="text-[10px] text-gray-500 font-medium">Available for remaining stops</p>
          </div>

          <div className="space-y-1">
            <span className="text-gray-400 uppercase font-bold text-[10px] tracking-wider">Journey Progress</span>
            <p className="text-xl sm:text-2xl font-black text-gray-900">
              Stop {currentStopIndex + 1} of {itinerary.stops.length}
            </p>
            <p className="text-[10px] text-[#0F9D58] font-bold truncate">
              {itinerary.stops[currentStopIndex]?.experienceName || 'Active'}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Stop Progress Timeline */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-gray-200/80 shadow-xs space-y-6 relative overflow-hidden">
        <DevFestRainbowTrack className="absolute top-0 left-0 right-0" height="h-1" />

        <div className="flex items-center justify-between border-b border-gray-100 pb-4 pt-1">
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">
            Active Timeline & Progress Controls
          </h2>
          <span className="text-xs text-gray-500 font-mono">
            Click any stop to adjust active progress
          </span>
        </div>

        <div className="space-y-4">
          {itinerary.stops.map((stop, index) => {
            const isCompleted = index < currentStopIndex;
            const isCurrent = index === currentStopIndex;

            return (
              <div key={stop.stopNumber} className="space-y-3">
                {/* Transit leg */}
                {stop.transitFromPrevious && (
                  <div className="ml-5 sm:ml-7 pl-4 border-l-2 border-dashed border-[#0F9D58]/40 py-1">
                    <div className="inline-flex items-center gap-1.5 text-xs text-[#0F9D58] font-medium">
                      <Bus className="w-3.5 h-3.5" />
                      <span>{stop.transitFromPrevious.modeName} • {stop.transitFromPrevious.durationMinutes} min transit</span>
                    </div>
                  </div>
                )}

                {/* Stop Bar */}
                <div
                  onClick={() => setCurrentStopIndex(index)}
                  className={`p-4 sm:p-5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer ${
                    isCurrent
                      ? 'bg-[#1A73E8]/5 border-[#1A73E8] shadow-sm ring-1 ring-[#1A73E8]/30'
                      : isCompleted
                      ? 'bg-gray-50/80 border-gray-200 opacity-80'
                      : 'bg-white border-gray-200 hover:border-gray-300 hover:shadow-xs'
                  }`}
                >
                  <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                    {/* Status Circle & Photo Thumbnail */}
                    <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden shrink-0 bg-gray-900 shadow-xs">
                      <img
                        src={getStopImage(stop)}
                        alt={stop.experienceName}
                        className="w-full h-full object-cover"
                      />
                      <div
                        className={`absolute top-1 left-1 w-6 h-6 rounded-md flex items-center justify-center font-bold text-[10px] ${
                          isCurrent
                            ? 'bg-[#1A73E8] text-white shadow-xs'
                            : isCompleted
                            ? 'bg-[#0F9D58] text-white'
                            : 'bg-black/60 text-white backdrop-blur-xs'
                        }`}
                      >
                        {isCompleted ? <Check className="w-3.5 h-3.5" /> : `0${stop.stopNumber}`}
                      </div>
                    </div>

                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-base text-gray-900">
                          {stop.experienceName}
                        </span>
                        <span className="font-urdu text-xs text-[#1A73E8] font-semibold">
                          {stop.urduName}
                        </span>
                        {isCurrent && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#1A73E8] text-white animate-pulse">
                            Active Now
                          </span>
                        )}
                        {isCompleted && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#0F9D58]/10 text-[#0F9D58]">
                            Completed
                          </span>
                        )}
                      </div>
                      <p className="text-gray-500 text-xs">
                        {stop.arrivalTime} - {stop.departureTime} • {stop.area} • Setting: {stop.indoorOutdoor}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 text-xs pt-2 sm:pt-0 border-t sm:border-0 border-gray-100">
                    <div className="text-right">
                      <span className="font-mono font-bold text-gray-900 block">
                        PKR {stop.netCostPKR.toLocaleString()}
                      </span>
                      {stop.appliedOffer && (
                        <span className="text-[10px] text-[#0F9D58] font-medium">
                          Includes offer discount
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isCompleted) {
                          setCurrentStopIndex(index);
                        } else {
                          setCurrentStopIndex(Math.min(itinerary.stops.length - 1, index + 1));
                          setActualSpentSoFar(actualSpentSoFar + stop.netCostPKR);
                        }
                      }}
                      className="px-3 py-1.5 rounded-lg border border-gray-300 hover:bg-gray-100 text-gray-700 text-xs font-semibold cursor-pointer transition-colors"
                    >
                      {isCompleted ? 'Revisit' : 'Mark Done'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Disruption Simulation & Testing Lab */}
      <div className="p-6 sm:p-10 rounded-3xl bg-[#0F172A] text-white border border-gray-800 shadow-xl space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-[#1A73E8]/10 via-[#EA4335]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-2 border-b border-gray-800 pb-5 relative z-10">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-[#FBBC04]" />
            <h2 className="text-2xl font-extrabold text-white tracking-tight">
              Adaptive Disruption & Replanning Lab
            </h2>
          </div>
          <p className="text-gray-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
            Simulate real travel disruptions. Rawaan preserves your completed stops, locks in your actual spending, and computes compliant alternatives via the deterministic replanning engine.
          </p>
        </div>

        {/* Preset Disruption Scenario Chips */}
        <div className="space-y-3 relative z-10">
          <span className="text-xs uppercase font-bold tracking-wider text-[#FBBC04]">
            Select Disruption Scenario
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {[
              { type: 'rain' as const, label: 'Heavy Monsoon Rain', icon: CloudRain, desc: 'Invalidates outdoor spots' },
              { type: 'venue_closure' as const, label: 'Emergency Venue Closure', icon: ShieldAlert, desc: 'Target venue closed' },
              { type: 'traffic_congestion' as const, label: 'Severe Traffic Jam', icon: Car, desc: 'GT / Jamrud Road delay' },
              { type: 'expired_offer' as const, label: 'Voucher Expired / Rejected', icon: Tag, desc: 'Pricing disparity check' },
              { type: 'combined_rain_and_closure' as const, label: 'Combined Rain + Closure', icon: AlertTriangle, desc: 'High difficulty composite' },
            ].map((sc) => {
              const Icon = sc.icon;
              const isSelected = disruptionType === sc.type;
              return (
                <button
                  key={sc.type}
                  type="button"
                  onClick={() => selectDisruptionPreset(sc.type)}
                  className={`p-3.5 rounded-2xl text-left border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#1A73E8] text-white border-[#1A73E8] shadow-lg ring-2 ring-[#1A73E8]/40'
                      : 'bg-[#1E293B] text-gray-300 border-gray-800 hover:bg-[#334155]'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-[#FBBC04]'}`} />
                    <span className="font-bold text-sm text-white">{sc.label}</span>
                  </div>
                  <p className="text-[11px] text-gray-400">{sc.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Disruption Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs relative z-10">
          <div className="space-y-1">
            <span className="text-gray-300 font-semibold">Simulated Spend So Far (PKR)</span>
            <input
              type="number"
              value={actualSpentSoFar}
              onChange={(e) => setActualSpentSoFar(Number(e.target.value))}
              className="w-full bg-[#1E293B] border border-gray-700 rounded-xl px-3 py-2.5 text-white font-mono outline-none focus:border-[#1A73E8]"
            />
            <span className="text-[10px] text-gray-400">
              Money already paid is immutable in revised total calculation
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-gray-300 font-semibold">Disruption Detail</span>
            <input
              type="text"
              value={disruptionNote}
              onChange={(e) => setDisruptionNote(e.target.value)}
              className="w-full bg-[#1E293B] border border-gray-700 rounded-xl px-3 py-2.5 text-white outline-none focus:border-[#1A73E8]"
            />
            <span className="text-[10px] text-gray-400">
              Context passed to Gemini / deterministic replanner
            </span>
          </div>
        </div>

        {/* Trigger Button */}
        <div className="relative z-10">
          <button
            type="button"
            disabled={replanning}
            onClick={handleTriggerReplan}
            className="w-full py-4 rounded-2xl bg-[#FBBC04] hover:bg-[#EAA800] text-gray-900 font-bold text-sm transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {replanning ? (
              <>
                <span className="w-4 h-4 border-2 border-gray-900/30 border-t-gray-900 rounded-full animate-spin" />
                <span>Orchestrating Adaptive Replanning Proposal...</span>
              </>
            ) : (
              <>
                <RefreshCw className="w-4 h-4 text-gray-900" />
                <span>Trigger Adaptive Replanning ({disruptionType.replace(/_/g, ' ')})</span>
              </>
            )}
          </button>
        </div>

        {/* Replan Error Alert */}
        {replanError && (
          <div className="p-4 rounded-2xl bg-red-950/80 border border-red-800 text-red-200 text-xs space-y-1 relative z-10">
            <div className="flex items-center gap-2 font-bold text-red-300">
              <AlertTriangle className="w-4 h-4 text-red-400" />
              <span>Replanning Engine Rejection</span>
            </div>
            <p>{replanError}</p>
          </div>
        )}
      </div>

      {/* Replanning Proposal & Traveler Approval Banner */}
      {proposal && proposal.revisedItinerary && (
        <div className="p-6 sm:p-10 rounded-3xl bg-white border border-gray-200 shadow-xl space-y-6 animate-fadeIn relative overflow-hidden">
          <DevFestRainbowTrack className="absolute top-0 left-0 right-0" height="h-1.5" />

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-gray-100 pb-5 pt-2">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A73E8]/10 text-[#1A73E8] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Revised Itinerary Proposal Available</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                Traveler Approval Required
              </h2>
              <p className="text-gray-600 text-sm">{proposal.userPrompt}</p>
            </div>

            <button
              onClick={() => setProposal(null)}
              className="p-2 rounded-full bg-gray-100 text-gray-500 hover:text-gray-900 hover:bg-gray-200 border border-gray-200 shadow-xs cursor-pointer self-start sm:self-auto transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* AI Attribution for Replanning */}
          <AiAttributionBadge
            attribution={proposal.aiAttribution}
            toolActivitySummary={proposal.toolActivitySummary}
          />

          {/* Disruption Impact Summary Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-200/80 space-y-1">
              <span className="text-gray-400 font-bold uppercase text-[10px]">Why Plan Changed</span>
              <p className="font-semibold text-gray-900">{proposal.disruptionSummary.whyChanged}</p>
            </div>

            <div className="p-4 rounded-xl bg-gray-50 border border-gray-200/80 space-y-1">
              <span className="text-gray-400 font-bold uppercase text-[10px]">Cost Impact</span>
              <p className="font-semibold text-gray-900">
                {proposal.disruptionSummary.costImpactPKR >= 0
                  ? `+PKR ${proposal.disruptionSummary.costImpactPKR.toLocaleString()}`
                  : `-PKR ${Math.abs(proposal.disruptionSummary.costImpactPKR).toLocaleString()}`}
              </p>
              <p className="text-[10px] text-gray-500">
                New Total: PKR {proposal.revisedItinerary.totalEstimatedCostPKR.toLocaleString()} (Ceiling: PKR {profile.budgetLimitPKR.toLocaleString()})
              </p>
            </div>

            <div className="p-4 rounded-xl bg-gray-50 border border-gray-200/80 space-y-1">
              <span className="text-gray-400 font-bold uppercase text-[10px]">Timeline Impact</span>
              <p className="font-semibold text-gray-900">
                {proposal.disruptionSummary.timeImpactMinutes} min adjustment
              </p>
              <p className="text-[10px] text-gray-500">Respects target conclusion</p>
            </div>
          </div>

          {/* Detailed Changes Bulletins */}
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-200/80 space-y-2 text-xs">
            <span className="font-bold text-gray-900">Summary of Substitutions:</span>
            <ul className="space-y-1 text-gray-700">
              {proposal.disruptionSummary.changesSummary.map((change, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0F9D58] shrink-0 mt-0.5" />
                  <span>{change}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Approval Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-gray-100">
            <button
              onClick={() => setProposal(null)}
              className="w-full sm:w-auto px-6 py-3 rounded-xl border border-gray-300 text-gray-700 text-xs font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
            >
              Decline & Keep Original Plan
            </button>
            <button
              onClick={handleAcceptProposal}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#0F9D58] hover:bg-[#0D8A4D] text-white font-bold text-xs sm:text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>Accept Revised Itinerary</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
