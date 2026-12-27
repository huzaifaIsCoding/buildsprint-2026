import React, { useState } from 'react';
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
  Compass
} from 'lucide-react';
import { GroupProfile, PlanRequest, PlanResponse, ExperienceCategory } from '../types';

interface PlanProps {
  onPlanComplete: (response: PlanResponse, request: PlanRequest) => void;
  preselectedCategory?: ExperienceCategory;
}

const INTERESTS: { id: ExperienceCategory; label: string; urdu: string; icon: string }[] = [
  { id: 'heritage', label: 'Cultural Heritage', urdu: 'تاریخ و نوادرات', icon: '🏛️' },
  { id: 'food', label: 'Food & Dastarkhwan', urdu: 'کھانے اور کباب', icon: '🍖' },
  { id: 'craft', label: 'Artisan Craft & Bazaars', urdu: 'دستکاری و چپل', icon: '🏺' },
  { id: 'nature', label: 'Nature & Parks', urdu: 'فطرت اور باغات', icon: '🌲' },
  { id: 'social', label: 'Chai & Storytelling', urdu: 'چائے اور بیٹھک', icon: '☕' },
  { id: 'recreation', label: 'Recreation & Play', urdu: 'تفریح اور کھیل', icon: '🎡' }
];

const PRESETS = [
  {
    name: 'Dastarkhwan Gastronomy Trail',
    urdu: 'پشاوری دسترخوان کا سفر',
    adults: 2,
    children: 0,
    seniors: 0,
    interests: ['food', 'social'] as ExperienceCategory[],
    budget: 6500,
    startTime: '11:00',
    endTime: '18:00',
    mobility: false,
    theme: 'food' as const
  },
  {
    name: 'Silk Route & Gandhara Heritage',
    urdu: 'گندھارا اور شاہراہِ ریشم',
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
    name: 'Accessible Family Green Promenade',
    urdu: 'خاندانی اور معذور دوست تفریح',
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

export const Plan: React.FC<PlanProps> = ({ onPlanComplete, preselectedCategory }) => {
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
  const [visitDate, setVisitDate] = useState<string>('2026-12-28'); // Monday
  const [startTime, setStartTime] = useState<string>('09:30');
  const [endTime, setEndTime] = useState<string>('18:00');

  // Transit & Theme
  const [allowBrt, setAllowBrt] = useState<boolean>(true);
  const [preferredTheme, setPreferredTheme] = useState<'heritage' | 'food' | 'balanced'>('balanced');

  // Execution states
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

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
    const d = new Date(dateString);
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
      allowBrt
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
      setErrorMsg('Network error connecting to Rawaan planning engine. Ensure server is running on port 3001.');
      setLoading(false);
    }
  };

  const totalPeople = adults + children + seniors;
  const isFriday = getDayOfWeek(visitDate) === 'Friday';

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      {/* Header */}
      <div className="space-y-3 text-center max-w-2xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#C25E38]">
          Deterministic Personalization
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#231712]">
          Build Your Peshawar Experience
        </h1>
        <p className="text-stone-600 text-sm leading-relaxed">
          Specify your group, interests, and budget ceiling. Rawaan verifies opening hours, Friday prayer breaks, Zu BRT connections, and promotional voucher validity with mathematical precision.
        </p>
      </div>

      {/* Preset Fast-Starts */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold text-stone-700">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#C25E38]" />
            <span>Curated Thematic Starting Points</span>
          </span>
          <span className="text-stone-400 font-normal">Click any preset to prefill</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {PRESETS.map((p, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => applyPreset(p)}
              className="p-3.5 rounded-2xl bg-white border border-[#E7DECE] hover:border-[#C25E38] text-left transition-all group shadow-xs cursor-pointer"
            >
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-serif font-bold text-[#231712] group-hover:text-[#C25E38]">
                  {p.name}
                </span>
                <span className="font-urdu text-xs text-[#89381C]">{p.urdu}</span>
              </div>
              <p className="text-[11px] text-stone-500">
                {p.adults + p.children + p.seniors} travelers • PKR {p.budget.toLocaleString()} • {p.startTime}-{p.endTime}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Main Experience Builder Form Card */}
      <div className="p-6 sm:p-10 rounded-3xl bg-white border border-[#E7DECE] shadow-sm space-y-8">
        {/* Section 1: Travelers & Mobility */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-[#E7DECE]">
            <Users className="w-5 h-5 text-[#C25E38]" />
            <h3 className="font-serif text-lg font-bold text-[#231712]">
              1. Group Composition & Mobility
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Adults */}
            <div className="p-4 rounded-xl bg-[#FBF8F3] border border-[#E7DECE] space-y-2">
              <span className="text-xs font-semibold text-stone-700">Adults (Age 12-64)</span>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setAdults(Math.max(1, adults - 1))}
                  className="w-9 h-9 rounded-lg bg-white border border-stone-300 font-bold text-stone-700 hover:bg-stone-100 flex items-center justify-center cursor-pointer"
                >
                  -
                </button>
                <span className="font-serif text-xl font-bold text-stone-900">{adults}</span>
                <button
                  type="button"
                  onClick={() => setAdults(Math.min(10, adults + 1))}
                  className="w-9 h-9 rounded-lg bg-white border border-stone-300 font-bold text-stone-700 hover:bg-stone-100 flex items-center justify-center cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Children */}
            <div className="p-4 rounded-xl bg-[#FBF8F3] border border-[#E7DECE] space-y-2">
              <span className="text-xs font-semibold text-stone-700">Children (Under 12)</span>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setChildren(Math.max(0, children - 1))}
                  className="w-9 h-9 rounded-lg bg-white border border-stone-300 font-bold text-stone-700 hover:bg-stone-100 flex items-center justify-center cursor-pointer"
                >
                  -
                </button>
                <span className="font-serif text-xl font-bold text-stone-900">{children}</span>
                <button
                  type="button"
                  onClick={() => setChildren(Math.min(10, children + 1))}
                  className="w-9 h-9 rounded-lg bg-white border border-stone-300 font-bold text-stone-700 hover:bg-stone-100 flex items-center justify-center cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Seniors */}
            <div className="p-4 rounded-xl bg-[#FBF8F3] border border-[#E7DECE] space-y-2">
              <span className="text-xs font-semibold text-stone-700">Seniors (Age 65+)</span>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setSeniors(Math.max(0, seniors - 1))}
                  className="w-9 h-9 rounded-lg bg-white border border-stone-300 font-bold text-stone-700 hover:bg-stone-100 flex items-center justify-center cursor-pointer"
                >
                  -
                </button>
                <span className="font-serif text-xl font-bold text-stone-900">{seniors}</span>
                <button
                  type="button"
                  onClick={() => setSeniors(Math.min(10, seniors + 1))}
                  className="w-9 h-9 rounded-lg bg-white border border-stone-300 font-bold text-stone-700 hover:bg-stone-100 flex items-center justify-center cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Mobility Constraint Switch */}
          <div className="p-4 rounded-2xl bg-[#FBF8F3] border border-[#E7DECE] flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#059669]/10 text-[#059669] flex items-center justify-center shrink-0">
                <Accessibility className="w-5 h-5" />
              </div>
              <div>
                <span className="font-serif font-bold text-sm text-[#231712]">
                  Wheelchair or Limited Mobility Protection
                </span>
                <p className="text-stone-500 text-xs">
                  Filters out venues with steep multi-flight stone staircases (such as Sethi House basement or Gor Khatri cellars) for safe, step-free access.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMobilityConstraint(!mobilityConstraint)}
              className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                mobilityConstraint ? 'bg-[#059669]' : 'bg-stone-300'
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

        {/* Section 2: Interests & Experiences */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-[#E7DECE]">
            <Compass className="w-5 h-5 text-[#C25E38]" />
            <h3 className="font-serif text-lg font-bold text-[#231712]">
              2. Cultural Interests & Flavor
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {INTERESTS.map((interest) => {
              const active = selectedInterests.includes(interest.id);
              return (
                <button
                  key={interest.id}
                  type="button"
                  onClick={() => toggleInterest(interest.id)}
                  className={`p-4 rounded-xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
                    active
                      ? 'bg-[#C25E38]/10 border-[#C25E38] text-[#89381C] shadow-xs'
                      : 'bg-[#FBF8F3] border-[#E7DECE] text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  <span className="text-xl">{interest.icon}</span>
                  <div className="flex-1">
                    <p className="font-serif font-bold text-xs sm:text-sm text-[#231712]">{interest.label}</p>
                    <p className="font-urdu text-[11px] text-[#C25E38]">{interest.urdu}</p>
                  </div>
                  {active && <Check className="w-4 h-4 text-[#C25E38]" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Section 3: Budget Ceiling in PKR */}
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#E7DECE]">
            <div className="flex items-center gap-2">
              <Coins className="w-5 h-5 text-[#C25E38]" />
              <h3 className="font-serif text-lg font-bold text-[#231712]">
                3. Total Group Budget Ceiling
              </h3>
            </div>
            <div className="text-right">
              <span className="font-serif text-2xl font-bold text-[#C25E38]">
                PKR {budgetLimitPKR.toLocaleString()}
              </span>
              <span className="text-[11px] text-stone-500 block">
                (~PKR {Math.round(budgetLimitPKR / Math.max(1, totalPeople)).toLocaleString()}/person)
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <input
              type="range"
              min="1500"
              max="35000"
              step="500"
              value={budgetLimitPKR}
              onChange={(e) => setBudgetLimitPKR(Number(e.target.value))}
              className="w-full accent-[#C25E38] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-stone-400 font-mono">
              <span>PKR 1,500</span>
              <span>PKR 10,000</span>
              <span>PKR 20,000</span>
              <span>PKR 35,000+</span>
            </div>
            <p className="text-xs text-stone-500 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Strict deterministic check: The generated itinerary will never exceed this ceiling.</span>
            </p>
          </div>
        </div>

        {/* Section 4: Timing & Planned Visit Date */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-[#E7DECE]">
            <Clock className="w-5 h-5 text-[#C25E38]" />
            <h3 className="font-serif text-lg font-bold text-[#231712]">
              4. Schedule, Date & Transit
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Planned Visit Date */}
            <div className="p-3.5 rounded-xl bg-[#FBF8F3] border border-[#E7DECE] space-y-1">
              <span className="text-xs font-semibold text-stone-700 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#C25E38]" />
                <span>Planned Visit Date</span>
              </span>
              <input
                type="date"
                value={visitDate}
                onChange={(e) => setVisitDate(e.target.value)}
                className="w-full bg-white border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs text-stone-900 outline-none"
              />
              <span className="text-[10px] text-stone-500 block font-medium">
                Day: <strong>{getDayOfWeek(visitDate)}</strong> {isFriday && '(Jummah prayer pause: 12:45-14:15)'}
              </span>
            </div>

            {/* Start Time */}
            <div className="p-3.5 rounded-xl bg-[#FBF8F3] border border-[#E7DECE] space-y-1">
              <span className="text-xs font-semibold text-stone-700">Start Time</span>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full bg-white border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs text-stone-900 outline-none"
              />
              <span className="text-[10px] text-stone-500 block">Morning departure recommended</span>
            </div>

            {/* End Time */}
            <div className="p-3.5 rounded-xl bg-[#FBF8F3] border border-[#E7DECE] space-y-1">
              <span className="text-xs font-semibold text-stone-700">Target Conclusion Time</span>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full bg-white border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs text-stone-900 outline-none"
              />
              <span className="text-[10px] text-stone-500 block">Plan strictly concludes before this</span>
            </div>
          </div>

          {/* Zu BRT Switch */}
          <div className="p-4 rounded-xl bg-[#059669]/5 border border-[#059669]/20 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Bus className="w-5 h-5 text-[#059669] shrink-0" />
              <div>
                <span className="font-semibold text-xs text-[#047857]">
                  Prioritize Zu Peshawar BRT Transit Corridor
                </span>
                <p className="text-[11px] text-stone-600">
                  Calculates real group transit fares (PKR 124 for family) and door-to-station walk times.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setAllowBrt(!allowBrt)}
              className={`w-10 h-5 rounded-full transition-colors relative cursor-pointer ${
                allowBrt ? 'bg-[#059669]' : 'bg-stone-300'
              }`}
            >
              <span
                className={`w-4 h-4 rounded-full bg-white shadow-xs transform transition-transform absolute top-0.5 ${
                  allowBrt ? 'translate-x-5.5' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Error / Diagnostic Alert */}
        {errorMsg && (
          <div className="p-5 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 text-xs sm:text-sm space-y-2">
            <div className="flex items-center gap-2 font-bold text-amber-800">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
              <span>Constraint Validation Notice</span>
            </div>
            <p className="leading-relaxed">{errorMsg}</p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setBudgetLimitPKR(Math.max(budgetLimitPKR + 2500, 5000))}
                className="text-xs font-bold text-[#C25E38] underline hover:text-[#9F4522] cursor-pointer"
              >
                Increase budget by PKR 2,500 and retry
              </button>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div className="pt-4 border-t border-[#E7DECE]">
          <button
            type="button"
            disabled={loading}
            onClick={handleGeneratePlan}
            className="w-full py-4 rounded-2xl bg-[#C25E38] hover:bg-[#9F4522] disabled:bg-stone-300 text-white font-medium text-base transition-all shadow-md hover:shadow-lg shadow-[#C25E38]/20 flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Validating Constraints & Orchestrating Itineraries...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-amber-200" />
                <span>Generate Dual Verified Itineraries</span>
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
