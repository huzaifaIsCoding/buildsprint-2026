import React, { useState, useEffect } from 'react';
import {
  Users,
  Coins,
  Clock,
  Calendar,
  Sparkles,
  Accessibility,
  Bus,
  Check,
  AlertTriangle,
  ArrowRight,
  Pin,
  Landmark,
  UtensilsCrossed,
  ShoppingBag,
  Trees,
  Coffee,
  Minus,
  Plus,
  X,
  Compass,
  Loader2
} from 'lucide-react';
import { GroupProfile, PlanRequest, PlanResponse, ExperienceCategory, Experience } from '../types';
import { WeatherBadge } from '../components/common/WeatherBadge';

interface PlanProps {
  onPlanComplete: (response: PlanResponse, request: PlanRequest) => void;
  preselectedCategory?: ExperienceCategory;
  pinnedExperience?: Experience | null;
  onClearPinnedExperience?: () => void;
  selectedExperiences?: Experience[];
  onToggleSelectExperience?: (experience: Experience) => void;
  onClearSelectedExperiences?: () => void;
  onNavigateToExplore?: () => void;
  initialPlanRequest?: PlanRequest | null;
}

interface InterestConfig {
  id: ExperienceCategory;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  desc: string;
  activeClass: string;
  inactiveClass: string;
  iconBgActive: string;
  iconBgInactive: string;
  badgeClass: string;
}

const INTERESTS: InterestConfig[] = [
  {
    id: 'heritage',
    label: 'Heritage',
    icon: Landmark,
    desc: 'Historic sites, havelis & gates',
    activeClass: 'bg-amber-50/90 border-amber-400 text-amber-950 shadow-xs ring-2 ring-amber-400/40',
    inactiveClass: 'bg-white border-stone-200/90 text-stone-800 hover:border-amber-300 hover:bg-stone-50/50',
    iconBgActive: 'bg-[#FBBC04] text-stone-900',
    iconBgInactive: 'bg-amber-50 text-amber-700 border border-amber-200/60',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-300/60'
  },
  {
    id: 'food',
    label: 'Food & Dining',
    icon: UtensilsCrossed,
    desc: 'Shinwari karahi & chapli kabab',
    activeClass: 'bg-red-50/90 border-red-400 text-red-950 shadow-xs ring-2 ring-red-400/40',
    inactiveClass: 'bg-white border-stone-200/90 text-stone-800 hover:border-red-300 hover:bg-stone-50/50',
    iconBgActive: 'bg-[#EA4335] text-white',
    iconBgInactive: 'bg-red-50 text-red-700 border border-red-200/60',
    badgeClass: 'bg-red-100 text-red-900 border-red-300/60'
  },
  {
    id: 'craft',
    label: 'Bazaars & Craft',
    icon: ShoppingBag,
    desc: 'Handmade chappals & brassware',
    activeClass: 'bg-blue-50/90 border-blue-400 text-blue-950 shadow-xs ring-2 ring-blue-400/40',
    inactiveClass: 'bg-white border-stone-200/90 text-stone-800 hover:border-blue-300 hover:bg-stone-50/50',
    iconBgActive: 'bg-[#1A73E8] text-white',
    iconBgInactive: 'bg-blue-50 text-blue-700 border border-blue-200/60',
    badgeClass: 'bg-blue-100 text-blue-900 border-blue-300/60'
  },
  {
    id: 'nature',
    label: 'Nature & Parks',
    icon: Trees,
    desc: 'Lakes, gardens & open vistas',
    activeClass: 'bg-emerald-50/90 border-emerald-400 text-emerald-950 shadow-xs ring-2 ring-emerald-400/40',
    inactiveClass: 'bg-white border-stone-200/90 text-stone-800 hover:border-emerald-300 hover:bg-stone-50/50',
    iconBgActive: 'bg-[#0F9D58] text-white',
    iconBgInactive: 'bg-emerald-50 text-emerald-700 border border-emerald-200/60',
    badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-300/60'
  },
  {
    id: 'social',
    label: 'Chai & Baithak',
    icon: Coffee,
    desc: 'Traditional green tea & stalls',
    activeClass: 'bg-orange-50/90 border-orange-400 text-orange-950 shadow-xs ring-2 ring-orange-400/40',
    inactiveClass: 'bg-white border-stone-200/90 text-stone-800 hover:border-orange-300 hover:bg-stone-50/50',
    iconBgActive: 'bg-orange-500 text-white',
    iconBgInactive: 'bg-orange-50 text-orange-700 border border-orange-200/60',
    badgeClass: 'bg-orange-100 text-orange-900 border-orange-300/60'
  },
  {
    id: 'recreation',
    label: 'Family Fun',
    icon: Sparkles,
    desc: 'Parks, play areas & rides',
    activeClass: 'bg-purple-50/90 border-purple-400 text-purple-950 shadow-xs ring-2 ring-purple-400/40',
    inactiveClass: 'bg-white border-stone-200/90 text-stone-800 hover:border-purple-300 hover:bg-stone-50/50',
    iconBgActive: 'bg-purple-600 text-white',
    iconBgInactive: 'bg-purple-50 text-purple-700 border border-purple-200/60',
    badgeClass: 'bg-purple-100 text-purple-900 border-purple-300/60'
  }
];

const QUICK_BUDGETS = [5000, 7500, 10000, 15000, 22000];

export const Plan: React.FC<PlanProps> = ({
  onPlanComplete,
  preselectedCategory,
  pinnedExperience,
  onClearPinnedExperience,
  selectedExperiences = [],
  onToggleSelectExperience,
  onClearSelectedExperiences,
  onNavigateToExplore,
  initialPlanRequest
}) => {
  // Group Composition - Restore from previous plan request if available
  const [adults, setAdults] = useState<number>(initialPlanRequest?.groupProfile?.adults ?? 2);
  const [children, setChildren] = useState<number>(initialPlanRequest?.groupProfile?.children ?? 1);
  const [seniors, setSeniors] = useState<number>(initialPlanRequest?.groupProfile?.seniors ?? 0);
  const [mobilityConstraint, setMobilityConstraint] = useState<boolean>(
    initialPlanRequest?.groupProfile?.mobilityConstraint ?? false
  );

  // Interests
  const [selectedInterests, setSelectedInterests] = useState<ExperienceCategory[]>(() => {
    if (initialPlanRequest?.groupProfile?.interests && initialPlanRequest.groupProfile.interests.length > 0) {
      return initialPlanRequest.groupProfile.interests;
    }
    return preselectedCategory ? [preselectedCategory, 'food'] : ['heritage', 'food'];
  });

  // Budget
  const [budgetLimitPKR, setBudgetLimitPKR] = useState<number>(
    initialPlanRequest?.groupProfile?.budgetLimitPKR ?? 7500
  );

  // Timing & Date
  const [visitDate, setVisitDate] = useState<string>(() => {
    if (initialPlanRequest?.groupProfile?.plannedVisitDate) {
      return initialPlanRequest.groupProfile.plannedVisitDate;
    }
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [startTime, setStartTime] = useState<string>(
    initialPlanRequest?.groupProfile?.startTime ?? '09:30'
  );
  const [endTime, setEndTime] = useState<string>(
    initialPlanRequest?.groupProfile?.endTime ?? '18:00'
  );

  // Transit & Theme
  const [allowBrt, setAllowBrt] = useState<boolean>(initialPlanRequest?.allowBrt ?? true);
  const [preferredTheme, setPreferredTheme] = useState<'heritage' | 'food' | 'balanced'>(
    initialPlanRequest?.preferredTheme ?? 'balanced'
  );

  // Execution states
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [errorType, setErrorType] = useState<'budget' | 'network' | 'validation' | null>(null);

  // Handle preselected category changes safely (only if not restoring from a saved request)
  useEffect(() => {
    if (preselectedCategory && !initialPlanRequest) {
      if (preselectedCategory === 'social') {
        setAdults(2);
        setChildren(0);
        setSeniors(0);
        setSelectedInterests(['social', 'food']);
        setPreferredTheme('food');
        setBudgetLimitPKR(6000);
      } else if (preselectedCategory === 'recreation') {
        setAdults(2);
        setChildren(2);
        setSeniors(1);
        setSelectedInterests(['recreation', 'nature', 'food']);
        setPreferredTheme('balanced');
        setBudgetLimitPKR(9500);
      } else if (preselectedCategory === 'food') {
        setAdults(2);
        setChildren(0);
        setSeniors(0);
        setSelectedInterests(['food', 'social']);
        setPreferredTheme('food');
        setBudgetLimitPKR(6500);
      } else if (preselectedCategory === 'heritage') {
        setAdults(2);
        setChildren(1);
        setSeniors(1);
        setSelectedInterests(['heritage', 'craft']);
        setPreferredTheme('heritage');
        setBudgetLimitPKR(8000);
      } else if (preselectedCategory === 'nature') {
        setAdults(2);
        setChildren(1);
        setSeniors(0);
        setSelectedInterests(['nature', 'social']);
        setPreferredTheme('balanced');
        setBudgetLimitPKR(7000);
      } else {
        setSelectedInterests([preselectedCategory]);
        setPreferredTheme('balanced');
      }
    }
  }, [preselectedCategory]);

  // Helper to determine day of week
  const getDayOfWeek = (dateString: string): GroupProfile['dayOfWeek'] => {
    const days: GroupProfile['dayOfWeek'][] = [
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday'
    ];
    const d = new Date(dateString + 'T12:00:00');
    const dayNum = isNaN(d.getDay()) ? 1 : d.getDay();
    return days[dayNum];
  };

  const getFormattedDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr + 'T12:00:00');
      return isNaN(d.getTime())
        ? dateStr
        : d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  const calculateDuration = (start: string, end: string): string => {
    const [sH, sM] = start.split(':').map(Number);
    const [eH, eM] = end.split(':').map(Number);
    const totalM = (eH * 60 + eM) - (sH * 60 + sM);
    if (isNaN(totalM) || totalM <= 0) return 'Flexible timing';
    const hrs = Math.floor(totalM / 60);
    const mins = totalM % 60;
    return mins > 0 ? `${hrs}h ${mins}m` : `${hrs} hrs`;
  };

  const toggleInterest = (id: ExperienceCategory) => {
    if (selectedInterests.includes(id)) {
      if (selectedInterests.length > 1) {
        setSelectedInterests(selectedInterests.filter((item) => item !== id));
      }
    } else {
      setSelectedInterests([...selectedInterests, id]);
    }
  };

  const handleGeneratePlan = async () => {
    setErrorMsg(null);
    setErrorType(null);

    const totalTravelers = adults + children + seniors;
    if (totalTravelers <= 0) {
      setErrorMsg('Please specify at least 1 traveler in your group.');
      setErrorType('validation');
      return;
    }

    if (!budgetLimitPKR || budgetLimitPKR < 2000) {
      setErrorMsg('Please enter a budget of at least PKR 2,000 to cover meals and admissions.');
      setErrorType('budget');
      return;
    }

    if (!visitDate) {
      setErrorMsg('Please choose a visit date for your trip.');
      setErrorType('validation');
      return;
    }

    const todayStr = new Date().toISOString().split('T')[0];
    if (visitDate < todayStr) {
      setErrorMsg('Please choose today or an upcoming date for your trip.');
      setErrorType('validation');
      return;
    }

    if (!startTime || !endTime) {
      setErrorMsg('Please select both departure and return times.');
      setErrorType('validation');
      return;
    }

    const [sH, sM] = startTime.split(':').map(Number);
    const [eH, eM] = endTime.split(':').map(Number);
    const totalMinutes = (eH * 60 + eM) - (sH * 60 + sM);
    if (totalMinutes <= 0) {
      setErrorMsg('Return time must be later than departure time.');
      setErrorType('validation');
      return;
    }

    if (totalMinutes < 120) {
      setErrorMsg('Please allow at least 2 hours for your day trip to explore destinations comfortably.');
      setErrorType('validation');
      return;
    }

    if (selectedInterests.length === 0) {
      setErrorMsg('Please select at least one interest to help us plan your day.');
      setErrorType('validation');
      return;
    }

    setLoading(true);

    const dayOfWeek = getDayOfWeek(visitDate);

    const planRequest: PlanRequest = {
      groupProfile: {
        adults,
        children,
        seniors,
        mobilityConstraint,
        interests: selectedInterests,
        budgetLimitPKR,
        startTime,
        endTime,
        dayOfWeek,
        plannedVisitDate: visitDate
      },
      preferredTheme,
      allowBrt,
      mustIncludeExperienceId: pinnedExperience?.id,
      selectedExperienceIds: selectedExperiences.map((e) => e.id)
    };

    try {
      const res = await fetch('/api/plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(planRequest)
      });

      const data = await res.json();

      if (!res.ok) {
        const msg = data.message || data.error || 'The system could not generate an itinerary with these constraints.';
        setErrorMsg(msg);
        const isBudget = msg.toLowerCase().includes('budget') || msg.toLowerCase().includes('pkr') || msg.toLowerCase().includes('cost');
        setErrorType(isBudget ? 'budget' : 'validation');
        setLoading(false);
        return;
      }

      onPlanComplete(data as PlanResponse, planRequest);
    } catch (err: any) {
      console.error('Plan generation failed:', err);
      setErrorMsg('Unable to connect to the planning service. Please ensure the server is running and try again.');
      setErrorType('network');
      setLoading(false);
    }
  };

  const totalPeople = adults + children + seniors;
  const isFriday = getDayOfWeek(visitDate) === 'Friday';
  const perPersonEstimate = Math.round(budgetLimitPKR / Math.max(1, totalPeople));
  const durationText = calculateDuration(startTime, endTime);
  const formattedVisitDate = getFormattedDate(visitDate);

  const themeLabelMap = {
    balanced: 'Balanced Pacing',
    heritage: 'Heritage First',
    food: 'Culinary Focus'
  };

  return (
    <div className="space-y-8 sm:space-y-10 pb-24 lg:pb-12 font-sans">
      {/* Standardized Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-gray-200/80">
        <div className="space-y-1.5 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-gray-950 font-sans">
            Plan your day
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-sans">
            Tell us about your group, budget, and timing. We'll pick the right spots, verify opening hours, and build your schedule.
          </p>
        </div>
        {/* Trip-date forecast badge (only renders when a future trip date is selected) */}
        <WeatherBadge mode="pill" targetDate={visitDate} />
      </div>

      {/* Selected Destinations Section (from Explore or Pinned) */}
      {selectedExperiences && selectedExperiences.length > 0 && (
        <div className="p-4 sm:p-5 rounded-2xl bg-blue-50/70 border border-blue-200/90 text-stone-900 flex flex-col gap-3 shadow-2xs animate-fadeIn max-w-5xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1A73E8] bg-blue-100 px-2.5 py-1 rounded-md">
                Selected Destinations ({selectedExperiences.length})
              </span>
              <span className="text-xs text-stone-600 hidden sm:inline">
                Included in your itinerary in optimal travel order
              </span>
            </div>
            <div className="flex items-center gap-2">
              {onNavigateToExplore && (
                <button
                  type="button"
                  onClick={onNavigateToExplore}
                  className="text-xs font-semibold text-[#1A73E8] hover:underline cursor-pointer flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add more</span>
                </button>
              )}
              {onClearSelectedExperiences && (
                <button
                  type="button"
                  onClick={onClearSelectedExperiences}
                  className="text-xs font-medium text-stone-500 hover:text-stone-800 cursor-pointer ml-2"
                >
                  Clear all
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {selectedExperiences.map((exp) => (
              <span
                key={exp.id}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-blue-200 text-xs font-medium text-stone-800 shadow-2xs"
              >
                <span>{exp.name}</span>
                {onToggleSelectExperience && (
                  <button
                    type="button"
                    onClick={() => onToggleSelectExperience(exp)}
                    className="p-0.5 rounded-full hover:bg-stone-100 text-stone-400 hover:text-stone-700 cursor-pointer"
                    aria-label={`Remove ${exp.name}`}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Pinned Anchor Landmark Banner (legacy compatibility) */}
      {pinnedExperience && (!selectedExperiences || !selectedExperiences.some((e) => e.id === pinnedExperience.id)) && (
        <div className="p-4 sm:p-5 rounded-2xl bg-[#FEF7E0] border border-[#FBBC04]/70 text-[#202124] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs animate-fadeIn max-w-5xl mx-auto">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#FBBC04] text-stone-900 flex items-center justify-center shrink-0 shadow-xs">
              <Pin className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-900 bg-amber-200/80 px-2 py-0.5 rounded-md">
                  Starting Spot
                </span>
                <span className="text-xs text-amber-800 font-semibold">{pinnedExperience.location.area}</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-stone-950 flex items-baseline gap-2">
                <span>{pinnedExperience.name}</span>
              </h3>
              <p className="text-xs text-stone-700">
                Your itinerary will begin around this destination.
              </p>
            </div>
          </div>
          {onClearPinnedExperience && (
            <button
              type="button"
              onClick={onClearPinnedExperience}
              className="px-3.5 py-1.5 rounded-xl border border-amber-400/80 bg-white hover:bg-amber-100/80 text-amber-950 text-xs font-bold transition-colors cursor-pointer shrink-0 shadow-2xs flex items-center gap-1.5"
            >
              <X className="w-3.5 h-3.5" />
              <span>Remove</span>
            </button>
          )}
        </div>
      )}

      {/* Main Questionnaire Grid with Desktop Sidebar Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Questionnaire Form Column */}
        <div className="lg:col-span-8 space-y-6 sm:space-y-8">
          <div className="rounded-3xl bg-white border border-stone-200/90 shadow-xs overflow-hidden">
            <div className="p-6 sm:p-8 space-y-8">
              {/* Question 1: Who's coming? */}
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#E8F0FE] text-[#1A73E8] flex items-center justify-center shrink-0">
                      <Users className="w-4 h-4" />
                    </div>
                    <h2 className="text-base sm:text-lg font-bold text-stone-950">
                      Who's coming?
                    </h2>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-700">
                    {totalPeople} {totalPeople === 1 ? 'Traveler' : 'Travelers'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {/* Adults */}
                  <div className="p-4 rounded-2xl bg-stone-50/70 border border-stone-200/80 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-stone-800">Adults</span>
                      <span className="text-[11px] text-stone-500 font-medium">Age 12–64</span>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <button
                        type="button"
                        onClick={() => setAdults(Math.max(1, adults - 1))}
                        disabled={adults <= 1}
                        aria-label="Decrease adult count"
                        className="w-9 h-9 rounded-full bg-white border border-stone-200 font-bold text-stone-700 hover:bg-stone-100 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-2xl font-extrabold text-stone-950 w-8 text-center">{adults}</span>
                      <button
                        type="button"
                        onClick={() => setAdults(Math.min(12, adults + 1))}
                        disabled={adults >= 12}
                        aria-label="Increase adult count"
                        className="w-9 h-9 rounded-full bg-white border border-stone-200 font-bold text-stone-700 hover:bg-stone-100 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Children */}
                  <div className="p-4 rounded-2xl bg-stone-50/70 border border-stone-200/80 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-stone-800">Children</span>
                      <span className="text-[11px] text-stone-500 font-medium">Under 12</span>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <button
                        type="button"
                        onClick={() => setChildren(Math.max(0, children - 1))}
                        disabled={children <= 0}
                        aria-label="Decrease children count"
                        className="w-9 h-9 rounded-full bg-white border border-stone-200 font-bold text-stone-700 hover:bg-stone-100 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-2xl font-extrabold text-stone-950 w-8 text-center">{children}</span>
                      <button
                        type="button"
                        onClick={() => setChildren(Math.min(10, children + 1))}
                        disabled={children >= 10}
                        aria-label="Increase children count"
                        className="w-9 h-9 rounded-full bg-white border border-stone-200 font-bold text-stone-700 hover:bg-stone-100 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Seniors */}
                  <div className="p-4 rounded-2xl bg-stone-50/70 border border-stone-200/80 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-stone-800">Seniors</span>
                      <span className="text-[11px] text-stone-500 font-medium">Age 65+</span>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <button
                        type="button"
                        onClick={() => setSeniors(Math.max(0, seniors - 1))}
                        disabled={seniors <= 0}
                        aria-label="Decrease seniors count"
                        className="w-9 h-9 rounded-full bg-white border border-stone-200 font-bold text-stone-700 hover:bg-stone-100 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-2xl font-extrabold text-stone-950 w-8 text-center">{seniors}</span>
                      <button
                        type="button"
                        onClick={() => setSeniors(Math.min(10, seniors + 1))}
                        disabled={seniors >= 10}
                        aria-label="Increase seniors count"
                        className="w-9 h-9 rounded-full bg-white border border-stone-200 font-bold text-stone-700 hover:bg-stone-100 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Simplified Accessibility Toggle */}
                <div className={`p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                  mobilityConstraint ? 'bg-[#E6F4EA] border-[#0F9D58]/40' : 'bg-stone-50/70 border-stone-200/80'
                }`}>
                  <div className="flex items-start gap-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                      mobilityConstraint ? 'bg-[#0F9D58] text-white' : 'bg-stone-200 text-stone-600'
                    }`}>
                      <Accessibility className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="font-bold text-sm text-stone-950 block">
                        Step-free & accessible routes
                      </span>
                      <p className="text-stone-600 text-xs mt-0.5 leading-relaxed">
                        Prioritizes step-free paths and ramps for wheelchairs and strollers.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={mobilityConstraint}
                    onClick={() => setMobilityConstraint(!mobilityConstraint)}
                    className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer shrink-0 p-0.5 ${
                      mobilityConstraint ? 'bg-[#0F9D58]' : 'bg-stone-300'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full bg-white shadow-xs transform transition-transform block ${
                        mobilityConstraint ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Question 2: What do you enjoy? */}
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#FCE8E6] text-[#EA4335] flex items-center justify-center shrink-0">
                      <Compass className="w-4 h-4" />
                    </div>
                    <h2 className="text-base sm:text-lg font-bold text-stone-950">
                      What do you enjoy?
                    </h2>
                  </div>
                  <span className="text-xs text-stone-600 font-medium">
                    {selectedInterests.length} selected
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {INTERESTS.map((interest) => {
                    const active = selectedInterests.includes(interest.id);
                    const IconComponent = interest.icon;
                    return (
                      <button
                        key={interest.id}
                        type="button"
                        onClick={() => toggleInterest(interest.id)}
                        className={`p-3 sm:p-3.5 rounded-2xl border text-left transition-all duration-200 flex items-center gap-3 cursor-pointer min-h-[72px] ${
                          active ? interest.activeClass : interest.inactiveClass
                        }`}
                      >
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-2xs ${
                          active ? interest.iconBgActive : interest.iconBgInactive
                        }`}>
                          <IconComponent className="w-4.5 h-4.5" />
                        </div>
                        <div className="flex-1 min-w-0 pr-1">
                          <p className="font-bold text-sm text-stone-950 leading-tight">{interest.label}</p>
                          <p className="text-xs text-stone-600 mt-0.5 leading-snug">{interest.desc}</p>
                        </div>
                        {active ? (
                          <div className="w-5 h-5 rounded-full bg-stone-950 text-white flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                        ) : (
                          <div className="w-5 h-5 rounded-full border border-stone-300 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Question 3: What's your budget? */}
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#FEF7E0] text-[#D97706] flex items-center justify-center shrink-0">
                      <Coins className="w-4 h-4" />
                    </div>
                    <h2 className="text-base sm:text-lg font-bold text-stone-950">
                      What's your budget?
                    </h2>
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Manual Budget Entry & Slider Combined */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-stone-50/70 border border-stone-200/80 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <label htmlFor="budget-input" className="text-xs font-semibold text-stone-700 block">
                          Total group budget
                        </label>
                        <div className="flex items-center gap-2">
                          <span className="text-stone-500 font-bold text-base">PKR</span>
                          <input
                            id="budget-input"
                            type="text"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            value={budgetLimitPKR > 0 ? budgetLimitPKR.toLocaleString() : ''}
                            placeholder="7,500"
                            onChange={(e) => {
                              const raw = e.target.value.replace(/[^0-9]/g, '');
                              setBudgetLimitPKR(raw ? Math.min(100000, parseInt(raw, 10)) : 0);
                            }}
                            className="text-2xl sm:text-3xl font-extrabold text-[#1A73E8] bg-transparent border-b-2 border-stone-200 focus:border-[#1A73E8] w-44 outline-none pb-0.5 font-sans tracking-tight"
                          />
                        </div>
                      </div>

                      <div className="text-left sm:text-right bg-white/80 px-3.5 py-2 rounded-xl border border-stone-200/60 self-start sm:self-auto">
                        <span className="text-[11px] text-stone-500 block">Estimated per person</span>
                        <span className="text-xs sm:text-sm font-bold text-stone-900">
                          PKR {perPersonEstimate.toLocaleString()} <span className="font-normal text-stone-500">for {totalPeople} {totalPeople === 1 ? 'traveler' : 'travelers'}</span>
                        </span>
                      </div>
                    </div>

                    {/* Modern Clean Range Slider with custom gradient track & thumb */}
                    <div className="py-1.5">
                      <input
                        type="range"
                        min="2000"
                        max="35000"
                        step="500"
                        value={Math.min(35000, Math.max(2000, budgetLimitPKR))}
                        onChange={(e) => setBudgetLimitPKR(Number(e.target.value))}
                        style={{
                          background: `linear-gradient(to right, #1A73E8 0%, #1A73E8 ${Math.round(((Math.min(35000, Math.max(2000, budgetLimitPKR)) - 2000) / (35000 - 2000)) * 100)}%, #E7E5E4 ${Math.round(((Math.min(35000, Math.max(2000, budgetLimitPKR)) - 2000) / (35000 - 2000)) * 100)}%, #E7E5E4 100%)`
                        }}
                        className="modern-range-slider"
                        aria-label="Budget limit slider in PKR"
                      />
                    </div>

                    <div className="flex justify-between text-[11px] text-stone-500 font-mono">
                      <span>PKR 2,000</span>
                      <span>PKR 10,000</span>
                      <span>PKR 20,000</span>
                      <span>PKR 35,000+</span>
                    </div>

                    {/* Quick Budget Chips */}
                    <div className="flex flex-wrap items-center gap-2 pt-1.5 border-t border-stone-200/60">
                      <span className="text-xs text-stone-600 font-medium">Quick amounts:</span>
                      {QUICK_BUDGETS.map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => setBudgetLimitPKR(amt)}
                          className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                            budgetLimitPKR === amt
                              ? 'bg-[#1A73E8] text-white shadow-2xs'
                              : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
                          }`}
                        >
                          PKR {amt.toLocaleString()}
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-stone-600 leading-relaxed px-1">
                    Covers meals, admissions, and Zu BRT transit for your entire group.
                  </p>
                </div>
              </div>

              {/* Question 4: When are you going? */}
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#E6F4EA] text-[#0F9D58] flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <h2 className="text-base sm:text-lg font-bold text-stone-950">
                      When are you going?
                    </h2>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-700">
                    {durationText}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {/* Planned Visit Date */}
                  <div className="p-4 rounded-2xl bg-stone-50/70 border border-stone-200/80 space-y-1.5">
                    <label className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#1A73E8]" />
                      <span>Visit date</span>
                    </label>
                    <input
                      type="date"
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2 text-xs font-medium text-stone-900 outline-none focus:border-[#1A73E8]"
                    />
                    <span className="text-[11px] text-stone-600 block font-semibold">
                      {getDayOfWeek(visitDate)}
                    </span>
                  </div>

                  {/* Start Time */}
                  <div className="p-4 rounded-2xl bg-stone-50/70 border border-stone-200/80 space-y-1.5">
                    <label className="text-xs font-bold text-stone-800 block">Departure time</label>
                    <input
                      type="time"
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2 text-xs font-medium text-stone-900 outline-none focus:border-[#1A73E8]"
                    />
                    <span className="text-[11px] text-stone-600 block">Start of your day</span>
                  </div>

                  {/* End Time */}
                  <div className="p-4 rounded-2xl bg-stone-50/70 border border-stone-200/80 space-y-1.5">
                    <label className="text-xs font-bold text-stone-800 block">Return time</label>
                    <input
                      type="time"
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                      className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2 text-xs font-medium text-stone-900 outline-none focus:border-[#1A73E8]"
                    />
                    <span className="text-[11px] text-stone-600 block">Expected finish</span>
                  </div>
                </div>

                {isFriday && (
                  <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Friday schedule accounts for Jummah prayer pauses (12:45–14:15) at local mosques and bazaars.</span>
                  </div>
                )}
              </div>

              {/* Question 5: Make it your own */}
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#FEF7E0] text-[#FBBC04] flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4 text-amber-600" />
                    </div>
                    <h2 className="text-base sm:text-lg font-bold text-stone-950">
                      Make it your own
                    </h2>
                  </div>
                  <span className="text-xs text-stone-600 font-medium">
                    Pacing & transit
                  </span>
                </div>

                {/* Travel Style (Optional & Unobtrusive) */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-stone-700 block">
                      Travel style <span className="font-normal text-stone-500">(optional)</span>
                    </label>
                    <span className="text-[11px] text-stone-500">Default: Balanced</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'balanced', label: 'Balanced', desc: 'Sights & food' },
                      { id: 'heritage', label: 'Heritage', desc: 'More history' },
                      { id: 'food', label: 'Culinary', desc: 'More dining' }
                    ].map((th) => (
                      <button
                        key={th.id}
                        type="button"
                        onClick={() => setPreferredTheme(th.id as any)}
                        className={`px-3 py-2 rounded-xl text-center border transition-all cursor-pointer ${
                          preferredTheme === th.id
                            ? 'bg-blue-50/90 border-[#1A73E8] text-[#1A73E8] font-bold shadow-2xs ring-1 ring-[#1A73E8]/30'
                            : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50 text-xs font-medium'
                        }`}
                      >
                        <span className="text-xs block font-bold">{th.label}</span>
                        <span className={`text-[10px] block mt-0.2 ${preferredTheme === th.id ? 'text-[#1A73E8]/80' : 'text-stone-500'}`}>
                          {th.desc}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Zu BRT Switch */}
                <div className="p-4 rounded-2xl bg-[#E6F4EA] border border-[#0F9D58]/30 flex items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#0F9D58] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Bus className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="font-bold text-sm text-[#0F9D58] block">
                        Include Zu Peshawar BRT transit
                      </span>
                      <p className="text-stone-700 text-xs mt-0.5 leading-relaxed">
                        Uses Peshawar's bus rapid transit where it saves time and walking.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={allowBrt}
                    onClick={() => setAllowBrt(!allowBrt)}
                    className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer shrink-0 p-0.5 ${
                      allowBrt ? 'bg-[#0F9D58]' : 'bg-stone-300'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full bg-white shadow-xs transform transition-transform block ${
                        allowBrt ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Error Notice */}
              {errorMsg && (
                <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 text-xs sm:text-sm space-y-2 animate-fadeIn">
                  <div className="flex items-center gap-2 font-bold text-amber-900">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Planning notice</span>
                  </div>
                  <p className="leading-relaxed text-amber-950 font-medium">{errorMsg}</p>
                  {errorType === 'budget' && (
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setBudgetLimitPKR(Math.max(budgetLimitPKR + 2500, 5000));
                          setErrorMsg(null);
                        }}
                        className="text-xs font-bold text-[#1A73E8] underline hover:text-[#1557B0] cursor-pointer inline-flex items-center gap-1"
                      >
                        <span>Increase budget by PKR 2,500</span>
                      </button>
                    </div>
                  )}
                  {errorType === 'network' && (
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={handleGeneratePlan}
                        className="text-xs font-bold text-[#1A73E8] underline hover:text-[#1557B0] cursor-pointer inline-flex items-center gap-1"
                      >
                        <span>Retry now</span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Loading State Banner (Honest execution feedback) */}
              {loading && (
                <div className="p-4 rounded-2xl bg-blue-50/80 border border-blue-200 text-blue-900 text-xs sm:text-sm flex items-center gap-3 animate-fadeIn">
                  <Loader2 className="w-5 h-5 text-[#1A73E8] animate-spin shrink-0" />
                  <div className="space-y-0.5">
                    <p className="font-bold text-blue-950">Creating your day plan...</p>
                    <p className="text-blue-800 text-xs">
                      Checking opening hours, routes, and timing.
                    </p>
                  </div>
                </div>
              )}

              {/* Bottom Primary Action Button (Desktop & Mobile) */}
              <div className="pt-3 border-t border-stone-100">
                <button
                  type="button"
                  disabled={loading}
                  onClick={handleGeneratePlan}
                  className="w-full py-4 px-6 rounded-2xl bg-[#1A73E8] hover:bg-[#1557B0] disabled:bg-stone-300 text-white font-bold text-base transition-all duration-200 shadow-md hover:shadow-lg shadow-[#1A73E8]/20 flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Planning your day...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 text-[#FBBC04]" />
                      <span>Plan my day</span>
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Live Planning Summary Sidebar (Desktop) */}
        <div className="hidden lg:block lg:col-span-4 space-y-4">
          <div className="sticky top-24 rounded-3xl bg-white border border-stone-200/90 shadow-sm p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <h3 className="font-bold text-stone-900 text-sm">Trip summary</h3>
              <span className="text-xs text-stone-600 font-medium">
                {totalPeople} {totalPeople === 1 ? 'traveler' : 'travelers'}
              </span>
            </div>

            <div className="space-y-4 text-xs">
              {/* Travelers */}
              <div className="flex items-start justify-between gap-2">
                <span className="text-stone-600">Travelers</span>
                <span className="font-semibold text-stone-900 text-right">
                  {totalPeople} {totalPeople === 1 ? 'person' : 'people'} ({adults} Adults{children > 0 ? `, ${children} Kids` : ''}{seniors > 0 ? `, ${seniors} Seniors` : ''})
                </span>
              </div>

              {/* Interests */}
              <div className="space-y-1.5">
                <span className="text-stone-600 block">Interests</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedInterests.map((catId) => {
                    const found = INTERESTS.find((i) => i.id === catId);
                    return (
                      <span
                        key={catId}
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                          found?.badgeClass || 'bg-stone-100 text-stone-800'
                        }`}
                      >
                        {found?.label || catId}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Budget */}
              <div className="flex items-start justify-between gap-2 pt-2 border-t border-stone-100">
                <span className="text-stone-600">Total budget</span>
                <div className="text-right">
                  <span className="font-bold text-[#1A73E8] text-sm block">
                    PKR {budgetLimitPKR.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-stone-500">
                    ~PKR {perPersonEstimate.toLocaleString()} / person
                  </span>
                </div>
              </div>

              {/* Date & Schedule */}
              <div className="flex items-start justify-between gap-2 pt-2 border-t border-stone-100">
                <span className="text-stone-600">Schedule</span>
                <div className="text-right">
                  <span className="font-semibold text-stone-900 block">
                    {formattedVisitDate}
                  </span>
                  <span className="text-[11px] text-stone-600">
                    {startTime} – {endTime} ({durationText})
                  </span>
                </div>
              </div>

              {/* Travel Style & Transit */}
              <div className="flex items-start justify-between gap-2 pt-2 border-t border-stone-100">
                <span className="text-stone-600">Style & transit</span>
                <span className="font-semibold text-stone-900 text-right">
                  {themeLabelMap[preferredTheme]} • {allowBrt ? 'Zu BRT' : 'Cab / Walking'}
                </span>
              </div>

              {/* Accessibility */}
              {mobilityConstraint && (
                <div className="flex items-center gap-1.5 text-[#0F9D58] font-semibold pt-1">
                  <Check className="w-3.5 h-3.5" />
                  <span>Step-free routes prioritized</span>
                </div>
              )}

              {/* Pinned Destination */}
              {pinnedExperience && (
                <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-[11px] space-y-0.5">
                  <div className="flex items-center gap-1 font-bold">
                    <Pin className="w-3 h-3 text-amber-600" />
                    <span>Anchor spot guaranteed</span>
                  </div>
                  <p className="truncate text-amber-950 font-medium">{pinnedExperience.name}</p>
                </div>
              )}
            </div>

            {/* Sidebar CTA Button */}
            <div className="pt-2">
              <button
                type="button"
                disabled={loading}
                onClick={handleGeneratePlan}
                className="w-full py-3.5 px-4 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] disabled:bg-stone-300 text-white font-bold text-sm transition-all duration-200 shadow-md hover:shadow-lg shadow-[#1A73E8]/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Planning...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-[#FBBC04]" />
                    <span>Plan my day</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Planning Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-stone-200/90 p-3.5 shadow-lg z-30 flex items-center justify-between gap-3">
        <div className="space-y-0.5">
          <span className="text-[11px] text-stone-500 block">
            {totalPeople} {totalPeople === 1 ? 'traveler' : 'travelers'} • {durationText}
          </span>
          <span className="text-sm font-bold text-[#1A73E8]">
            PKR {budgetLimitPKR.toLocaleString()}
          </span>
        </div>

        <button
          type="button"
          disabled={loading}
          onClick={handleGeneratePlan}
          className="py-2.5 px-5 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] disabled:bg-stone-300 text-white font-bold text-xs transition-all shadow-md flex items-center gap-2 cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Planning...</span>
            </>
          ) : (
            <>
              <span>Plan my day</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
