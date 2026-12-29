import React, { useState, useEffect, useMemo, useRef } from 'react';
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
  Info,
  MoreVertical,
  LogOut,
  Bus,
  Footprints,
  ExternalLink,
  Edit3
} from 'lucide-react';
import {
  Itinerary,
  GroupProfile,
  PlanRequest,
  ReplanRequest,
  ReplanResponse,
  DisruptionType,
  JourneySession,
  Experience,
  ItineraryStop
} from '../types';
import { AiAttributionBadge } from '../components/common/AiAttributionBadge';
import { getExperienceImageMeta } from '../utils/experienceImages';
import { DestinationModal } from '../components/common/DestinationModal';
import { getExperienceById, getExperienceByIdSync, getAllExperiences } from '../utils/experiences';
import { sanitizePlanTitle } from '../utils/friendlyCopy';

interface JourneyProps {
  journeySession?: JourneySession | null;
  currentItinerary?: Itinerary | null;
  groupProfile?: GroupProfile | null;
  planRequest?: PlanRequest | null;
  onPlanNewJourney: () => void;
  onUpdateJourneySession?: (updatedSession: JourneySession) => void;
  onResetJourneySession?: () => void;
  onEndJourney?: () => void;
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

function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h} hr`;
  return `${h} hr ${m} min`;
}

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

export const Journey: React.FC<JourneyProps> = ({
  journeySession,
  currentItinerary,
  groupProfile,
  planRequest,
  onPlanNewJourney,
  onUpdateJourneySession,
  onResetJourneySession,
  onEndJourney,
  onItineraryUpdate
}) => {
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
  const profile = groupProfile || planRequest?.groupProfile || DEFAULT_PROFILE;

  // Active current destination
  const isJourneyComplete = Boolean(itinerary && currentStopIndex >= itinerary.stops.length);
  const currentStop: ItineraryStop | undefined = itinerary?.stops[currentStopIndex];

  // Spending input for current stop
  const [spendInput, setSpendInput] = useState<string>('');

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

  // Prefetch experiences catalog on mount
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
  const [delayMinutes, setDelayMinutes] = useState<number>(0);
  const [unexpectedExpenseInput, setUnexpectedExpenseInput] = useState<string>('0');
  const [replanning, setReplanning] = useState<boolean>(false);
  const [replanError, setReplanError] = useState<string | null>(null);
  const [proposal, setProposal] = useState<ReplanResponse | null>(null);
  const [proposalSnapshot, setProposalSnapshot] = useState<{ stopIndex: number; spent: number } | null>(null);

  // Spend editing for completed stops
  const [editingSpendStopNumber, setEditingSpendStopNumber] = useState<number | null>(null);
  const [editingSpendValue, setEditingSpendValue] = useState<string>('');

  // Discreet Journey Management menu and action modals
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const [showRestartConfirm, setShowRestartConfirm] = useState<boolean>(false);
  const [showEndConfirm, setShowEndConfirm] = useState<boolean>(false);
  const [endedSummary, setEndedSummary] = useState<{
    visitedCount: number;
    totalSpent: number;
    totalStops: number;
    budgetLimit: number;
    title: string;
  } | null>(null);

  // Close menu on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen]);

  // Sync affected stop number default when replan modal opens
  useEffect(() => {
    if (currentStop) {
      setSelectedAffectedStopNumber(currentStop.stopNumber);
    } else if (itinerary && itinerary.stops.length > 0) {
      setSelectedAffectedStopNumber(itinerary.stops[0].stopNumber);
    }
  }, [currentStopIndex, isReplanModalOpen]);

  // Clear proposal if session changes
  useEffect(() => {
    setProposal(null);
    setProposalSnapshot(null);
    setReplanError(null);
  }, [session?.sessionId]);

  const selectDisruptionPreset = (type: DisruptionType) => {
    setDisruptionType(type);
    const affectedStop = itinerary?.stops.find((s) => s.stopNumber === selectedAffectedStopNumber) || currentStop;
    const name = affectedStop?.experienceName || 'Destination';
    switch (type) {
      case 'rain':
        setDisruptionNote('Sudden rain shower making outdoor market stalls and walking corridors difficult.');
        break;
      case 'venue_closure':
        setDisruptionNote(`${name} is closed.`);
        break;
      case 'traffic_congestion':
        setDisruptionNote('Heavy road traffic delay along main transit corridor.');
        break;
      case 'expired_offer':
        setDisruptionNote('Promotional partner discount was unavailable at venue ticket counter.');
        break;
      case 'combined_rain_and_closure':
        setDisruptionNote(`Heavy rain shower and ${name} is closed.`);
        break;
    }
  };

  // Complete current stop and record actual spending
  const handleCompleteCurrentStop = () => {
    if (!session || !currentStop) return;

    const enteredAmount = parseFloat(spendInput);
    const defaultLegCost = currentStop.netCostPKR + (currentStop.transitFromPrevious?.estimatedCostPKR || 0);
    const stopExpense = isNaN(enteredAmount) || enteredAmount < 0 ? defaultLegCost : enteredAmount;

    const updatedSpendings = {
      ...(session.stopSpendings || {}),
      [currentStop.stopNumber]: stopExpense
    };
    const newSpent = Object.values(updatedSpendings).reduce((sum, val) => sum + val, 0);
    const nextIndex = currentStopIndex + 1;

    const updatedSession: JourneySession = {
      ...session,
      currentStopIndex: nextIndex,
      actualSpentSoFar: newSpent,
      stopSpendings: updatedSpendings
    };

    if (onUpdateJourneySession) {
      onUpdateJourneySession(updatedSession);
    }
  };

  // Edit recorded spend for a completed stop
  const handleSaveEditedSpend = (stopNumber: number) => {
    if (!session) return;
    const parsed = parseFloat(editingSpendValue);
    if (isNaN(parsed) || parsed < 0) {
      setEditingSpendStopNumber(null);
      return;
    }
    const updatedSpendings = {
      ...(session.stopSpendings || {}),
      [stopNumber]: parsed
    };
    const newSpent = Object.values(updatedSpendings).reduce((sum, val) => sum + val, 0);
    const updatedSession: JourneySession = {
      ...session,
      actualSpentSoFar: newSpent,
      stopSpendings: updatedSpendings
    };
    if (onUpdateJourneySession) {
      onUpdateJourneySession(updatedSession);
    }
    setEditingSpendStopNumber(null);
  };

  // Trigger Adaptive Replanning preserving BRT preference and tracking closed destinations
  const handleTriggerReplan = async () => {
    if (!itinerary) return;
    setReplanning(true);
    setReplanError(null);

    const affectedStop =
      itinerary.stops.find((s) => s.stopNumber === selectedAffectedStopNumber) ||
      currentStop ||
      itinerary.stops[0];

    const effectiveAllowBrt = itinerary.allowBrt ?? planRequest?.allowBrt ?? true;

    // Track closed venue IDs persistently across the journey
    const currentClosed = new Set<string>(session?.closedExperienceIds || []);
    if (disruptionType === 'venue_closure' || disruptionType === 'combined_rain_and_closure') {
      currentClosed.add(affectedStop.experienceId);
    }
    const closedIdsList = Array.from(currentClosed);

    // Calculate effective current time accounting for any reported delay
    let effectiveCurrentTime = currentStop?.arrivalTime || affectedStop.arrivalTime || '10:00';
    const delay = parseInt(String(delayMinutes), 10);
    if (!isNaN(delay) && delay > 0) {
      const [hh, mm] = effectiveCurrentTime.split(':').map((v) => parseInt(v, 10));
      const totalMin = hh * 60 + mm + delay;
      const newH = Math.min(23, Math.floor(totalMin / 60));
      const newM = totalMin % 60;
      effectiveCurrentTime = `${String(newH).padStart(2, '0')}:${String(newM).padStart(2, '0')}`;
    }

    // Account for unexpected additional expense
    const extraExp = parseFloat(unexpectedExpenseInput);
    const effectiveSpentSoFar = actualSpentSoFar + (!isNaN(extraExp) && extraExp > 0 ? extraExp : 0);

    const replanRequest: ReplanRequest = {
      originalItinerary: itinerary,
      groupProfile: profile,
      allowBrt: effectiveAllowBrt,
      disruption: {
        type: disruptionType,
        description:
          disruptionNote.trim() ||
          (disruptionType === 'rain'
            ? 'Rain making outdoor activities difficult'
            : `${affectedStop.experienceName} is closed`),
        affectedStopNumber: affectedStop.stopNumber,
        affectedExperienceId: affectedStop.experienceId,
        affectedExperienceIds: closedIdsList,
        currentStopNumber: currentStopIndex + 1,
        completedStopCount: currentStopIndex,
        actualSpentSoFarPKR: effectiveSpentSoFar,
        currentTime: effectiveCurrentTime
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
      setProposalSnapshot({ stopIndex: currentStopIndex, spent: effectiveSpentSoFar });
      setIsReplanModalOpen(false);
      setReplanning(false);
    } catch (err: any) {
      console.error('Replanning call failed:', err);
      setReplanError('Network error connecting to replanning service. Please try again.');
      setReplanning(false);
    }
  };

  // Apply Revised Itinerary on User Approval (validating freshness)
  const handleAcceptProposal = () => {
    if (proposal && proposal.revisedItinerary && session) {
      // Reject stale proposals if progress or spending changed
      if (
        proposalSnapshot &&
        (proposalSnapshot.stopIndex !== currentStopIndex || proposalSnapshot.spent !== actualSpentSoFar)
      ) {
        setProposal(null);
        setProposalSnapshot(null);
        return;
      }

      // Maintain persistent closed destination IDs
      const persistentClosed = Array.from(
        new Set([
          ...(session.closedExperienceIds || []),
          ...(proposal.disruptionSummary.removedStops || []).map((s) => s.experienceId)
        ])
      );

      const updated: JourneySession = {
        ...session,
        itinerary: proposal.revisedItinerary,
        closedExperienceIds: persistentClosed
      };
      if (onUpdateJourneySession) {
        onUpdateJourneySession(updated);
      }
      if (onItineraryUpdate) {
        onItineraryUpdate(proposal.revisedItinerary);
      }
      setProposal(null);
      setProposalSnapshot(null);
    }
  };

  // Restart Journey confirmation
  const handleConfirmRestart = () => {
    setShowRestartConfirm(false);
    setIsMenuOpen(false);
    setProposal(null);
    setReplanError(null);
    if (onResetJourneySession) {
      onResetJourneySession();
    } else if (onUpdateJourneySession && session) {
      onUpdateJourneySession({
        ...session,
        currentStopIndex: 0,
        actualSpentSoFar: 0
      });
    }
  };

  // End Journey confirmation
  const handleConfirmEndJourney = () => {
    setShowEndConfirm(false);
    setIsMenuOpen(false);
    setProposal(null);
    setReplanError(null);

    if (itinerary) {
      setEndedSummary({
        visitedCount: currentStopIndex,
        totalSpent: actualSpentSoFar,
        totalStops: itinerary.stops.length,
        budgetLimit: profile.budgetLimitPKR || itinerary.budgetCeilingPKR || 8500,
        title: itinerary.title
      });
    }

    // Clear persistence so refreshing does not revive the active journey
    try {
      localStorage.removeItem('rawaan_journey_session');
      localStorage.removeItem('rawaan_selected_itinerary');
    } catch {}

    if (onEndJourney) {
      onEndJourney();
    }
  };

  // Spending calculations
  const budgetLimit = profile.budgetLimitPKR || itinerary?.budgetCeilingPKR || 8500;
  const remainingBudget = Math.max(0, budgetLimit - actualSpentSoFar);
  const budgetPercentUsed = Math.min(100, Math.round((actualSpentSoFar / budgetLimit) * 100));

  // Partition stops into completed and upcoming (current stop not duplicated!)
  const completedStops = useMemo(() => {
    if (!itinerary) return [];
    return itinerary.stops.slice(0, currentStopIndex);
  }, [itinerary, currentStopIndex]);

  const upcomingStops = useMemo(() => {
    if (!itinerary) return [];
    return itinerary.stops.slice(currentStopIndex + 1);
  }, [itinerary, currentStopIndex]);

  // If user just ended journey, display clean trip summary
  if (endedSummary) {
    return (
      <div className="py-12 sm:py-16 max-w-lg mx-auto font-sans px-4 animate-fadeIn">
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-stone-200/90 shadow-sm text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-[#0F9D58] flex items-center justify-center mx-auto shadow-2xs">
            <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 font-sans tracking-tight">
              Trip concluded
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm font-sans">
              You concluded your active journey for {sanitizePlanTitle(endedSummary.title)}.
            </p>
          </div>

          {/* Metrics summary */}
          <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-stone-50 border border-stone-200/70 text-left">
            <div className="space-y-0.5">
              <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wide">Destinations</span>
              <p className="text-lg font-bold text-stone-900">
                {endedSummary.visitedCount} of {endedSummary.totalStops} visited
              </p>
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wide">Total spent</span>
              <p className="text-lg font-bold text-[#C25E38]">
                PKR {endedSummary.totalSpent.toLocaleString()}
              </p>
            </div>
            <div className="col-span-2 pt-2 border-t border-stone-200/60 flex items-center justify-between text-xs text-stone-600">
              <span>Remaining budget</span>
              <span className="font-bold text-[#0F9D58]">
                PKR {Math.max(0, endedSummary.budgetLimit - endedSummary.totalSpent).toLocaleString()}
              </span>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                setEndedSummary(null);
                onPlanNewJourney();
              }}
              className="w-full sm:w-auto px-7 py-3 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white font-bold text-xs sm:text-sm transition-all shadow-xs cursor-pointer inline-flex items-center justify-center gap-2 font-sans"
            >
              <span>Plan another day</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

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
    <div className="space-y-6 font-sans pb-16">
      {/* 1. STANDARDIZED PAGE HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-gray-200/80">
        <div className="space-y-1 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-gray-950 font-sans">
            My journey
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-sans">
            {sanitizePlanTitle(itinerary.title)} • {itinerary.stops.length} stops
          </p>
        </div>

        {/* Discreet actions */}
        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={() => {
              setIsReplanModalOpen(true);
              setReplanError(null);
            }}
            className="px-4 py-2 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white font-bold text-xs transition-all shadow-2xs cursor-pointer inline-flex items-center gap-1.5 font-sans"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Change my plan</span>
          </button>

          {/* Three-dot Journey options menu */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="p-2 rounded-xl border border-gray-200 text-gray-500 hover:text-gray-800 hover:bg-gray-50 transition-colors cursor-pointer bg-white"
              title="Journey options"
              aria-label="Journey options"
            >
              <MoreVertical className="w-4 h-4" />
            </button>

            {isMenuOpen && (
              <div className="absolute right-0 mt-1.5 w-44 rounded-2xl bg-white border border-stone-200 shadow-lg py-1.5 z-30 font-sans text-xs animate-fadeIn">
                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    setShowRestartConfirm(true);
                  }}
                  className="w-full px-3.5 py-2 text-left text-stone-700 hover:bg-stone-50 hover:text-stone-900 flex items-center gap-2 cursor-pointer font-medium"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-stone-500" />
                  <span>Restart journey</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    setShowEndConfirm(true);
                  }}
                  className="w-full px-3.5 py-2 text-left text-rose-700 hover:bg-rose-50 flex items-center gap-2 cursor-pointer font-medium"
                >
                  <LogOut className="w-3.5 h-3.5 text-rose-600" />
                  <span>End journey</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 2. REVISED PLAN REVIEW CARD */}
      {proposal && proposal.revisedItinerary && (
        <div className="p-5 sm:p-6 rounded-3xl bg-white border-2 border-[#1A73E8] shadow-md space-y-4 relative overflow-hidden font-sans animate-fadeIn">
          {(() => {
            const isProposalStale = Boolean(
              proposalSnapshot &&
              (proposalSnapshot.stopIndex !== currentStopIndex || proposalSnapshot.spent !== actualSpentSoFar)
            );

            if (isProposalStale) {
              return (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center justify-between gap-3 font-sans">
                  <p className="leading-snug">
                    <strong className="font-bold">Plan update outdated: </strong>
                    Your journey progress or recorded spending changed since this update was calculated. Please request a new update.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setProposal(null);
                      setProposalSnapshot(null);
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold shrink-0 cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              );
            }

            const lastStop = proposal.revisedItinerary.stops[proposal.revisedItinerary.stops.length - 1];
            const revisedFinishTime = lastStop?.departureTime || 'End of schedule';
            const remainingBudgetAfterReplan = Math.max(
              0,
              budgetLimit - proposal.revisedItinerary.totalEstimatedCostPKR
            );

            return (
              <>
                <div className="flex items-start justify-between gap-4 border-b border-stone-100 pb-3">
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
                    type="button"
                    onClick={() => {
                      setProposal(null);
                      setProposalSnapshot(null);
                    }}
                    className="p-1.5 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
                    aria-label="Keep current plan"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Core Changes Comparison Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {proposal.disruptionSummary.removedStops && proposal.disruptionSummary.removedStops.length > 0 && (
                    <div className="p-3.5 rounded-2xl bg-rose-50/70 border border-rose-200/80 space-y-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-rose-800">
                        Removed destination
                      </span>
                      {proposal.disruptionSummary.removedStops.map((rem, i) => (
                        <div key={i} className="space-y-0.5">
                          <p className="font-extrabold text-stone-900 text-sm">{rem.experienceName}</p>
                          <p className="text-xs text-rose-700 font-medium">{rem.reason || 'Closed or affected by conditions'}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {proposal.disruptionSummary.replacementStops && proposal.disruptionSummary.replacementStops.length > 0 && (
                    <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-2">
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
                            <div className="w-14 h-12 rounded-xl overflow-hidden bg-stone-900 shrink-0 relative">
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
                  <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/80 space-y-1.5 text-xs font-sans">
                    <span className="font-bold text-stone-900">Upcoming schedule timing:</span>
                    <div className="space-y-1">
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

                {/* Budget & Timing Confirmation Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-sans">
                  <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/80 space-y-0.5">
                    <span className="text-stone-400 font-bold uppercase text-[10px]">Updated estimated cost</span>
                    <p className="font-bold text-stone-900 text-sm">
                      PKR {proposal.revisedItinerary.totalEstimatedCostPKR.toLocaleString()}
                    </p>
                    <p className="text-stone-500 text-[11px]">
                      Spent: PKR {actualSpentSoFar.toLocaleString()}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/80 space-y-0.5">
                    <span className="text-stone-400 font-bold uppercase text-[10px]">Remaining budget</span>
                    <p className="font-bold text-[#0F9D58] text-sm">
                      PKR {remainingBudgetAfterReplan.toLocaleString()}
                    </p>
                    <p className="text-stone-500 text-[11px]">Limit: PKR {budgetLimit.toLocaleString()}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/80 space-y-0.5">
                    <span className="text-stone-400 font-bold uppercase text-[10px]">Expected finishing time</span>
                    <p className="font-bold text-stone-900 text-sm">{revisedFinishTime}</p>
                    <p className="text-stone-500 text-[11px]">
                      {completedStops.length} visited stop(s) kept intact
                    </p>
                  </div>
                </div>

                <details className="text-xs text-stone-500 font-sans pt-1">
                  <summary className="cursor-pointer font-semibold text-stone-600 hover:text-stone-900 transition-colors inline-flex items-center gap-1">
                    <Info className="w-3.5 h-3.5" />
                    <span>Show validation & AI attribution</span>
                  </summary>
                  <div className="mt-2 p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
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

                <div className="flex flex-col sm:flex-row items-center justify-end gap-2.5 pt-2 border-t border-stone-100">
                  <button
                    type="button"
                    onClick={() => {
                      setProposal(null);
                      setProposalSnapshot(null);
                    }}
                    className="w-full sm:w-auto px-4 py-2 rounded-xl border border-stone-200 text-stone-700 text-xs font-semibold hover:bg-stone-50 transition-colors cursor-pointer font-sans"
                  >
                    Keep current plan
                  </button>
                  <button
                    type="button"
                    onClick={handleAcceptProposal}
                    className="w-full sm:w-auto px-5 py-2 rounded-xl bg-[#0F9D58] hover:bg-[#0D8A4D] text-white font-bold text-xs sm:text-sm transition-all shadow-xs cursor-pointer inline-flex items-center justify-center gap-2 font-sans"
                  >
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>Use updated plan</span>
                  </button>
                </div>
              </>
            );
          })()}
        </div>
      )}

      {/* 3. MAIN LAYOUT: Current Destination + Connected Timeline + Mobile-Accessible Budget */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column: Stops & Timeline */}
        <div className="lg:col-span-8 space-y-5">
          {/* A. CURRENT DESTINATION CARD (or Journey Complete) */}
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
                  type="button"
                  onClick={onPlanNewJourney}
                  className="px-6 py-2.5 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white font-bold text-xs sm:text-sm transition-all shadow-xs cursor-pointer inline-flex items-center gap-2 font-sans"
                >
                  <span>Plan another day</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setShowRestartConfirm(true)}
                  className="px-5 py-2.5 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-stone-700 font-semibold text-xs sm:text-sm transition-colors cursor-pointer font-sans"
                >
                  <span>Restart this journey</span>
                </button>
              </div>
            </div>
          ) : currentStop && currentImageMeta ? (
            /* COMPACT CURRENT DESTINATION CARD */
            <div className="rounded-2xl border-2 border-[#1A73E8]/60 bg-white shadow-xs p-4 sm:p-5 space-y-3.5 font-sans">
              {/* Header Tag */}
              <div className="flex items-center justify-between gap-2 border-b border-stone-100 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1A73E8] animate-pulse" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1A73E8] font-sans">
                    Current destination • Stop {currentStopIndex + 1} of {itinerary.stops.length}
                  </span>
                </div>
                <span className="text-xs text-stone-500 font-medium font-sans">
                  {currentStop.area}
                </span>
              </div>

              {/* Compact Destination Content */}
              <div className="flex flex-row gap-3.5 sm:gap-4 items-start">
                {/* Photo thumbnail */}
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden shrink-0 bg-stone-900 shadow-2xs">
                  <img
                    src={currentImageMeta.url}
                    alt={currentImageMeta.landmark}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-1 right-1 max-w-[90%] truncate px-1 py-0.5 rounded bg-black/60 backdrop-blur-xs text-[8px] text-white/80 font-sans">
                    {currentImageMeta.author}
                  </div>
                </div>

                {/* Details */}
                <div className="flex-1 space-y-2 min-w-0">
                  <h2 className="text-base sm:text-lg font-bold text-stone-900 tracking-tight leading-snug truncate font-sans">
                    {currentStop.experienceName}
                  </h2>

                  <div className="flex flex-wrap items-center gap-1.5 text-xs font-sans">
                    <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-stone-100 text-stone-800 font-medium">
                      <Clock className="w-3 h-3 text-stone-500" />
                      <span>{currentStop.arrivalTime} – {currentStop.departureTime}</span>
                    </div>
                    <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-stone-100 text-stone-800 font-medium">
                      <Coins className="w-3 h-3 text-[#0F9D58]" />
                      <span>Activity: PKR {currentStop.netCostPKR.toLocaleString()}</span>
                    </div>
                    {currentStop.transitFromPrevious && (
                      <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 text-blue-900 font-medium border border-blue-200/60">
                        {currentStop.transitFromPrevious.mode === 'brt' ? (
                          <Bus className="w-3 h-3 text-[#0F9D58]" />
                        ) : currentStop.transitFromPrevious.mode === 'walking' ? (
                          <Footprints className="w-3 h-3 text-stone-500" />
                        ) : (
                          <Car className="w-3 h-3 text-[#1A73E8]" />
                        )}
                        <span>
                          {getShortTransportLabel(currentStop.transitFromPrevious.mode, currentStop.transitFromPrevious.modeName)}
                          {currentStop.transitFromPrevious.estimatedCostPKR > 0
                            ? ` (PKR ${currentStop.transitFromPrevious.estimatedCostPKR.toLocaleString()})`
                            : ' (Free)'}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleOpenDestinationModal(currentStop.experienceId, currentStop)}
                      className="text-xs font-semibold text-[#1A73E8] hover:underline inline-flex items-center gap-1 cursor-pointer font-sans"
                    >
                      <span>View details & map</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>

                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(currentStop.experienceName + ', Peshawar')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-stone-600 hover:text-[#1A73E8] hover:underline inline-flex items-center gap-1 cursor-pointer font-sans"
                      title="Open turn-by-turn directions in Google Maps"
                    >
                      <span>Directions (Google Maps)</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Spending Input & Visited Action Bar */}
              <div className="pt-3 border-t border-stone-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-stone-50/80 p-3 rounded-xl">
                <div className="space-y-1">
                  <label htmlFor="spend-input" className="block text-xs font-bold text-stone-700 font-sans">
                    Record spending for this stop (PKR):
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="spend-input"
                      type="number"
                      min="0"
                      step="50"
                      value={spendInput}
                      onChange={(e) => setSpendInput(e.target.value)}
                      className="w-28 px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white text-stone-900 font-bold text-xs sm:text-sm outline-none focus:border-[#1A73E8] focus:ring-2 focus:ring-[#1A73E8]/20 font-sans"
                      placeholder="0"
                    />
                    <span className="text-[11px] text-stone-500 font-sans">
                      Est. PKR {(currentStop.netCostPKR + (currentStop.transitFromPrevious?.estimatedCostPKR || 0)).toLocaleString()}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCompleteCurrentStop}
                  className="px-4 py-2.5 rounded-xl bg-[#0F9D58] hover:bg-[#0D8A4D] text-white font-bold text-xs sm:text-sm transition-all shadow-xs hover:shadow-sm cursor-pointer inline-flex items-center justify-center gap-1.5 font-sans shrink-0 active:scale-[0.99]"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>Mark visited & continue</span>
                </button>
              </div>
            </div>
          ) : null}

          {/* B. COMPLETED DESTINATIONS (Collapsible) */}
          {completedStops.length > 0 && (
            <div className="rounded-xl border border-stone-200/90 bg-white p-3.5 space-y-2.5 font-sans shadow-2xs">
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
                <div className="pt-2 border-t border-stone-100 space-y-2">
                  {completedStops.map((stop) => {
                    const stopSpend =
                      session?.stopSpendings?.[stop.stopNumber] ??
                      (stop.netCostPKR + (stop.transitFromPrevious?.estimatedCostPKR || 0));
                    const isEditingThisSpend = editingSpendStopNumber === stop.stopNumber;

                    return (
                      <div
                        key={stop.stopNumber}
                        onClick={() => handleOpenDestinationModal(stop.experienceId, stop)}
                        className="flex items-center justify-between p-2 rounded-lg bg-stone-50 border border-stone-200/70 text-xs cursor-pointer hover:bg-stone-100 transition-colors gap-2"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="w-5 h-5 rounded-full bg-emerald-100 text-[#0F9D58] flex items-center justify-center text-[10px] font-bold shrink-0">
                            {stop.stopNumber}
                          </span>
                          <span className="font-bold text-stone-900 truncate">{stop.experienceName}</span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-stone-500 text-[11px] font-medium hidden sm:inline">
                            Visited • {stop.departureTime}
                          </span>

                          {isEditingThisSpend ? (
                            <div
                              className="flex items-center gap-1"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <input
                                type="number"
                                min="0"
                                value={editingSpendValue}
                                onChange={(e) => setEditingSpendValue(e.target.value)}
                                className="w-16 px-1.5 py-0.5 rounded border border-stone-300 bg-white text-xs font-bold outline-none focus:border-[#1A73E8]"
                              />
                              <button
                                type="button"
                                onClick={() => handleSaveEditedSpend(stop.stopNumber)}
                                className="px-1.5 py-0.5 bg-[#0F9D58] hover:bg-[#0D8A4D] text-white rounded text-[10px] font-bold cursor-pointer"
                              >
                                Save
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingSpendStopNumber(null)}
                                className="p-0.5 text-stone-400 hover:text-stone-600 cursor-pointer"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          ) : (
                            <div
                              className="flex items-center gap-1 bg-white px-2 py-0.5 rounded border border-stone-200"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <span className="text-stone-700 text-[11px] font-bold">
                                PKR {stopSpend.toLocaleString()}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingSpendStopNumber(stop.stopNumber);
                                  setEditingSpendValue(String(stopSpend));
                                }}
                                className="text-stone-400 hover:text-[#1A73E8] p-0.5 cursor-pointer"
                                title="Edit recorded expense"
                              >
                                <Edit3 className="w-3 h-3" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* C. UPCOMING DESTINATIONS — CONNECTED TIMELINE */}
          {upcomingStops.length > 0 && (
            <div className="space-y-2 font-sans pt-1">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                Upcoming stops ({upcomingStops.length})
              </h3>

              <div className="space-y-0">
                {upcomingStops.map((stop, idx) => {
                  const stopImageMeta = getExperienceImageMeta({
                    id: stop.experienceId,
                    name: stop.experienceName,
                    category: stop.category
                  });
                  const transit = stop.transitFromPrevious;
                  const isLast = idx === upcomingStops.length - 1;

                  return (
                    <div key={stop.stopNumber} className="relative">
                      {/* Subtle vertical transit connector */}
                      {transit && (
                        <div className="relative pl-7 py-2">
                          <div className="absolute left-[13px] top-0 bottom-0 w-0.5 bg-stone-200" />
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-stone-50 border border-stone-200/80 text-stone-600 text-[11px] font-medium">
                            {transit.mode === 'brt' ? (
                              <Bus className="w-3 h-3 text-[#0F9D58]" />
                            ) : transit.mode === 'walking' ? (
                              <Footprints className="w-3 h-3 text-stone-500" />
                            ) : (
                              <Car className="w-3 h-3 text-[#1A73E8]" />
                            )}
                            <span className="font-semibold text-stone-800">
                              {getShortTransportLabel(transit.mode, transit.modeName)}
                            </span>
                            <span className="text-stone-300">•</span>
                            <span>{formatDuration(transit.durationMinutes)}</span>
                            <span className="text-stone-300">•</span>
                            {transit.estimatedCostPKR > 0 ? (
                              <span className="font-semibold text-stone-800">
                                PKR {transit.estimatedCostPKR.toLocaleString()}
                              </span>
                            ) : (
                              <span className="text-emerald-700 font-semibold">Free</span>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Connected Stop Row */}
                      <div className="relative pl-7 pb-2.5">
                        {!isLast && (
                          <div className="absolute left-[13px] top-4 bottom-0 w-0.5 bg-stone-200" />
                        )}
                        <div className="absolute left-0 top-3 w-6 h-6 rounded-full bg-white border-2 border-stone-300 text-stone-600 flex items-center justify-center text-[10px] font-bold shadow-2xs">
                          {stop.stopNumber}
                        </div>

                        {/* Tappable destination row */}
                        <div
                          role="button"
                          tabIndex={0}
                          onClick={() => handleOpenDestinationModal(stop.experienceId, stop)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              handleOpenDestinationModal(stop.experienceId, stop);
                            }
                          }}
                          className="p-2.5 sm:p-3 rounded-xl bg-white border border-stone-200/80 hover:border-stone-300 hover:bg-stone-50/80 transition-all cursor-pointer flex items-center justify-between gap-3 shadow-2xs group"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-stone-100">
                              <img
                                src={stopImageMeta.url}
                                alt={stopImageMeta.landmark}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                                loading="lazy"
                              />
                            </div>
                            <div className="space-y-0.5 min-w-0">
                              <p className="font-bold text-stone-900 text-sm truncate group-hover:text-[#1A73E8] transition-colors">
                                {stop.experienceName}
                              </p>
                              <p className="text-xs text-stone-500 truncate">
                                {stop.area} • {stop.arrivalTime} – {stop.departureTime}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-xs font-semibold text-stone-700">
                              PKR {stop.netCostPKR.toLocaleString()}
                            </span>
                            <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-[#1A73E8] group-hover:translate-x-0.5 transition-all" />
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Compact Budget Tracker (easily accessible on mobile via order-first) */}
        <div className="lg:col-span-4 order-first lg:order-last space-y-4 lg:sticky lg:top-20 font-sans">
          <div className="p-4 rounded-2xl bg-white border border-stone-200/90 shadow-2xs space-y-3">
            <div className="flex items-center justify-between border-b border-stone-100 pb-2.5">
              <div className="flex items-center gap-1.5">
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
                <p className="text-lg sm:text-xl font-extrabold text-[#C25E38]">
                  PKR {actualSpentSoFar.toLocaleString()}
                </p>
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold text-stone-400 uppercase">Remaining</span>
                <p className={`text-lg sm:text-xl font-extrabold ${remainingBudget > 0 ? 'text-[#0F9D58]' : 'text-stone-400'}`}>
                  PKR {remainingBudget.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="space-y-1">
              <div className="w-full h-1.5 rounded-full bg-stone-100 overflow-hidden">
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
              <p className="text-[10px] text-stone-500 text-right">
                {budgetPercentUsed}% used
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 4. DISRUPTION REPORTING MODAL */}
      {isReplanModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 font-sans animate-fadeIn">
          <div className="w-full max-w-lg rounded-3xl bg-white border border-stone-200 shadow-xl overflow-hidden space-y-4 p-5 sm:p-6 relative max-h-[90vh] overflow-y-auto custom-scrollbar">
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
                type="button"
                onClick={() => setIsReplanModalOpen(false)}
                className="p-1.5 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Presets */}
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
                  },
                  {
                    type: 'venue_closure' as const,
                    label: 'Skip or replace stop',
                    icon: RefreshCw,
                    desc: 'Swap with another place'
                  }
                ].map((sc) => {
                  const Icon = sc.icon;
                  const isSelected = disruptionType === sc.type;
                  return (
                    <button
                      key={sc.type}
                      type="button"
                      onClick={() => selectDisruptionPreset(sc.type)}
                      className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer font-sans ${
                        isSelected
                          ? 'bg-blue-50/70 border-2 border-[#1A73E8] ring-2 ring-[#1A73E8]/20 shadow-xs'
                          : 'bg-white border-stone-200 hover:border-stone-300 hover:bg-stone-50/60'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-0.5">
                        <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-[#1A73E8]' : 'text-stone-500'}`} />
                        <span className="font-bold text-xs text-stone-900">{sc.label}</span>
                      </div>
                      <p className="text-[11px] text-stone-500 leading-tight">{sc.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Affected Destination Selector */}
            <div className="space-y-1">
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
            </div>

            {/* Delay & Extra Expense Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="delay-minutes-input" className="block text-xs font-bold text-stone-700">
                  Delay duration (minutes):
                </label>
                <div className="relative">
                  <input
                    id="delay-minutes-input"
                    type="number"
                    min="0"
                    max="300"
                    step="5"
                    value={delayMinutes || ''}
                    onChange={(e) => setDelayMinutes(Math.max(0, parseInt(e.target.value, 10) || 0))}
                    placeholder="0"
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-stone-900 text-xs font-medium outline-none focus:border-[#1A73E8] focus:ring-2 focus:ring-[#1A73E8]/20"
                  />
                  <span className="absolute right-3 top-2 text-[11px] font-semibold text-stone-400">
                    min
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="extra-expense-input" className="block text-xs font-bold text-stone-700">
                  Extra unexpected spending:
                </label>
                <div className="relative">
                  <input
                    id="extra-expense-input"
                    type="number"
                    min="0"
                    step="50"
                    value={unexpectedExpenseInput === '0' ? '' : unexpectedExpenseInput}
                    onChange={(e) => setUnexpectedExpenseInput(e.target.value)}
                    placeholder="0"
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-stone-900 text-xs font-medium outline-none focus:border-[#1A73E8] focus:ring-2 focus:ring-[#1A73E8]/20"
                  />
                  <span className="absolute right-3 top-2 text-[11px] font-semibold text-stone-400">
                    PKR
                  </span>
                </div>
              </div>
            </div>

            {/* Optional Note */}
            <div className="space-y-1">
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
                <div className="flex items-center gap-1.5 font-bold">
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

      {/* 5. RESTART CONFIRMATION MODAL */}
      {showRestartConfirm && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 font-sans animate-fadeIn">
          <div className="w-full max-w-sm rounded-3xl bg-white border border-stone-200 shadow-xl p-6 space-y-4 text-center">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-stone-900 font-sans">Restart journey?</h3>
              <p className="text-xs text-stone-600 font-sans leading-relaxed">
                This will reset your visited destinations and recorded spending back to the start while keeping your plan intact.
              </p>
            </div>
            <div className="flex items-center justify-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowRestartConfirm(false)}
                className="px-4 py-2 rounded-xl border border-stone-200 text-stone-700 text-xs font-semibold hover:bg-stone-50 cursor-pointer font-sans"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmRestart}
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold cursor-pointer transition-colors shadow-2xs font-sans"
              >
                Yes, restart
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. END JOURNEY CONFIRMATION MODAL */}
      {showEndConfirm && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 font-sans animate-fadeIn">
          <div className="w-full max-w-sm rounded-3xl bg-white border border-stone-200 shadow-xl p-6 space-y-4 text-center">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <LogOut className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-stone-900 font-sans">End active journey?</h3>
              <p className="text-xs text-stone-600 font-sans leading-relaxed">
                This will conclude your active trip and show your final day summary. You can then plan another day across Peshawar.
              </p>
            </div>
            <div className="flex items-center justify-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowEndConfirm(false)}
                className="px-4 py-2 rounded-xl border border-stone-200 text-stone-700 text-xs font-semibold hover:bg-stone-50 cursor-pointer font-sans"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmEndJourney}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer transition-colors shadow-2xs font-sans"
              >
                Yes, end journey
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 7. REUSED DESTINATION DETAILS MODAL */}
      <DestinationModal
        experience={modalExperience}
        isOpen={Boolean(modalExperience)}
        onClose={() => setModalExperience(null)}
        isAlreadyAdded={true}
      />
    </div>
  );
};
