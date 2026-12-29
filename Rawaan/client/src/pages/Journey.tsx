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
  ChevronDown,
  ChevronUp,
  Compass,
  RotateCcw,
  Info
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
  // Live weather for context-aware disruption notice
  const { weather: weatherData } = useWeather();

  // Derive active session from props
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
    return null;
  }, [journeySession, currentItinerary]);

  const itinerary = session?.itinerary;
  const currentStopIndex = session?.currentStopIndex ?? 0;
  const actualSpentSoFar = session?.actualSpentSoFar ?? 0;
  const profile = groupProfile || DEFAULT_PROFILE;

  // Active current destination
  const isJourneyComplete = Boolean(itinerary && currentStopIndex >= itinerary.stops.length);
  const currentStop: ItineraryStop | undefined = itinerary?.stops[currentStopIndex];

  // Spending input for the current stop (prefilled with activity + transport)
  const [spendInput, setSpendInput] = useState<string>('');

  // Sync spend input whenever current stop changes
  useEffect(() => {
    if (currentStop) {
      const defaultLegCost = currentStop.netCostPKR + (currentStop.transitFromPrevious?.estimatedCostPKR || 0);
      setSpendInput(defaultLegCost.toString());
    }
  }, [currentStop?.experienceId, currentStopIndex]);

  // Collapsible completed destinations state
  const [showCompletedStops, setShowCompletedStops] = useState<boolean>(false);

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
  const [selectedAffectedStopNumber, setSelectedAffectedStopNumber] = useState<number>(1);
  const [disruptionNote, setDisruptionNote] = useState<string>('');
  const [replanning, setReplanning] = useState<boolean>(false);
  const [replanError, setReplanError] = useState<string | null>(null);
  const [proposal, setProposal] = useState<ReplanResponse | null>(null);

  // Reset confirmation state
  const [showResetConfirm, setShowResetConfirm] = useState<boolean>(false);

  // Sync affected stop number default when replan modal opens
  useEffect(() => {
    if (currentStop) {
      setSelectedAffectedStopNumber(currentStop.stopNumber);
    } else if (itinerary && itinerary.stops.length > 0) {
      setSelectedAffectedStopNumber(itinerary.stops[0].stopNumber);
    }
  }, [currentStopIndex, isReplanModalOpen]);

  // Clear unaccepted proposal if session changes
  useEffect(() => {
    setProposal(null);
    setReplanError(null);
  }, [session?.sessionId]);

  // Quick disruption scenario selection
  const selectDisruptionPreset = (type: DisruptionType) => {
    setDisruptionType(type);
    const affectedStop = itinerary?.stops.find((s) => s.stopNumber === selectedAffectedStopNumber) || currentStop;
    const name = affectedStop?.experienceName || 'Destination';
    switch (type) {
      case 'rain':
        setDisruptionNote('Sudden rain shower making outdoor market stalls and walking corridors difficult.');
        break;
      case 'venue_closure':
        setDisruptionNote(`${name} is temporarily closed.`);
        break;
      case 'traffic_congestion':
        setDisruptionNote('Heavy traffic delay along main transit corridor.');
        break;
      case 'expired_offer':
        setDisruptionNote('Promotional partner discount was unavailable at venue ticket counter.');
        break;
      case 'combined_rain_and_closure':
        setDisruptionNote(`Heavy rain shower and ${name} is temporarily closed.`);
        break;
    }
  };

  // Complete current stop and record actual spending
  const handleCompleteCurrentStop = () => {
    if (!session || !currentStop) return;

    const enteredAmount = parseFloat(spendInput);
    const defaultLegCost = currentStop.netCostPKR + (currentStop.transitFromPrevious?.estimatedCostPKR || 0);
    const stopExpense = isNaN(enteredAmount) || enteredAmount < 0 ? defaultLegCost : enteredAmount;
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

    const affectedStop =
      itinerary.stops.find((s) => s.stopNumber === selectedAffectedStopNumber) ||
      currentStop ||
      itinerary.stops[0];

    const replanRequest: ReplanRequest = {
      originalItinerary: itinerary,
      groupProfile: profile,
      disruption: {
        type: disruptionType,
        description:
          disruptionNote.trim() ||
          (disruptionType === 'rain'
            ? 'Rain making outdoor activities difficult'
            : `${affectedStop.experienceName} is temporarily closed`),
        affectedStopNumber: affectedStop.stopNumber,
        affectedExperienceId: affectedStop.experienceId,
        currentStopNumber: currentStopIndex + 1,
        completedStopCount: currentStopIndex,
        actualSpentSoFarPKR: actualSpentSoFar,
        currentTime: currentStop?.arrivalTime || affectedStop.arrivalTime || '10:00'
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
      setIsReplanModalOpen(false);
      setReplanning(false);
    } catch (err: any) {
      console.error('Replanning call failed:', err);
      setReplanError('Network error connecting to replanning service. Please try again.');
      setReplanning(false);
    }
  };

  // Apply Revised Itinerary on User Approval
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

  // Reset progress and spend tracking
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

  // Partition stops into completed and upcoming (excluding current stop so it is never displayed twice!)
  const completedStops = useMemo(() => {
    if (!itinerary) return [];
    return itinerary.stops.slice(0, currentStopIndex);
  }, [itinerary, currentStopIndex]);

  const upcomingStops = useMemo(() => {
    if (!itinerary) return [];
    return itinerary.stops.slice(currentStopIndex + 1);
  }, [itinerary, currentStopIndex]);

  // If no journey session or plan is active, display welcoming empty state
  if (!session || !itinerary) {
    return (
      <div className="py-16 sm:py-24 max-w-xl mx-auto text-center font-sans px-4">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-blue-50 border border-blue-100 mx-auto flex items-center justify-center mb-6 shadow-xs">
          <Compass className="w-8 h-8 sm:w-10 sm:h-10 text-[#1A73E8]" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight font-sans mb-3">
          My journey
        </h1>
        <p className="text-stone-600 text-sm sm:text-base leading-relaxed max-w-md mx-auto mb-8 font-sans">
          You don't have an active trip schedule yet. Plan a personalized day across Peshawar to follow your live stops.
        </p>

        <button
          onClick={onPlanNewJourney}
          className="px-7 py-3.5 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white font-bold text-sm transition-all shadow-xs hover:shadow-sm cursor-pointer inline-flex items-center justify-center gap-2"
        >
          <span>Plan a day</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  // Current destination image metadata
  const currentImageMeta = currentStop
    ? getExperienceImageMeta({
        id: currentStop.experienceId,
        name: currentStop.experienceName,
        category: currentStop.category
      })
    : null;

  return (
    <div className="space-y-6 sm:space-y-8 font-sans pb-16">
      {/* 1. PAGE HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200/80 pb-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight font-sans">
            My journey
          </h1>
          <p className="text-stone-600 text-xs sm:text-sm font-sans">
            {itinerary.title} • {itinerary.stops.length} stops
          </p>
        </div>

        {/* Discreet actions */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => {
              setIsReplanModalOpen(true);
              setReplanError(null);
            }}
            className="px-3.5 py-2 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white font-bold text-xs transition-all shadow-xs cursor-pointer inline-flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Change my plan</span>
          </button>
          <button
            onClick={() => setShowResetConfirm(true)}
            className="px-3 py-2 rounded-xl border border-stone-200 text-xs font-medium text-stone-500 hover:text-stone-800 hover:bg-stone-50 transition-colors cursor-pointer bg-white"
            title="Reset progress to first stop"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 2. REVISED PLAN REVIEW CARD (if proposal is waiting for review) */}
      {proposal && proposal.revisedItinerary && (
        <div className="p-5 sm:p-7 rounded-3xl bg-white border-2 border-[#1A73E8] shadow-md space-y-5 relative overflow-hidden font-sans animate-fadeIn">
          <DevFestRainbowTrack className="w-full" height="h-1" />

          <div className="flex items-start justify-between gap-4 border-b border-stone-100 pb-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#1A73E8]/10 text-[#1A73E8] text-[11px] font-bold uppercase tracking-wider font-sans">
                <Sparkles className="w-3 h-3" />
                <span>Proposed schedule update</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 tracking-tight font-sans">
                Review your updated plan
              </h2>
              <p className="text-stone-600 text-xs sm:text-sm font-sans">{proposal.disruptionSummary.whyChanged}</p>
            </div>
            <button
              onClick={() => setProposal(null)}
              className="p-1.5 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
              aria-label="Keep original plan"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Core Changes Comparison Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Removed Stop(s) */}
            {proposal.disruptionSummary.removedStops && proposal.disruptionSummary.removedStops.length > 0 && (
              <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200/80 space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-rose-800">
                  Removed destination
                </span>
                {proposal.disruptionSummary.removedStops.map((rem, i) => (
                  <div key={i} className="space-y-1">
                    <p className="font-extrabold text-stone-900 text-sm">{rem.experienceName}</p>
                    <p className="text-xs text-rose-700 font-medium">{rem.reason || 'Closed or affected by conditions'}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Replacement Stop(s) with Authentic Photography */}
            {proposal.disruptionSummary.replacementStops && proposal.disruptionSummary.replacementStops.length > 0 && (
              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                  Added replacement
                </span>
                {proposal.disruptionSummary.replacementStops.map((rep, i) => {
                  const repMeta = getExperienceImageMeta({
                    id: rep.experienceId,
                    name: rep.experienceName,
                    category: rep.category
                  });
                  return (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-16 h-14 rounded-xl overflow-hidden bg-stone-900 shrink-0 relative">
                        <img src={repMeta.url} alt={rep.experienceName} className="w-full h-full object-cover" />
                      </div>
                      <div className="space-y-0.5 flex-1 min-w-0">
                        <p className="font-extrabold text-stone-900 text-sm truncate">{rep.experienceName}</p>
                        <p className="text-xs text-stone-600 font-medium truncate">
                          {rep.area} • {rep.timing || 'Alternative stop'}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Timing Adjustments */}
          {proposal.disruptionSummary.timingAdjustments && proposal.disruptionSummary.timingAdjustments.length > 0 && (
            <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-2 text-xs font-sans">
              <span className="font-bold text-stone-900">Upcoming schedule timing:</span>
              <div className="space-y-1.5">
                {proposal.disruptionSummary.timingAdjustments.map((t, idx) => (
                  <div key={idx} className="flex items-center justify-between text-stone-700">
                    <span className="font-semibold text-stone-900">{t.experienceName}</span>
                    <span className="text-stone-600">
                      {t.revisedArrival} – {t.revisedDeparture}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Budget and Completed Stops Preservation Confirmation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans">
            <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200/80 space-y-1">
              <span className="text-stone-400 font-bold uppercase text-[10px]">Budget impact</span>
              <p className="font-bold text-stone-900 text-sm">
                Revised total: PKR {proposal.revisedItinerary.totalEstimatedCostPKR.toLocaleString()}
              </p>
              <p className="text-stone-500 text-[11px]">
                Spent so far: PKR {actualSpentSoFar.toLocaleString()} (preserved)
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200/80 space-y-1">
              <span className="text-stone-400 font-bold uppercase text-[10px]">Preserved progress</span>
              <p className="font-bold text-stone-900 text-sm">
                {completedStops.length} visited stop(s) kept intact
              </p>
              <p className="text-stone-500 text-[11px]">No duplicate spending recorded</p>
            </div>
          </div>

          {/* Optional Technical AI Attribution Disclosure */}
          <details className="text-xs text-stone-500 font-sans pt-1">
            <summary className="cursor-pointer font-semibold text-stone-600 hover:text-stone-900 transition-colors inline-flex items-center gap-1">
              <Info className="w-3.5 h-3.5" />
              <span>Show validation & AI attribution</span>
            </summary>
            <div className="mt-3 p-3.5 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
              <AiAttributionBadge
                attribution={proposal.aiAttribution}
                toolActivitySummary={proposal.toolActivitySummary}
              />
              {proposal.disruptionSummary.changesSummary && proposal.disruptionSummary.changesSummary.length > 0 && (
                <ul className="space-y-1 text-stone-600 pl-2 list-disc list-inside">
                  {proposal.disruptionSummary.changesSummary.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              )}
            </div>
          </details>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2 border-t border-stone-100">
            <button
              onClick={() => setProposal(null)}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-stone-200 text-stone-700 text-xs font-semibold hover:bg-stone-50 transition-colors cursor-pointer font-sans"
            >
              Keep original plan
            </button>
            <button
              onClick={handleAcceptProposal}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#0F9D58] hover:bg-[#0D8A4D] text-white font-bold text-xs sm:text-sm transition-all shadow-xs cursor-pointer inline-flex items-center justify-center gap-2 font-sans"
            >
              <Check className="w-4 h-4 stroke-[3]" />
              <span>Use updated plan</span>
            </button>
          </div>
        </div>
      )}

      {/* 3. MAIN LAYOUT: Hero Current Destination + Timeline + Compact Budget */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column: Current Destination Hero + Collapsible Schedule */}
        <div className="lg:col-span-8 space-y-6 sm:space-y-8">
          {/* A. CURRENT DESTINATION HERO CARD (or Completed Celebration) */}
          {isJourneyComplete ? (
            <div className="p-6 sm:p-8 rounded-3xl bg-emerald-50/70 border border-emerald-200 shadow-sm text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-[#0F9D58] flex items-center justify-center mx-auto shadow-2xs">
                <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
              </div>
              <div className="space-y-1.5 max-w-md mx-auto">
                <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 font-sans">
                  Journey complete!
                </h2>
                <p className="text-stone-600 text-xs sm:text-sm font-sans">
                  You visited all {itinerary.stops.length} destinations. Total spent: PKR {actualSpentSoFar.toLocaleString()} out of PKR {budgetLimit.toLocaleString()} budget.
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
            <div className="rounded-3xl border-2 border-[#1A73E8]/70 bg-white shadow-sm overflow-hidden relative font-sans">
              <DevFestRainbowTrack className="w-full" height="h-[3px]" />

              <div className="p-5 sm:p-7 space-y-5">
                {/* Header Tag */}
                <div className="flex items-center justify-between gap-2 border-b border-stone-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#1A73E8] animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1A73E8] font-sans">
                      Current destination • Stop {currentStopIndex + 1} of {itinerary.stops.length}
                    </span>
                  </div>
                  <span className="text-xs text-stone-500 font-medium font-sans">
                    {currentStop.area}
                  </span>
                </div>

                {/* Hero Content */}
                <div className="flex flex-col sm:flex-row gap-5 items-start">
                  <div className="relative w-full sm:w-48 h-48 sm:h-36 rounded-2xl overflow-hidden shrink-0 bg-stone-900 shadow-2xs">
                    <img
                      src={currentImageMeta.url}
                      alt={currentImageMeta.landmark}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-[#1A73E8] text-white font-bold text-xs shadow-xs font-sans">
                      Stop {currentStopIndex + 1}
                    </div>
                    <div className="absolute bottom-1 right-1 max-w-[90%] truncate px-1.5 py-0.5 rounded bg-black/60 backdrop-blur-xs text-[9px] text-white/80 font-sans">
                      {currentImageMeta.author}
                    </div>
                  </div>

                  <div className="flex-1 space-y-2.5 w-full">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 tracking-tight font-sans">
                      {currentStop.experienceName}
                    </h2>

                    <div className="flex flex-wrap items-center gap-2 text-xs font-sans">
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-stone-100 text-stone-800 font-semibold">
                        <Clock className="w-3.5 h-3.5 text-stone-500" />
                        <span>{currentStop.arrivalTime} – {currentStop.departureTime}</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-stone-100 text-stone-800 font-semibold">
                        <Coins className="w-3.5 h-3.5 text-[#0F9D58]" />
                        <span>Planned: PKR {currentStop.netCostPKR.toLocaleString()}</span>
                      </div>
                    </div>

                    <p className="text-stone-600 text-xs sm:text-sm leading-relaxed font-sans line-clamp-2">
                      {currentStop.activityDescription || currentStop.insiderTip}
                    </p>

                    <button
                      type="button"
                      onClick={() => handleOpenDestinationModal(currentStop.experienceId, currentStop)}
                      className="text-xs font-semibold text-[#1A73E8] hover:underline inline-flex items-center gap-1 pt-1 cursor-pointer font-sans"
                    >
                      <span>View details & map</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Mark Visited & Record Spending Bar */}
                <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3.5 bg-stone-50/80 p-4 rounded-2xl">
                  <div className="space-y-1">
                    <label htmlFor="spend-input" className="block text-xs font-bold text-stone-700 font-sans">
                      Record actual spending (PKR):
                    </label>
                    <div className="flex items-center gap-2">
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
                      <span className="text-[11px] text-stone-500 font-sans">
                        (Activity + travel cost)
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCompleteCurrentStop}
                    className="px-5 py-3 rounded-xl bg-[#0F9D58] hover:bg-[#0D8A4D] text-white font-bold text-xs sm:text-sm transition-all shadow-xs hover:shadow-sm cursor-pointer inline-flex items-center justify-center gap-2 font-sans shrink-0 active:scale-[0.99]"
                  >
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>Mark visited & continue</span>
                  </button>
                </div>
              </div>
            </div>
          ) : null}

          {/* B. COMPLETED DESTINATIONS (Collapsible) */}
          {completedStops.length > 0 && (
            <div className="rounded-2xl border border-stone-200/90 bg-white p-4 space-y-3 font-sans shadow-2xs">
              <button
                type="button"
                onClick={() => setShowCompletedStops(!showCompletedStops)}
                className="w-full flex items-center justify-between text-left cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0F9D58]" />
                  <span className="font-bold text-xs sm:text-sm text-stone-800">
                    Completed stops ({completedStops.length})
                  </span>
                </div>
                {showCompletedStops ? (
                  <ChevronUp className="w-4 h-4 text-stone-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-stone-400" />
                )}
              </button>

              {showCompletedStops && (
                <div className="pt-2 border-t border-stone-100 space-y-2.5">
                  {completedStops.map((stop) => (
                    <div
                      key={stop.stopNumber}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-stone-50 border border-stone-200/70 text-xs"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-5 h-5 rounded-full bg-emerald-100 text-[#0F9D58] flex items-center justify-center text-[10px] font-bold shrink-0">
                          {stop.stopNumber}
                        </span>
                        <span className="font-bold text-stone-900 truncate">{stop.experienceName}</span>
                      </div>
                      <span className="text-stone-500 text-[11px] shrink-0 font-medium">
                        Visited • {stop.departureTime}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* C. UPCOMING DESTINATIONS (Compact list - current stop not duplicated!) */}
          {upcomingStops.length > 0 && (
            <div className="space-y-3 font-sans">
              <h3 className="text-sm font-bold uppercase tracking-wider text-stone-500">
                Upcoming stops ({upcomingStops.length})
              </h3>

              <div className="space-y-2.5">
                {upcomingStops.map((stop) => (
                  <div
                    key={stop.stopNumber}
                    className="p-3.5 rounded-2xl bg-white border border-stone-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-stone-300 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-7 h-7 rounded-xl bg-stone-100 text-stone-700 flex items-center justify-center text-xs font-bold shrink-0">
                        {stop.stopNumber}
                      </div>
                      <div className="space-y-0.5 min-w-0">
                        <p className="font-extrabold text-stone-900 text-sm truncate">{stop.experienceName}</p>
                        <p className="text-xs text-stone-500 truncate">
                          {stop.area} • {stop.arrivalTime} – {stop.departureTime}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 self-end sm:self-auto shrink-0">
                      <span className="text-xs font-semibold text-stone-600">
                        PKR {stop.netCostPKR.toLocaleString()}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleOpenDestinationModal(stop.experienceId, stop)}
                        className="px-2.5 py-1.5 rounded-lg border border-stone-200 text-xs font-medium text-stone-600 hover:bg-stone-50 cursor-pointer"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Simplified Budget Tracker + Quick Help Card */}
        <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-20 font-sans">
          {/* Simplified Budget Tracker */}
          <div className="p-5 rounded-3xl bg-white border border-stone-200/90 shadow-2xs space-y-4">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <div className="flex items-center gap-2">
                <Coins className="w-4 h-4 text-[#0F9D58]" />
                <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider">
                  Budget
                </h3>
              </div>
              <span className="text-xs font-bold text-stone-500">
                Limit: PKR {budgetLimit.toLocaleString()}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold text-stone-400 uppercase">Spent</span>
                <p className="text-xl font-extrabold text-[#C25E38]">
                  PKR {actualSpentSoFar.toLocaleString()}
                </p>
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold text-stone-400 uppercase">Remaining</span>
                <p className={`text-xl font-extrabold ${remainingBudget > 0 ? 'text-[#0F9D58]' : 'text-stone-400'}`}>
                  PKR {remainingBudget.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="space-y-1.5">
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
              <p className="text-[11px] text-stone-500">
                {budgetPercentUsed}% used
              </p>
            </div>
          </div>

          {/* Change my plan quick action card */}
          <div className="p-5 rounded-3xl bg-[#FAF8F5] border border-stone-200/90 shadow-2xs space-y-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-amber-100 text-[#B45309] flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-stone-900">Change my plan</h3>
                <p className="text-xs text-stone-500">Adapt to rain, delays, or closures</p>
              </div>
            </div>

            {weatherData?.isRaining && (
              <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 text-xs flex items-center gap-2">
                <CloudRain className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Rain in Peshawar ({weatherData.temperatureC}°C).</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setIsReplanModalOpen(true);
                setReplanError(null);
              }}
              className="w-full py-2.5 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white font-bold text-xs sm:text-sm transition-all shadow-xs cursor-pointer flex items-center justify-center gap-2 active:scale-[0.99]"
            >
              <Sparkles className="w-4 h-4" />
              <span>Report a disruption</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4. DISRUPTION REPORTING MODAL */}
      {isReplanModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 font-sans animate-fadeIn">
          <div className="w-full max-w-lg rounded-3xl bg-white border border-stone-200 shadow-xl overflow-hidden space-y-5 p-6 relative max-h-[90vh] overflow-y-auto">
            <DevFestRainbowTrack className="absolute top-0 left-0 right-0" height="h-[3px]" />

            <div className="flex items-start justify-between gap-4 border-b border-stone-100 pb-3 pt-1">
              <div className="space-y-0.5">
                <h3 className="text-lg sm:text-xl font-bold text-stone-900 tracking-tight">
                  Change my plan
                </h3>
                <p className="text-xs text-stone-500">
                  Tell us what happened and Rawaan will adapt your remaining stops.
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
            <div className="space-y-2">
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wide">
                What happened?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  {
                    type: 'rain' as const,
                    label: 'Rain',
                    icon: CloudRain,
                    desc: 'Shift to indoor attractions'
                  },
                  {
                    type: 'venue_closure' as const,
                    label: 'A place is closed',
                    icon: ShieldAlert,
                    desc: 'Find a nearby open alternative'
                  },
                  {
                    type: 'traffic_congestion' as const,
                    label: 'Traffic or delays',
                    icon: Car,
                    desc: 'Re-time upcoming stops'
                  },
                  {
                    type: 'expired_offer' as const,
                    label: 'Offer unavailable',
                    icon: Tag,
                    desc: 'Re-calculate without discount'
                  },
                  {
                    type: 'combined_rain_and_closure' as const,
                    label: 'Multiple problems',
                    icon: AlertTriangle,
                    desc: 'Rain and a closed venue'
                  }
                ].map((sc) => {
                  const Icon = sc.icon;
                  const isSelected = disruptionType === sc.type;
                  return (
                    <button
                      key={sc.type}
                      type="button"
                      onClick={() => selectDisruptionPreset(sc.type)}
                      className={`p-3 rounded-xl text-left border transition-all cursor-pointer font-sans ${
                        isSelected
                          ? 'bg-blue-50/70 border-2 border-[#1A73E8] ring-2 ring-[#1A73E8]/20 shadow-xs'
                          : 'bg-white border-stone-200 hover:border-stone-300 hover:bg-stone-50/60'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <Icon className={`w-4 h-4 ${isSelected ? 'text-[#1A73E8]' : 'text-stone-500'}`} />
                        <span className="font-bold text-xs text-stone-900">{sc.label}</span>
                      </div>
                      <p className="text-[11px] text-stone-500 leading-tight">{sc.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Affected Destination Selector */}
            <div className="space-y-1.5">
              <label htmlFor="affected-stop-select" className="block text-xs font-bold text-stone-700">
                Which destination is affected?
              </label>
              <select
                id="affected-stop-select"
                value={selectedAffectedStopNumber}
                onChange={(e) => setSelectedAffectedStopNumber(parseInt(e.target.value, 10))}
                className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-stone-900 text-xs font-medium outline-none focus:border-[#1A73E8] focus:ring-2 focus:ring-[#1A73E8]/20"
              >
                {itinerary.stops.map((stop) => (
                  <option key={stop.stopNumber} value={stop.stopNumber}>
                    Stop {stop.stopNumber}: {stop.experienceName} ({stop.area})
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-stone-400">
                You can select any destination, not just your current stop.
              </p>
            </div>

            {/* Optional Note */}
            <div className="space-y-1.5">
              <label htmlFor="disruption-notes" className="block text-xs font-bold text-stone-700">
                Optional note:
              </label>
              <textarea
                id="disruption-notes"
                rows={2}
                value={disruptionNote}
                onChange={(e) => setDisruptionNote(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-stone-900 text-xs font-sans outline-none focus:border-[#1A73E8] focus:ring-2 focus:ring-[#1A73E8]/20"
                placeholder="Briefly describe the situation..."
              />
            </div>

            {/* Error Message */}
            {replanError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs space-y-1">
                <div className="flex items-center gap-2 font-bold">
                  <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>Unable to replan</span>
                </div>
                <p>{replanError}</p>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-stone-100">
              <button
                type="button"
                onClick={() => setIsReplanModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-stone-200 text-stone-700 text-xs font-semibold hover:bg-stone-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={replanning}
                onClick={handleTriggerReplan}
                className="px-5 py-2 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white font-bold text-xs transition-all shadow-xs cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {replanning ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Updating plan...</span>
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 text-white" />
                    <span>Update plan</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. RESET CONFIRMATION MODAL */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 font-sans animate-fadeIn">
          <div className="w-full max-w-sm rounded-3xl bg-white border border-stone-200 shadow-xl p-6 space-y-4 text-center">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-stone-900 font-sans">Reset your journey?</h3>
              <p className="text-xs text-stone-600 font-sans leading-relaxed">
                This will reset your visited stops and recorded spending back to the beginning.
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
                Yes, reset
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. REUSED DESTINATION DETAILS MODAL */}
      <DestinationModal
        experience={modalExperience}
        isOpen={Boolean(modalExperience)}
        onClose={() => setModalExperience(null)}
        isAlreadyAdded={true}
      />
    </div>
  );
};
