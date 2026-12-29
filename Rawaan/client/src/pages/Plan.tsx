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
  ShieldCheck,
  Compass,
  Pin,
  Landmark,
  UtensilsCrossed,
  ShoppingBag,
  Trees,
  Coffee
} from 'lucide-react';
import { GroupProfile, PlanRequest, PlanResponse, ExperienceCategory, Experience } from '../types';
import { DevFestRainbowTrack } from '../components/common/CulturalGraphics';
import { WeatherBadge } from '../components/common/WeatherBadge';

interface PlanProps {
  onPlanComplete: (response: PlanResponse, request: PlanRequest) => void;
  preselectedCategory?: ExperienceCategory;
  pinnedExperience?: Experience | null;
  onClearPinnedExperience?: () => void;
}

const INTERESTS: { id: ExperienceCategory; label: string; urdu: string; icon: React.ComponentType<{ className?: string }>; desc: string }[] = [
  { id: 'heritage', label: 'Cultural Heritage', urdu: 'تاریخ و نوادرات', icon: Landmark, desc: 'Sethi havelis, museums & ancient gates' },
  { id: 'food', label: 'Food & Dastarkhwan', urdu: 'کھانے اور کباب', icon: UtensilsCrossed, desc: 'Shinwari karahi, chapli kababs & tandoor' },
  { id: 'craft', label: 'Artisan Bazaars', urdu: 'دستکاری و چپل', icon: ShoppingBag, desc: 'Peshawari chappal, copperware & textiles' },
  { id: 'nature', label: 'Nature & Parks', urdu: 'فطرت اور باغات', icon: Trees, desc: 'Khyber panoramas, Tatara Lake & gardens' },
  { id: 'social', label: 'Chai & Storytelling', urdu: 'چائے اور بیٹھک', icon: Coffee, desc: 'Qissa Khwani qahwa teahouses & baithak' },
  { id: 'recreation', label: 'Family Recreation', urdu: 'تفریح اور کھیل', icon: Sparkles, desc: 'Play spaces, park promenades & open greens' }
];

const PRESETS = [
  {
    id: 'food',
    name: 'Dastarkhwan Gastronomy Trail',
    urdu: 'پشاوری دسترخوان کا سفر',
    desc: 'Namak Mandi karahi, Jalil chapli kababs & Qissa Khwani tea',
    accentColor: '#EA4335',
    accentBg: 'bg-[#FCE8E6]',
    adults: 2,
    children: 0,
    seniors: 0,
    interests: ['food', 'social'] as ExperienceCategory[],
    budget: 6500,
    startTime: '11:00',
    endTime: '18:30',
    mobility: false,
    theme: 'food' as const
  },
  {
    id: 'heritage',
    name: 'Silk Route & Gandhara Heritage',
    urdu: 'گندھارا اور شاہراہِ ریشم',
    desc: 'Sethi House Pinjrakari, Gor Khatri & Peshawar Museum',
    accentColor: '#FBBC04',
    accentBg: 'bg-[#FEF7E0]',
    adults: 2,
    children: 1,
    seniors: 1,
    interests: ['heritage', 'craft'] as ExperienceCategory[],
    budget: 8000,
    startTime: '09:30',
    endTime: '17:30',
    mobility: false,
    theme: 'heritage' as const
  },
  {
    id: 'family',
    name: 'Accessible Family Green Promenade',
    urdu: 'خاندانی اور معذور دوست تفریح',
    desc: 'Tatara Lake walk, step-free access & family dining',
    accentColor: '#0F9D58',
    accentBg: 'bg-[#E6F4EA]',
    adults: 2,
    children: 2,
    seniors: 1,
    interests: ['nature', 'recreation', 'food'] as ExperienceCategory[],
    budget: 9500,
    startTime: '10:00',
    endTime: '18:30',
    mobility: true,
    theme: 'balanced' as const
  }
];

const QUICK_BUDGETS = [5000, 7500, 10000, 15000, 22000];

export const Plan: React.FC<PlanProps> = ({
  onPlanComplete,
  preselectedCategory,
  pinnedExperience,
  onClearPinnedExperience
}) => {
  // Group Composition
  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(1);
  const [seniors, setSeniors] = useState<number>(0);
  const [mobilityConstraint, setMobilityConstraint] = useState<boolean>(false);

  // Interests
  const [selectedInterests, setSelectedInterests] = useState<ExperienceCategory[]>(
    preselectedCategory ? [preselectedCategory, 'food'] : ['heritage', 'food']
  );

  // Budget
  const [budgetLimitPKR, setBudgetLimitPKR] = useState<number>(7500);

  // Timing & Date
  const [visitDate, setVisitDate] = useState<string>(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [startTime, setStartTime] = useState<string>('09:30');
  const [endTime, setEndTime] = useState<string>('18:00');

  // Transit & Theme
  const [allowBrt, setAllowBrt] = useState<boolean>(true);
  const [preferredTheme, setPreferredTheme] = useState<'heritage' | 'food' | 'balanced'>('balanced');

  // Execution states
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Handle preselected category changes safely
  useEffect(() => {
    if (preselectedCategory) {
      if (preselectedCategory === 'social') {
        // Social: Chai & Storytelling (couple or friends, tea & culinary culture)
        setAdults(2);
        setChildren(0);
        setSeniors(0);
        setSelectedInterests(['social', 'food']);
        setPreferredTheme('food');
        setBudgetLimitPKR(6000);
      } else if (preselectedCategory === 'recreation') {
        // Recreation: Family with kids & seniors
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

  const toggleInterest = (id: ExperienceCategory) => {
    if (selectedInterests.includes(id)) {
      if (selectedInterests.length > 1) {
        setSelectedInterests(selectedInterests.filter((item) => item !== id));
      }
    } else {
      setSelectedInterests([...selectedInterests, id]);
    }
  };

  const applyPreset = (preset: typeof PRESETS[0]) => {
    setAdults(preset.adults);
    setChildren(preset.children);
    setSeniors(preset.seniors);
    setSelectedInterests(preset.interests);
    setBudgetLimitPKR(preset.budget);
    setStartTime(preset.startTime);
    setEndTime(preset.endTime);
    setMobilityConstraint(preset.mobility);
    setPreferredTheme(preset.theme);
  };

  const handleGeneratePlan = async () => {
    setLoading(true);
    setErrorMsg(null);

    const totalTravelers = adults + children + seniors;
    if (totalTravelers <= 0) {
      setErrorMsg('Please specify at least 1 traveler in your group.');
      setLoading(false);
      return;
    }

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
      mustIncludeExperienceId: pinnedExperience?.id
    };

    try {
      const res = await fetch('/api/plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(planRequest)
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.message || data.error || 'The system could not generate an itinerary with these constraints.');
        setLoading(false);
        return;
      }

      onPlanComplete(data as PlanResponse, planRequest);
    } catch (err: any) {
      console.error('Plan generation failed:', err);
      setErrorMsg('Network error connecting to Rawaan planning engine. Ensure the server is running.');
      setLoading(false);
    }
  };

  const totalPeople = adults + children + seniors;
  const isFriday = getDayOfWeek(visitDate) === 'Friday';
  const perPersonEstimate = Math.round(budgetLimitPKR / Math.max(1, totalPeople));

  return (
    <div className="max-w-4xl mx-auto space-y-8 sm:space-y-10 pb-12">
      {/* Editorial Header */}
      <div className="space-y-3 text-center max-w-2xl mx-auto pt-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F0FE] text-[#1A73E8] text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-[#1A73E8]" />
          <span>Verified Local Timings & Routes</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-950 tracking-tight font-sans">
          Plan Your Day in Peshawar
        </h1>
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
          Configure your travelers, interests, and budget ceiling. Rawaan checks curated opening hours, Friday prayer breaks, Zu BRT transit connections, and promotional discounts.
        </p>

        {/* Real-time Weather Telemetry */}
        <div className="flex justify-center pt-1">
          <WeatherBadge mode="pill" />
        </div>
      </div>

      {/* Pinned Anchor Landmark Banner (from Explore Add to My Day) */}
      {pinnedExperience && (
        <div className="p-4 sm:p-5 rounded-2xl bg-[#FEF7E0] border border-[#FBBC04]/60 text-[#202124] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs animate-fadeIn">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#FBBC04] text-stone-900 flex items-center justify-center shrink-0 shadow-xs">
              <Pin className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-900 bg-amber-200/80 px-2 py-0.5 rounded-md">
                  Selected Anchor Destination
                </span>
                <span className="text-xs text-amber-800 font-medium">{pinnedExperience.location.area}</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-gray-950 flex items-baseline gap-2">
                <span>{pinnedExperience.name}</span>
                <span className="font-urdu text-sm font-semibold text-amber-800">{pinnedExperience.urduName}</span>
              </h3>
              <p className="text-xs text-gray-700">
                This destination will be prioritized and guaranteed in your curated itinerary sequence.
              </p>
            </div>
          </div>
          {onClearPinnedExperience && (
            <button
              type="button"
              onClick={onClearPinnedExperience}
              className="px-3.5 py-1.5 rounded-xl border border-amber-400/80 bg-white hover:bg-amber-100/80 text-amber-950 text-xs font-bold transition-colors cursor-pointer shrink-0 shadow-2xs"
            >
              Clear Anchor Spot
            </button>
          )}
        </div>
      )}

      {/* Preset Fast-Starts */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-700">
          <span className="flex items-center gap-1.5 text-gray-900 font-bold">
            <Sparkles className="w-4 h-4 text-[#FBBC04]" />
            <span>Curated Thematic Presets</span>
          </span>
          <span className="text-gray-400 font-normal hidden sm:inline">Tap any preset to auto-fill</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p)}
              className="p-4 rounded-2xl bg-white border border-gray-200/90 hover:border-[#1A73E8] text-left transition-all duration-200 group shadow-xs hover:shadow-md cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <span className="font-bold text-sm text-gray-950 group-hover:text-[#1A73E8] transition-colors">
                    {p.name}
                  </span>
                  <span className="font-urdu text-xs text-gray-400 shrink-0 font-normal">{p.urdu}</span>
                </div>
                <p className="text-xs text-gray-500 leading-snug line-clamp-2">
                  {p.desc}
                </p>
              </div>
              <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between text-[11px] font-medium text-gray-600">
                <span>{p.adults + p.children + p.seniors} travelers • {p.startTime}-{p.endTime}</span>
                <span className="font-bold text-[#1A73E8]">PKR {p.budget.toLocaleString()}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Experience Builder Card */}
      <div className="rounded-3xl bg-white border border-gray-200 shadow-sm overflow-hidden">
        {/* Rainbow Accent Top */}
        <DevFestRainbowTrack height="h-[3px]" />

        <div className="p-6 sm:p-10 space-y-8 sm:space-y-10">
          {/* Section 1: Group Composition & Accessibility */}
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2.5 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#E8F0FE] text-[#1A73E8] flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4" />
                </div>
                <h2 className="text-base sm:text-lg font-bold text-gray-950 font-sans">
                  1. Group Composition & Mobility
                </h2>
              </div>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700">
                {totalPeople} {totalPeople === 1 ? 'Traveler' : 'Travelers'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {/* Adults */}
              <div className="p-4 rounded-2xl bg-gray-50/80 border border-gray-200/80 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-800">Adults</span>
                  <span className="text-[11px] text-gray-400">Age 12–64</span>
                </div>
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setAdults(Math.max(1, adults - 1))}
                    aria-label="Decrease adult count"
                    className="w-10 h-10 rounded-xl bg-white border border-gray-300 font-bold text-gray-700 hover:bg-gray-100 hover:border-gray-400 flex items-center justify-center transition-colors cursor-pointer text-lg"
                  >
                    -
                  </button>
                  <span className="text-2xl font-extrabold text-gray-950">{adults}</span>
                  <button
                    type="button"
                    onClick={() => setAdults(Math.min(12, adults + 1))}
                    aria-label="Increase adult count"
                    className="w-10 h-10 rounded-xl bg-white border border-gray-300 font-bold text-gray-700 hover:bg-gray-100 hover:border-gray-400 flex items-center justify-center transition-colors cursor-pointer text-lg"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Children */}
              <div className="p-4 rounded-2xl bg-gray-50/80 border border-gray-200/80 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-800">Children</span>
                  <span className="text-[11px] text-gray-400">Under 12</span>
                </div>
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setChildren(Math.max(0, children - 1))}
                    aria-label="Decrease children count"
                    className="w-10 h-10 rounded-xl bg-white border border-gray-300 font-bold text-gray-700 hover:bg-gray-100 hover:border-gray-400 flex items-center justify-center transition-colors cursor-pointer text-lg"
                  >
                    -
                  </button>
                  <span className="text-2xl font-extrabold text-gray-950">{children}</span>
                  <button
                    type="button"
                    onClick={() => setChildren(Math.min(10, children + 1))}
                    aria-label="Increase children count"
                    className="w-10 h-10 rounded-xl bg-white border border-gray-300 font-bold text-gray-700 hover:bg-gray-100 hover:border-gray-400 flex items-center justify-center transition-colors cursor-pointer text-lg"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Seniors */}
              <div className="p-4 rounded-2xl bg-gray-50/80 border border-gray-200/80 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-800">Seniors</span>
                  <span className="text-[11px] text-gray-400">Age 65+</span>
                </div>
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setSeniors(Math.max(0, seniors - 1))}
                    aria-label="Decrease seniors count"
                    className="w-10 h-10 rounded-xl bg-white border border-gray-300 font-bold text-gray-700 hover:bg-gray-100 hover:border-gray-400 flex items-center justify-center transition-colors cursor-pointer text-lg"
                  >
                    -
                  </button>
                  <span className="text-2xl font-extrabold text-gray-950">{seniors}</span>
                  <button
                    type="button"
                    onClick={() => setSeniors(Math.min(10, seniors + 1))}
                    aria-label="Increase seniors count"
                    className="w-10 h-10 rounded-xl bg-white border border-gray-300 font-bold text-gray-700 hover:bg-gray-100 hover:border-gray-400 flex items-center justify-center transition-colors cursor-pointer text-lg"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Mobility Switch */}
            <div className={`p-4 sm:p-5 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
              mobilityConstraint ? 'bg-[#E6F4EA] border-[#0F9D58]/40' : 'bg-gray-50/80 border-gray-200/80'
            }`}>
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                  mobilityConstraint ? 'bg-[#0F9D58] text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  <Accessibility className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-bold text-sm text-gray-950 block">
                    Step-Free & Limited Mobility Protection
                  </span>
                  <p className="text-gray-600 text-xs mt-0.5 leading-relaxed">
                    Filters out steep multi-flight staircases (such as Sethi House basement or subterranean Gor Khatri cellars) in favor of ramp-accessible venues and paved corridors.
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={mobilityConstraint}
                onClick={() => setMobilityConstraint(!mobilityConstraint)}
                className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer shrink-0 ${
                  mobilityConstraint ? 'bg-[#0F9D58]' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full bg-white shadow-xs transform transition-transform absolute top-0.5 ${
                    mobilityConstraint ? 'translate-x-6.5' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Section 2: Cultural Interests */}
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2.5 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#FCE8E6] text-[#EA4335] flex items-center justify-center shrink-0">
                  <Compass className="w-4 h-4" />
                </div>
                <h2 className="text-base sm:text-lg font-bold text-gray-950 font-sans">
                  2. Cultural Interests & Atmosphere
                </h2>
              </div>
              <span className="text-xs text-gray-500 font-medium">
                {selectedInterests.length} Selected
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
                    className={`p-4 rounded-2xl border text-left transition-all duration-200 flex items-start gap-3 cursor-pointer ${
                      active
                        ? 'bg-[#E8F0FE] border-[#1A73E8] text-[#1A73E8] shadow-xs'
                        : 'bg-gray-50/70 border-gray-200/80 text-gray-800 hover:bg-gray-100'
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                      active ? 'bg-[#1A73E8] text-white shadow-xs' : 'bg-white text-gray-700 shadow-2xs border border-gray-200/60'
                    }`}>
                      <IconComponent className="w-4.5 h-4.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <p className="font-bold text-sm text-gray-950">{interest.label}</p>
                        <span className="font-urdu text-xs text-gray-400 font-normal">{interest.urdu}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{interest.desc}</p>
                    </div>
                    {active && (
                      <div className="w-5 h-5 rounded-full bg-[#1A73E8] text-white flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 3: Budget Ceiling in PKR */}
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2.5 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#FEF7E0] text-[#D97706] flex items-center justify-center shrink-0">
                  <Coins className="w-4 h-4" />
                </div>
                <h2 className="text-base sm:text-lg font-bold text-gray-950 font-sans">
                  3. Total Group Budget Ceiling
                </h2>
              </div>
              <div className="text-right">
                <span className="text-xl sm:text-2xl font-extrabold text-[#1A73E8]">
                  PKR {budgetLimitPKR.toLocaleString()}
                </span>
                <span className="text-[11px] text-gray-500 block">
                  (~PKR {perPersonEstimate.toLocaleString()} / person)
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <input
                type="range"
                min="2000"
                max="35000"
                step="500"
                value={budgetLimitPKR}
                onChange={(e) => setBudgetLimitPKR(Number(e.target.value))}
                className="w-full accent-[#1A73E8] cursor-pointer"
                aria-label="Budget limit in PKR"
              />
              <div className="flex justify-between text-[11px] text-gray-400 font-mono">
                <span>PKR 2,000</span>
                <span>PKR 10,000</span>
                <span>PKR 20,000</span>
                <span>PKR 35,000+</span>
              </div>

              {/* Quick Budget Preset Chips */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs text-gray-500 font-medium">Quick anchors:</span>
                {QUICK_BUDGETS.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setBudgetLimitPKR(amt)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      budgetLimitPKR === amt
                        ? 'bg-[#1A73E8] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    PKR {amt.toLocaleString()}
                  </button>
                ))}
              </div>

              <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 text-xs text-gray-600 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#0F9D58] shrink-0" />
                <span>Rawaan verifies that admission tickets, meals, and Zu BRT transit remain within this budget.</span>
              </div>
            </div>
          </div>

          {/* Section 4: Schedule, Date & Transit */}
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2.5 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#E6F4EA] text-[#0F9D58] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <h2 className="text-base sm:text-lg font-bold text-gray-950 font-sans">
                  4. Schedule, Date & Transit
                </h2>
              </div>
              {isFriday && (
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                  Friday: Jummah Prayer Break
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {/* Planned Visit Date */}
              <div className="p-4 rounded-2xl bg-gray-50/80 border border-gray-200/80 space-y-1.5">
                <label className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#1A73E8]" />
                  <span>Planned Visit Date</span>
                </label>
                <input
                  type="date"
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs font-medium text-gray-900 outline-none focus:border-[#1A73E8]"
                />
                <span className="text-[11px] text-gray-500 block font-medium">
                  {getDayOfWeek(visitDate)} {isFriday ? '• 12:45–14:15 prayer pause' : ''}
                </span>
              </div>

              {/* Start Time */}
              <div className="p-4 rounded-2xl bg-gray-50/80 border border-gray-200/80 space-y-1.5">
                <label className="text-xs font-bold text-gray-800 block">Departure Time</label>
                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs font-medium text-gray-900 outline-none focus:border-[#1A73E8]"
                />
                <span className="text-[11px] text-gray-500 block">Morning departure recommended</span>
              </div>

              {/* End Time */}
              <div className="p-4 rounded-2xl bg-gray-50/80 border border-gray-200/80 space-y-1.5">
                <label className="text-xs font-bold text-gray-800 block">Conclusion Time</label>
                <input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs font-medium text-gray-900 outline-none focus:border-[#1A73E8]"
                />
                <span className="text-[11px] text-gray-500 block">Itinerary concludes before this time</span>
              </div>
            </div>

            {/* Preferred Route Focus */}
            <div className="p-4 rounded-2xl bg-gray-50/80 border border-gray-200/80 space-y-2">
              <label className="text-xs font-bold text-gray-800 block">Itinerary Pacing & Theme</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'balanced', label: 'Balanced', urdu: 'متوازن' },
                  { id: 'heritage', label: 'Heritage First', urdu: 'تاریخی' },
                  { id: 'food', label: 'Culinary Focus', urdu: 'ذائقہ' }
                ].map((th) => (
                  <button
                    key={th.id}
                    type="button"
                    onClick={() => setPreferredTheme(th.id as any)}
                    className={`p-2.5 rounded-xl text-center border text-xs font-semibold transition-all cursor-pointer ${
                      preferredTheme === th.id
                        ? 'bg-white border-[#1A73E8] text-[#1A73E8] shadow-xs'
                        : 'bg-white/60 border-gray-200 text-gray-700 hover:bg-white'
                    }`}
                  >
                    <span>{th.label}</span>
                    <span className="block font-urdu text-[10px] text-gray-400 font-normal">{th.urdu}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Zu BRT Switch */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#E6F4EA] border border-[#0F9D58]/30 flex items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0F9D58] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Bus className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-bold text-sm text-[#0F9D58] block">
                    Prioritize Zu Peshawar BRT Network
                  </span>
                  <p className="text-gray-600 text-xs mt-0.5 leading-relaxed">
                    Calculates realistic group fares (e.g. PKR 124 for family) and direct walking corridors between stations and heritage gates.
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={allowBrt}
                onClick={() => setAllowBrt(!allowBrt)}
                className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer shrink-0 ${
                  allowBrt ? 'bg-[#0F9D58]' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full bg-white shadow-xs transform transition-transform absolute top-0.5 ${
                    allowBrt ? 'translate-x-6.5' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Error Notice */}
          {errorMsg && (
            <div className="p-5 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 text-xs sm:text-sm space-y-2">
              <div className="flex items-center gap-2 font-bold text-amber-800">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
                <span>Constraint Notice</span>
              </div>
              <p className="leading-relaxed">{errorMsg}</p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setBudgetLimitPKR(Math.max(budgetLimitPKR + 2500, 5000))}
                  className="text-xs font-bold text-[#1A73E8] underline hover:text-[#1557B0] cursor-pointer"
                >
                  Increase budget by PKR 2,500 and retry
                </button>
              </div>
            </div>
          )}

          {/* Action CTA */}
          <div className="pt-4 border-t border-gray-100">
            <button
              type="button"
              disabled={loading}
              onClick={handleGeneratePlan}
              className="w-full py-4 px-6 rounded-2xl bg-[#1A73E8] hover:bg-[#1557B0] disabled:bg-gray-300 text-white font-bold text-base transition-all duration-200 shadow-md hover:shadow-lg shadow-[#1A73E8]/20 flex items-center justify-center gap-2.5 cursor-pointer"
            >
              {loading ? (
                <>
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Verifying Schedules & Creating Dual Itineraries...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 text-[#FBBC04]" />
                  <span>Create My Day Plan (2 Curated Options)</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
