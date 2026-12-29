import React, { useState, useEffect, useMemo } from 'react';
import {
  AlertTriangle,
  CloudRain,
  ShieldAlert,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
  Sparkles,
  X,
  Check,
  Tag,
  Car,
  Clock,
  Coins,
  ChevronRight,
  Compass,
  RotateCcw
} from 'lucide-react';
import {
  Itinerary,
  GroupProfile,
  ReplanRequest,
  ReplanResponse,
  DisruptionType,
  JourneySession,
  Experience,
  ItineraryStop
} from '../types';
import { AiAttributionBadge } from '../components/common/AiAttributionBadge';
import { DevFestRainbowTrack } from '../components/common/CulturalGraphics';
import { getExperienceImageMeta } from '../utils/experienceImages';
import { DestinationTimelineCard, formatDuration } from '../components/itinerary/DestinationTimelineCard';
import { DestinationModal } from '../components/common/DestinationModal';
import { getExperienceById, getExperienceByIdSync, getAllExperiences } from '../utils/experiences';
import { useWeather } from '../utils/useWeather';

interface JourneyProps {
  journeySession?: JourneySession | null;
  currentItinerary?: Itinerary | null;
  groupProfile?: GroupProfile | null;
  onPlanNewJourney: () => void;
  onUpdateJourneySession?: (updatedSession: JourneySession) => void;
  onResetJourneySession?: () => void;
  onItineraryUpdate?: (revisedItinerary: Itinerary) => void;
}

// Fallback authentic itinerary for direct demonstration or sample preview
const DEFAULT_ITINERARY: Itinerary = {
  id: 'itin_demo_heritage_gastronomy',
  title: 'Old City Heritage & Flavors via Zu BRT',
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
      status: 'in_progress'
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
        modeName: 'Walking',
        durationMinutes: 20,
        estimatedCostPKR: 0,
        distanceKm: 0.8,
        notes: 'Walk through Bazaar Kalan'
      },
      status: 'upcoming'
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
        modeName: 'Zu BRT',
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
        modeName: 'Zu BRT',
        durationMinutes: 40,
        estimatedCostPKR: 124,
        distanceKm: 4.2,
        notes: 'Saddar Bazaar Station to Malik Saad Shaheed Station',
        brtBoardingStation: 'Saddar Bazaar Station',
        brtAlightingStation: 'Malik Saad Shaheed Station'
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
  accessibilitySummary: 'Accessibility checked • Historical stairs present',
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
  journeySession,
  currentItinerary,
  groupProfile,
  onPlanNewJourney,
  onUpdateJourneySession,
  onResetJourneySession,
  onItineraryUpdate
}) => {
  // Live weather for context-aware disruption tips
  const { weather: weatherData } = useWeather();

  // Internal sample preview fallback if explicitly chosen
  const [useSamplePreview, setUseSamplePreview] = useState<boolean>(false);

  // Derive active session from props or sample preview
  const session: JourneySession | null = useMemo(() => {
    if (journeySession) return journeySession;
    if (currentItinerary) {
      return {
        sessionId: `session_${currentItinerary.id}_active`,
        itinerary: currentItinerary,
        currentStopIndex: 0,
        actualSpentSoFar: 0,
        startedAt: Date.now()
      };
    }
    if (useSamplePreview) {
      return {
        sessionId: `session_sample_preview`,
        itinerary: DEFAULT_ITINERARY,
        currentStopIndex: 0,
        actualSpentSoFar: 0,
        startedAt: Date.now()
      };
    }
    return null;
  }, [journeySession, currentItinerary, useSamplePreview]);

  const itinerary = session?.itinerary;
  const currentStopIndex = session?.currentStopIndex ?? 0;
  const actualSpentSoFar = session?.actualSpentSoFar ?? 0;
  const profile = groupProfile || DEFAULT_PROFILE;

  // Active current destination
  const isJourneyComplete = Boolean(itinerary && currentStopIndex >= itinerary.stops.length);
  const currentStop: ItineraryStop | undefined = itinerary?.stops[currentStopIndex];

  // Spending input for the current stop
  const [spendInput, setSpendInput] = useState<string>('');

  // Sync spend input whenever current stop changes
  useEffect(() => {
    if (currentStop) {
      setSpendInput(currentStop.netCostPKR.toString());
    }
  }, [currentStop?.experienceId, currentStopIndex]);

  // Destination Details Modal state
  const [modalExperience, setModalExperience] = useState<Experience | null>(null);

  // Prefetch experiences catalog on mount for instantaneous modal displays
  useEffect(() => {
    getAllExperiences().catch(() => {});
  }, []);

  const handleOpenDestinationModal = async (experienceId: string, stop?: ItineraryStop) => {
    const cached = getExperienceByIdSync(experienceId);
    if (cached) {
      setModalExperience(cached);
      return;
    }
    const exp = await getExperienceById(experienceId);
    if (exp) {
      setModalExperience(exp);
    } else if (stop) {
      setModalExperience({
        id: stop.experienceId,
        name: stop.experienceName,
        urduName: stop.urduName,
        category: stop.category,
        area: stop.area,
        cluster: 'old_city',
        description: stop.activityDescription,
        historicalContext: stop.insiderTip,
        ticketPricePKR: stop.entryFeesPKR || 0,
        estimatedAverageCostPKR: stop.netCostPKR || 0,
        averageDurationMinutes: stop.durationMinutes,
        indoorOutdoor: stop.indoorOutdoor as any,
        accessibility: {
          wheelchairAccessible: stop.isWheelchairAccessible ?? false,
          elderlyFriendly: stop.isElderlyFriendly ?? true,
          stepFreeAccess: stop.isWheelchairAccessible ?? false,
          exertionLevel: 'moderate'
        },
        operationalHours: {
          openTime: stop.arrivalTime,
          closeTime: stop.departureTime,
          closedDays: []
        }
      } as any);
    }
  };

  // Replanning Modal and Execution States
  const [isReplanModalOpen, setIsReplanModalOpen] = useState<boolean>(false);
  const [disruptionType, setDisruptionType] = useState<DisruptionType>('rain');
  const [disruptionNote, setDisruptionNote] = useState<string>(
    'Sudden heavy rain making outdoor market corridors difficult to navigate.'
  );
  const [replanning, setReplanning] = useState<boolean>(false);
  const [replanError, setReplanError] = useState<string | null>(null);
  const [proposal, setProposal] = useState<ReplanResponse | null>(null);

  // Reset confirmation state
  const [showResetConfirm, setShowResetConfirm] = useState<boolean>(false);

  // Clear unaccepted proposal if session changes
  useEffect(() => {
    setProposal(null);
    setReplanError(null);
  }, [session?.sessionId]);

  // Quick Disruption Scenario Presets in plain everyday English
  const selectDisruptionPreset = (type: DisruptionType) => {
    setDisruptionType(type);
    switch (type) {
      case 'rain':
        setDisruptionNote('Sudden rain shower making outdoor market stalls and walking corridors difficult.');
        break;
      case 'venue_closure':
        setDisruptionNote(`${currentStop?.experienceName || 'Destination'} is temporarily closed for maintenance.`);
        break;
      case 'traffic_congestion':
        setDisruptionNote('Heavy traffic delay along main transit corridor slowing down travel.');
        break;
      case 'expired_offer':
        setDisruptionNote('Promotional partner discount was unavailable at venue ticket counter.');
        break;
      case 'combined_rain_and_closure':
        setDisruptionNote('Heavy rain shower and landmark temporarily closed for private event.');
        break;
    }
  };

  // Complete current stop and record actual spending
  const handleCompleteCurrentStop = () => {
    if (!session || !currentStop) return;

    const enteredAmount = parseFloat(spendInput);
    const stopExpense = isNaN(enteredAmount) || enteredAmount < 0 ? currentStop.netCostPKR : enteredAmount;
    const newSpent = actualSpentSoFar + stopExpense;
    const nextIndex = currentStopIndex + 1;

    const updatedSession: JourneySession = {
      ...session,
      currentStopIndex: nextIndex,
      actualSpentSoFar: newSpent
    };

    if (onUpdateJourneySession) {
      onUpdateJourneySession(updatedSession);
    }
  };

  // Trigger Adaptive Replanning via POST /api/replan
  const handleTriggerReplan = async () => {
    if (!itinerary) return;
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
          data.message || data.error || 'Could not find a feasible revised route under these constraints.'
        );
        setReplanning(false);
        return;
      }

      setProposal(data as ReplanResponse);
      setIsReplanModalOpen(false); // Close request modal to show review card
      setReplanning(false);
    } catch (err: any) {
      console.error('Replanning call failed:', err);
      setReplanError('Network error connecting to replanning service. Please try again.');
      setReplanning(false);
    }
  };

  // Apply Revised Itinerary on User Approval (maintains journey instance, completed stops, and actual spending)
  const handleAcceptProposal = () => {
    if (proposal && proposal.revisedItinerary && session) {
      const updated: JourneySession = {
        ...session,
        itinerary: proposal.revisedItinerary
      };
      if (onUpdateJourneySession) {
        onUpdateJourneySession(updated);
      }
      if (onItineraryUpdate) {
        onItineraryUpdate(proposal.revisedItinerary);
      }
      setProposal(null);
    }
  };

  // Reset progress and spend tracking to start of current journey instance
  const handleConfirmReset = () => {
    if (onResetJourneySession) {
      onResetJourneySession();
    } else if (onUpdateJourneySession && session) {
      onUpdateJourneySession({
        ...session,
        currentStopIndex: 0,
        actualSpentSoFar: 0
      });
    }
    setShowResetConfirm(false);
    setProposal(null);
    setReplanError(null);
  };

  // Spending calculations
  const budgetLimit = profile.budgetLimitPKR || itinerary?.budgetCeilingPKR || 8500;
  const remainingBudget = Math.max(0, budgetLimit - actualSpentSoFar);
  const budgetPercentUsed = Math.min(100, Math.round((actualSpentSoFar / budgetLimit) * 100));

  // If no journey session or plan is active, display the welcoming Empty State
  if (!session || !itinerary) {
    return (
      <div className="py-12 sm:py-20 max-w-2xl mx-auto text-center font-sans">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-blue-50 border border-blue-100 mx-auto flex items-center justify-center mb-6 shadow-xs">
          <Compass className="w-8 h-8 sm:w-10 sm:h-10 text-[#1A73E8]" />
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-stone-900 tracking-tight font-sans mb-3">
          Ready to explore Peshawar?
        </h1>
        <p className="text-stone-600 text-sm sm:text-base leading-relaxed max-w-lg mx-auto mb-8 font-sans">
          You don't have an active day plan yet. Answer a few simple questions about who's coming and what you enjoy, and we'll craft an effortless schedule for your trip.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            onClick={onPlanNewJourney}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white font-bold text-sm transition-all shadow-xs hover:shadow-sm cursor-pointer inline-flex items-center justify-center gap-2"
          >
            <span>Plan a day</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => setUseSamplePreview(true)}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-stone-700 font-semibold text-sm transition-colors cursor-pointer"
          >
            <span>Preview sample journey</span>
          </button>
        </div>
      </div>
    );
  }

  // Active current destination image meta
  const currentImageMeta = currentStop
    ? getExperienceImageMeta({
        id: currentStop.experienceId,
        name: currentStop.experienceName,
        category: currentStop.category
      })
    : null;

  return (
    <div className="space-y-6 sm:space-y-8 font-sans pb-16">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200/80 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#0F9D58] animate-pulse" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#1A73E8] font-sans">
              Live travel companion
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-stone-900 tracking-tight font-sans">
            {itinerary.title}
          </h1>
          <p className="text-stone-600 text-xs sm:text-sm font-sans max-w-2xl">
            {itinerary.summary || 'Follow your schedule across Peshawar. Mark stops as you go and adapt in seconds if conditions change.'}
          </p>
        </div>

        {/* Secondary Header Actions */}
        <div className="flex items-center gap-2 self-start md:self-auto shrink-0">
          <button
            onClick={() => setShowResetConfirm(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-stone-200 text-xs font-semibold text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors cursor-pointer bg-white"
            title="Reset progress to beginning"
          >
            <RotateCcw className="w-3.5 h-3.5 text-stone-500" />
            <span>Reset progress</span>
          </button>
          <button
            onClick={onPlanNewJourney}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-stone-200 text-xs font-bold text-stone-800 hover:bg-stone-100 transition-colors cursor-pointer bg-white"
          >
            <span>Plan another day</span>
            <ArrowRight className="w-3.5 h-3.5 text-stone-500" />
          </button>
        </div>
      </div>

      {/* Main Two-Column Layout on Desktop, Stacked on Mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column: Current Destination & Journey Schedule */}
        <div className="lg:col-span-8 space-y-6 sm:space-y-8">
          {/* 1. CURRENT DESTINATION CARD (or Journey Completed Celebration) */}
          {isJourneyComplete ? (
            <div className="p-6 sm:p-8 rounded-3xl bg-emerald-50/70 border border-emerald-200 shadow-sm text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-[#0F9D58] flex items-center justify-center mx-auto shadow-2xs">
                <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
              </div>
              <div className="space-y-1.5 max-w-md mx-auto">
                <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 font-sans">
                  Journey complete! You've experienced Peshawar.
                </h2>
                <p className="text-stone-600 text-xs sm:text-sm font-sans">
                  You completed all {itinerary.stops.length} destinations on your schedule. Total spent: PKR {actualSpentSoFar.toLocaleString()} out of PKR {budgetLimit.toLocaleString()} budget.
                </p>
              </div>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={onPlanNewJourney}
                  className="px-6 py-2.5 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white font-bold text-xs sm:text-sm transition-all shadow-xs cursor-pointer inline-flex items-center gap-2 font-sans"
                >
                  <span>Plan another day</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setShowResetConfirm(true)}
                  className="px-5 py-2.5 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-stone-700 font-semibold text-xs sm:text-sm transition-colors cursor-pointer font-sans"
                >
                  <span>Restart this journey</span>
                </button>
              </div>
            </div>
          ) : currentStop && currentImageMeta ? (
            <div className="rounded-3xl border-2 border-[#1A73E8]/60 bg-white shadow-sm overflow-hidden relative font-sans">
              <DevFestRainbowTrack className="w-full" height="h-[3px]" />

              <div className="p-5 sm:p-7 space-y-5">
                {/* Header Tag */}
                <div className="flex items-center justify-between gap-2 border-b border-stone-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#1A73E8] animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1A73E8] font-sans">
                      Current stop • Stop {currentStopIndex + 1} of {itinerary.stops.length}
                    </span>
                  </div>
                  <span className="text-xs text-stone-500 font-medium font-sans">
                    {currentStop.area}
                  </span>
                </div>

                {/* Hero Destination Details */}
                <div className="flex flex-col sm:flex-row gap-5 items-start">
                  {/* Photo with attribution */}
                  <div className="relative w-full sm:w-44 h-48 sm:h-36 rounded-2xl overflow-hidden shrink-0 bg-stone-900 shadow-2xs">
                    <img
                      src={currentImageMeta.url}
                      alt={currentImageMeta.landmark}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-[#1A73E8] text-white font-bold text-xs shadow-xs font-sans">
                      Stop 0{currentStopIndex + 1}
                    </div>
                    <div className="absolute bottom-1 right-1 max-w-[90%] truncate px-1.5 py-0.5 rounded bg-black/60 backdrop-blur-xs text-[9px] text-white/80 font-sans">
                      {currentImageMeta.author}
                    </div>
                  </div>

                  {/* Text Details */}
                  <div className="flex-1 space-y-2.5 w-full">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 tracking-tight font-sans">
                      {currentStop.experienceName}
                    </h2>

                    {/* Metadata chips */}
                    <div className="flex flex-wrap items-center gap-2 text-xs font-sans">
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-stone-100 text-stone-800 font-semibold">
                        <Clock className="w-3.5 h-3.5 text-stone-500" />
                        <span>{currentStop.arrivalTime} – {currentStop.departureTime}</span>
                        <span className="text-stone-400">({formatDuration(currentStop.durationMinutes)})</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-stone-100 text-stone-800 font-semibold">
                        <Coins className="w-3.5 h-3.5 text-[#0F9D58]" />
                        <span>Planned: PKR {currentStop.netCostPKR.toLocaleString()}</span>
                      </div>
                    </div>

                    {/* Activity tip */}
                    <p className="text-stone-600 text-xs sm:text-sm leading-relaxed font-sans line-clamp-2">
                      {currentStop.activityDescription || currentStop.insiderTip}
                    </p>

                    {/* Details modal launcher */}
                    <button
                      type="button"
                      onClick={() => handleOpenDestinationModal(currentStop.experienceId, currentStop)}
                      className="text-xs font-semibold text-[#1A73E8] hover:underline inline-flex items-center gap-1 pt-1 cursor-pointer font-sans"
                    >
                      <span>View destination details, history & map</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Spending Recording & Completion Action Box */}
                <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3.5 bg-stone-50/70 p-4 rounded-2xl">
                  <div className="space-y-1">
                    <label htmlFor="spend-input" className="block text-xs font-bold text-stone-700 font-sans">
                      Actual amount spent at this stop:
                    </label>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-stone-500 font-sans">PKR</span>
                      <input
                        id="spend-input"
                        type="number"
                        min="0"
                        step="50"
                        value={spendInput}
                        onChange={(e) => setSpendInput(e.target.value)}
                        className="w-32 px-3 py-1.5 rounded-xl border border-stone-300 bg-white text-stone-900 font-bold text-sm outline-none focus:border-[#1A73E8] focus:ring-2 focus:ring-[#1A73E8]/20 font-sans"
                        placeholder="0"
                      />
                      <span className="text-[11px] text-stone-500 font-sans hidden sm:inline">
                        (Pre-filled with estimated cost)
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCompleteCurrentStop}
                    className="px-5 py-3 rounded-xl bg-[#0F9D58] hover:bg-[#0D8A4D] text-white font-bold text-xs sm:text-sm transition-all shadow-xs hover:shadow-sm cursor-pointer inline-flex items-center justify-center gap-2 font-sans shrink-0 active:scale-[0.99]"
                  >
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>Complete stop & next</span>
                  </button>
                </div>
              </div>
            </div>
          ) : null}

          {/* 2. REVISED PLAN REVIEW BANNER (if replan proposal is ready) */}
          {proposal && proposal.revisedItinerary && (
            <div className="p-5 sm:p-7 rounded-3xl bg-white border-2 border-[#1A73E8] shadow-md space-y-5 animate-fadeIn relative overflow-hidden font-sans">
              <DevFestRainbowTrack className="w-full" height="h-1" />

              <div className="flex items-start justify-between gap-4 border-b border-stone-100 pb-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#1A73E8]/10 text-[#1A73E8] text-[11px] font-bold uppercase tracking-wider font-sans">
                    <Sparkles className="w-3 h-3" />
                    <span>Updated schedule proposed</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-stone-900 tracking-tight font-sans">
                    Review your updated plan
                  </h3>
                  <p className="text-stone-600 text-xs sm:text-sm font-sans">{proposal.userPrompt}</p>
                </div>
                <button
                  onClick={() => setProposal(null)}
                  className="p-1.5 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
                  aria-label="Dismiss proposal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* AI Attribution for Replanning */}
              <AiAttributionBadge
                attribution={proposal.aiAttribution}
                toolActivitySummary={proposal.toolActivitySummary}
              />

              {/* Impact Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-sans">
                <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200/80 space-y-1">
                  <span className="text-stone-400 font-bold uppercase text-[10px]">Reason</span>
                  <p className="font-semibold text-stone-900 leading-snug">{proposal.disruptionSummary.whyChanged}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200/80 space-y-1">
                  <span className="text-stone-400 font-bold uppercase text-[10px]">Cost difference</span>
                  <p className="font-bold text-stone-900 text-sm">
                    {proposal.disruptionSummary.costImpactPKR >= 0
                      ? `+PKR ${proposal.disruptionSummary.costImpactPKR.toLocaleString()}`
                      : `-PKR ${Math.abs(proposal.disruptionSummary.costImpactPKR).toLocaleString()}`}
                  </p>
                  <p className="text-[11px] text-stone-500 font-sans">
                    New total: PKR {proposal.revisedItinerary.totalEstimatedCostPKR.toLocaleString()}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200/80 space-y-1">
                  <span className="text-stone-400 font-bold uppercase text-[10px]">Schedule timing</span>
                  <p className="font-bold text-stone-900 text-sm">
                    {proposal.disruptionSummary.timeImpactMinutes} min adjustment
                  </p>
                  <p className="text-[11px] text-stone-500 font-sans">
                    Ends on time
                  </p>
                </div>
              </div>

              {/* Specific changes list */}
              <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200/80 space-y-2 text-xs font-sans">
                <span className="font-bold text-stone-900">What changed:</span>
                <ul className="space-y-1 text-stone-700">
                  {proposal.disruptionSummary.changesSummary.map((change, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0F9D58] shrink-0 mt-0.5" />
                      <span>{change}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Approval Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
                <button
                  onClick={() => setProposal(null)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-stone-200 text-stone-700 text-xs font-semibold hover:bg-stone-100 transition-colors cursor-pointer font-sans"
                >
                  Decline & keep current plan
                </button>
                <button
                  onClick={handleAcceptProposal}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#0F9D58] hover:bg-[#0D8A4D] text-white font-bold text-xs sm:text-sm transition-all shadow-xs cursor-pointer inline-flex items-center justify-center gap-2 font-sans"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>Accept revised itinerary</span>
                </button>
              </div>
            </div>
          )}

          {/* 3. JOURNEY TIMELINE */}
          <div className="space-y-4 font-sans">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <div className="space-y-0.5">
                <h3 className="text-lg sm:text-xl font-bold text-stone-900 font-sans tracking-tight">
                  Your schedule
                </h3>
                <p className="text-xs text-stone-500 font-sans">
                  Click any destination to see history, facilities, and directions
                </p>
              </div>
              <span className="text-xs font-bold text-stone-500 font-sans">
                {itinerary.stops.length} stops total
              </span>
            </div>

            <div className="space-y-4">
              {itinerary.stops.map((stop, index) => {
                const stopStatus: 'completed' | 'current' | 'upcoming' =
                  index < currentStopIndex
                    ? 'completed'
                    : index === currentStopIndex
                    ? 'current'
                    : 'upcoming';

                return (
                  <DestinationTimelineCard
                    key={stop.stopNumber}
                    stop={stop}
                    stopIndex={index}
                    status={stopStatus}
                    onClick={(s) => handleOpenDestinationModal(s.experienceId, s)}
                    showTransit={index > 0}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Traveling Assistant (Budget & Replanning) */}
        <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-20">
          {/* A. SIMPLIFIED BUDGET SUMMARY */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white border border-stone-200/90 shadow-2xs space-y-4 font-sans">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <div className="flex items-center gap-2">
                <Coins className="w-4 h-4 text-[#0F9D58]" />
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wide font-sans">
                  Trip budget
                </h3>
              </div>
              <span className="text-xs font-bold text-stone-500 font-sans">
                Limit: PKR {budgetLimit.toLocaleString()}
              </span>
            </div>

            {/* Spent vs Remaining numbers */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="space-y-0.5">
                <span className="text-[11px] font-semibold text-stone-500 uppercase font-sans">Spent so far</span>
                <p className="text-xl sm:text-2xl font-extrabold text-[#C25E38] font-sans">
                  PKR {actualSpentSoFar.toLocaleString()}
                </p>
              </div>
              <div className="space-y-0.5">
                <span className="text-[11px] font-semibold text-stone-500 uppercase font-sans">Budget left</span>
                <p className={`text-xl sm:text-2xl font-extrabold font-sans ${remainingBudget > 0 ? 'text-[#0F9D58]' : 'text-stone-400'}`}>
                  PKR {remainingBudget.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Visual Progress Bar */}
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-[11px] text-stone-500 font-sans">
                <span>Budget progress</span>
                <span className="font-bold text-stone-700">{budgetPercentUsed}% used</span>
              </div>
              <div className="w-full h-2 rounded-full bg-stone-100 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    budgetPercentUsed > 100
                      ? 'bg-[#EA4335]'
                      : budgetPercentUsed > 85
                      ? 'bg-[#FBBC04]'
                      : 'bg-[#0F9D58]'
                  }`}
                  style={{ width: `${Math.min(100, budgetPercentUsed)}%` }}
                />
              </div>
              <p className="text-[11px] text-stone-500 font-sans pt-1">
                {isJourneyComplete
                  ? 'All stops completed within budget limits.'
                  : `${Math.max(0, itinerary.stops.length - currentStopIndex)} upcoming stop(s) remaining.`}
              </p>
            </div>
          </div>

          {/* B. WELCOMING "SOMETHING CHANGED?" REPLANNING CARD */}
          <div className="p-5 sm:p-6 rounded-3xl bg-[#FAF8F5] border border-stone-200/90 shadow-2xs space-y-4 font-sans relative overflow-hidden">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-100 text-[#B45309] flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-stone-900 font-sans">
                  Something changed?
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed font-sans">
                  Rain, a closed door, or heavy traffic? Update your route in seconds while keeping completed stops and your budget intact.
                </p>
              </div>
            </div>

            {/* Live weather contextual alert if rain detected in Peshawar */}
            {weatherData?.isRaining && (
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200/70 text-blue-900 text-xs flex items-start gap-2">
                <CloudRain className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span className="font-medium font-sans">
                  Live weather notice: Rain active in Peshawar ({weatherData.temperatureC}°C). You can update your plan for sheltered indoor spots.
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setIsReplanModalOpen(true);
                setReplanError(null);
              }}
              className="w-full py-3 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white font-bold text-xs sm:text-sm transition-all shadow-xs hover:shadow-sm cursor-pointer flex items-center justify-center gap-2 font-sans active:scale-[0.99]"
            >
              <Sparkles className="w-4 h-4" />
              <span>Update my plan</span>
            </button>
          </div>
        </div>
      </div>

      {/* REPLANNING MODAL (Clean, everyday English disruption selection) */}
      {isReplanModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn font-sans">
          <div className="w-full max-w-xl rounded-3xl bg-white border border-stone-200 shadow-xl overflow-hidden space-y-5 p-6 sm:p-7 relative max-h-[90vh] overflow-y-auto">
            <DevFestRainbowTrack className="absolute top-0 left-0 right-0" height="h-[3px]" />

            <div className="flex items-start justify-between gap-4 border-b border-stone-100 pb-4 pt-1">
              <div className="space-y-0.5">
                <h3 className="text-xl font-bold text-stone-900 font-sans tracking-tight">
                  What changed during your trip?
                </h3>
                <p className="text-xs text-stone-500 font-sans">
                  Pick what happened and Rawaan will suggest smart, verified alternatives.
                </p>
              </div>
              <button
                onClick={() => setIsReplanModalOpen(false)}
                className="p-1.5 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Disruption Presets */}
            <div className="space-y-2.5">
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wide font-sans">
                Select situation
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  {
                    type: 'rain' as const,
                    label: 'Heavy rain',
                    icon: CloudRain,
                    desc: 'Switch to sheltered indoor spots',
                    isLive: Boolean(weatherData?.isRaining)
                  },
                  {
                    type: 'venue_closure' as const,
                    label: 'Venue closed',
                    icon: ShieldAlert,
                    desc: 'Replace a closed landmark'
                  },
                  {
                    type: 'traffic_congestion' as const,
                    label: 'Heavy traffic delay',
                    icon: Car,
                    desc: 'Adjust route to avoid traffic jams'
                  },
                  {
                    type: 'expired_offer' as const,
                    label: 'Offer unavailable',
                    icon: Tag,
                    desc: 'Recalculate budget if voucher was rejected'
                  },
                  {
                    type: 'combined_rain_and_closure' as const,
                    label: 'Rain + closed venue',
                    icon: AlertTriangle,
                    desc: 'Handle rain and a closed stop together'
                  }
                ].map((sc) => {
                  const Icon = sc.icon;
                  const isSelected = disruptionType === sc.type;
                  return (
                    <button
                      key={sc.type}
                      type="button"
                      onClick={() => selectDisruptionPreset(sc.type)}
                      className={`p-3.5 rounded-2xl text-left border transition-all cursor-pointer font-sans ${
                        isSelected
                          ? 'bg-blue-50/70 border-2 border-[#1A73E8] ring-2 ring-[#1A73E8]/20 shadow-xs'
                          : 'bg-white border-stone-200 hover:border-stone-300 hover:bg-stone-50/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <div className="flex items-center gap-2">
                          <Icon className={`w-4 h-4 ${isSelected ? 'text-[#1A73E8]' : 'text-stone-500'}`} />
                          <span className="font-bold text-xs text-stone-900 font-sans">{sc.label}</span>
                        </div>
                        {sc.isLive && (
                          <span className="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase bg-blue-100 text-blue-800">
                            Live weather
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-stone-500 font-sans leading-tight">{sc.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Situation notes / Context */}
            <div className="space-y-1.5">
              <label htmlFor="disruption-notes" className="block text-xs font-bold text-stone-700 font-sans">
                Additional details (optional):
              </label>
              <textarea
                id="disruption-notes"
                rows={2}
                value={disruptionNote}
                onChange={(e) => setDisruptionNote(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-stone-900 text-xs font-sans outline-none focus:border-[#1A73E8] focus:ring-2 focus:ring-[#1A73E8]/20"
                placeholder="Describe what changed..."
              />
            </div>

            {/* Replan Error Alert */}
            {replanError && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs space-y-1 font-sans">
                <div className="flex items-center gap-2 font-bold">
                  <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>Could not find an alternative</span>
                </div>
                <p>{replanError}</p>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-2 border-t border-stone-100">
              <button
                type="button"
                onClick={() => setIsReplanModalOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-stone-200 text-stone-700 text-xs font-semibold hover:bg-stone-50 transition-colors cursor-pointer font-sans"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={replanning}
                onClick={handleTriggerReplan}
                className="px-6 py-2.5 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white font-bold text-xs sm:text-sm transition-all shadow-xs cursor-pointer flex items-center justify-center gap-2 font-sans disabled:opacity-50"
              >
                {replanning ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Finding alternatives...</span>
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 text-white" />
                    <span>Find updated route</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RESET CONFIRMATION MODAL */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn font-sans">
          <div className="w-full max-w-sm rounded-3xl bg-white border border-stone-200 shadow-xl p-6 space-y-4 text-center">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-stone-900 font-sans">Reset your journey?</h3>
              <p className="text-xs text-stone-600 font-sans leading-relaxed">
                This will reset your visited stops and recorded spending back to the beginning of the itinerary.
              </p>
            </div>
            <div className="flex items-center justify-center gap-2.5 pt-2">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2 rounded-xl border border-stone-200 text-stone-700 text-xs font-semibold hover:bg-stone-50 cursor-pointer font-sans"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmReset}
                className="px-4 py-2 rounded-xl bg-[#EA4335] hover:bg-[#D93025] text-white text-xs font-bold cursor-pointer transition-colors shadow-2xs font-sans"
              >
                Yes, reset progress
              </button>
            </div>
          </div>
        </div>
      )}

      {/* REUSED EXPLORE DESTINATION DETAILS MODAL */}
      <DestinationModal
        experience={modalExperience}
        isOpen={Boolean(modalExperience)}
        onClose={() => setModalExperience(null)}
        isAlreadyAdded={true}
      />
    </div>
  );
};
