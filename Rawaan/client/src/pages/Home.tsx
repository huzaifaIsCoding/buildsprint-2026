import React, { useState } from 'react';
import {
  ArrowRight,
  Compass,
  Sparkles,
  CloudRain,
  Building2,
  Clock,
  CheckCircle2,
  RefreshCw,
  Utensils,
  Landmark,
  TreePine,
  Users,
  MapPin,
  ShieldCheck
} from 'lucide-react';
import { ExperienceCategory } from '../types';
import { DevFestRainbowTrack } from '../components/common/CulturalGraphics';

interface HomeProps {
  onNavigate: (tab: 'home' | 'explore' | 'plan' | 'results' | 'journey', category?: ExperienceCategory) => void;
}

interface MoodOption {
  id: ExperienceCategory;
  title: string;
  urdu: string;
  tagline: string;
  image: string;
  spots: string[];
  accentBorder: string;
  ringColor: string;
  badgeBg: string;
  badgeText: string;
  icon: React.ReactNode;
}

const MOODS: MoodOption[] = [
  {
    id: 'food',
    title: 'Legendary Food',
    urdu: 'کھانے اور کباب',
    tagline: 'Charcoal Shinwari karahi, spiced chapli kebabs, and hot tandoor naan.',
    image: '/assets/images/shinwari-karahi-grill.jpg',
    spots: ['Namak Mandi', 'Qissa Khwani Tea', 'Charsadda Flatbreads'],
    accentBorder: 'border-[#EA4335]',
    ringColor: 'ring-[#EA4335]/20',
    badgeBg: 'bg-[#FCE8E6]',
    badgeText: 'text-[#EA4335]',
    icon: <Utensils className="w-4 h-4 text-[#EA4335]" />
  },
  {
    id: 'heritage',
    title: 'Silk Road Heritage',
    urdu: 'تاریخ و نوادرات',
    tagline: '1884 Pinjrakari havelis, Gandharan stone art, and ancient city gates.',
    image: '/assets/images/sethi-house-haveli.jpg',
    spots: ['Sethi House Haveli', 'Peshawar Museum', 'Gor Khatri Gate'],
    accentBorder: 'border-[#FBBC04]',
    ringColor: 'ring-[#FBBC04]/25',
    badgeBg: 'bg-[#FEF7E0]',
    badgeText: 'text-[#B06000]',
    icon: <Landmark className="w-4 h-4 text-[#B06000]" />
  },
  {
    id: 'nature',
    title: 'Nature & Strolls',
    urdu: 'فطرت اور باغات',
    tagline: 'Mughal red-brick college lawns, serene lakes, and mountain breezes.',
    image: '/assets/images/islamia-college-peshawar.jpg',
    spots: ['Islamia College Oval', 'Tatara Park Lake', 'Shahi Bagh Lawn'],
    accentBorder: 'border-[#0F9D58]',
    ringColor: 'ring-[#0F9D58]/20',
    badgeBg: 'bg-[#E6F4EA]',
    badgeText: 'text-[#0F9D58]',
    icon: <TreePine className="w-4 h-4 text-[#0F9D58]" />
  },
  {
    id: 'social',
    title: 'Family & Easy Pacing',
    urdu: 'خاندانی تفریح',
    tagline: 'Step-free havelis, shaded storytelling courtyards, and gentle transit.',
    image: '/assets/images/qahwa-tea-bazaar.jpg',
    spots: ['Cantonment Gardens', 'Storyteller Samovar', 'Museum Galleries'],
    accentBorder: 'border-[#1A73E8]',
    ringColor: 'ring-[#1A73E8]/20',
    badgeBg: 'bg-[#E8F0FE]',
    badgeText: 'text-[#1A73E8]',
    icon: <Users className="w-4 h-4 text-[#1A73E8]" />
  }
];

interface DisruptionScenario {
  id: string;
  icon: React.ReactNode;
  label: string;
  condition: string;
  originalStop: {
    title: string;
    type: string;
    issue: string;
  };
  adaptedStop: {
    title: string;
    type: string;
    reason: string;
  };
  reassurance: string;
}

const REPLAN_SCENARIOS: DisruptionScenario[] = [
  {
    id: 'rain',
    icon: <CloudRain className="w-4 h-4 text-[#1A73E8]" />,
    label: 'Afternoon Rain',
    condition: 'Sudden rain shower at 2:00 PM',
    originalStop: {
      title: 'Bagh-e-Naran Family Walk',
      type: 'Outdoor park & rose gardens',
      issue: 'Open lawn unsuitable during heavy downpour'
    },
    adaptedStop: {
      title: 'Peshawar Museum Gandhara Hall',
      type: 'Fully indoor Greco-Buddhist gallery',
      reason: '12 min away via Zu BRT, sheltered, step-free access'
    },
    reassurance: 'Zero budget overrun • Same return time'
  },
  {
    id: 'closure',
    icon: <Building2 className="w-4 h-4 text-[#EA4335]" />,
    label: 'Early Venue Closure',
    condition: 'Sethi House closes early for timber conservation',
    originalStop: {
      title: 'Sethi House Haveli Complex',
      type: 'Historic timber haveli',
      issue: 'Gate closed for conservation treatment'
    },
    adaptedStop: {
      title: 'Mahabat Khan Mosque Cloister',
      type: '17th-century Mughal white-marble court',
      reason: '450m walking detour, historic fresco ceilings, open to visitors'
    },
    reassurance: 'Zero additional transit fare • Heritage theme preserved'
  },
  {
    id: 'traffic',
    icon: <Clock className="w-4 h-4 text-[#FBBC04]" />,
    label: 'Rush-Hour Traffic',
    condition: 'Grand Trunk Road gridlock near Chamkani',
    originalStop: {
      title: 'Ring Road Karahi Dastarkhwan',
      type: 'Outskirt open-flame restaurant',
      issue: '45-minute estimated surface traffic delay'
    },
    adaptedStop: {
      title: 'Saddar High Street Shinwari Karahi',
      type: 'Direct Zu BRT Corridor 1 access',
      reason: 'Dedicated bus corridor bypasses all road congestion'
    },
    reassurance: 'Saves 25 minutes • Transit covered by Zu BRT pass'
  }
];

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [selectedMood, setSelectedMood] = useState<ExperienceCategory>('food');
  const [activeScenarioId, setActiveScenarioId] = useState<string>('rain');

  const currentMood = MOODS.find((m) => m.id === selectedMood) || MOODS[0];
  const currentScenario = REPLAN_SCENARIOS.find((s) => s.id === activeScenarioId) || REPLAN_SCENARIOS[0];

  return (
    <div className="space-y-24 sm:space-y-32">
      {/* =========================================================================
          SECTION 1: ARTISTIC HERO
          Clean, literary, visually memorable editorial introduction.
          No complicated dashboard inside the hero.
          ========================================================================= */}
      <section className="relative pt-2 sm:pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Headline, one supporting sentence, and primary actions */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-gray-200 text-gray-700 text-xs font-medium shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#EA4335]" />
              <span className="font-urdu text-sm text-[#EA4335]">رواں • پشاور</span>
              <span className="text-gray-300">|</span>
              <span className="text-gray-600">Peshawar in Motion</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-[4.25rem] font-normal tracking-tight text-gray-900 leading-[1.08]">
              Three thousand years of stories.{' '}
              <span className="devfest-gradient-text block sm:inline">One effortless day.</span>
            </h1>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-xl font-sans">
              Explore ancient havelis, fragrant tea alleys, and legendary food streets with honest spending math and transit you can trust.
            </p>

            {/* Clear Primary Planning & Exploration Actions */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                onClick={() => onNavigate('plan')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white font-semibold text-sm transition-all shadow-md hover:shadow-lg shadow-[#1A73E8]/20 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-200" />
                <span>Plan Your Journey</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('explore')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 font-medium text-sm transition-all shadow-2xs cursor-pointer"
              >
                <Compass className="w-4 h-4 text-[#EA4335]" />
                <span>Discover All Spots</span>
              </button>
            </div>

            {/* Grounding Reassurance Indicators (Responsive & Clean) */}
            <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-500">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0F9D58] shrink-0" />
                <span>Authentic Peshawar landmarks</span>
              </span>
              <span className="text-gray-300 hidden sm:inline">•</span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#1A73E8] shrink-0" />
                <span>Realistic PKR budget estimates</span>
              </span>
              <span className="text-gray-300 hidden sm:inline">•</span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#EA4335] shrink-0" />
                <span>Zu BRT transit guidance</span>
              </span>
            </div>
          </div>

          {/* Right Column: Custom Photographic Editorial Composition */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Arch Silhouette Frame Holding Golden Hour Qissa Khwani Morning Scene */}
              <div className="arch-frame relative h-[420px] sm:h-[480px] bg-stone-900 border border-gray-200 shadow-xl overflow-hidden group">
                <img
                  src="/assets/peshawar-hero.png"
                  alt="Morning green tea in historic Qissa Khwani teahouse, Peshawar"
                  className="w-full h-full object-cover photo-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

                {/* Cultural Heritage Stamp Badge - Centered at arch dome */}
                <div className="absolute top-6 left-1/2 -translate-x-1/2 z-10 w-max">
                  <div className="px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-white/40 text-gray-900 text-xs font-semibold shadow-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#EA4335]" />
                    <span className="font-urdu text-sm">قصہ خوانی</span>
                    <span className="text-gray-400">•</span>
                    <span>Old City</span>
                  </div>
                </div>

                {/* Bottom Poetic Inscription with safe padding above floating badge */}
                <div className="absolute bottom-16 inset-x-6 text-white space-y-1">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-amber-200">
                    Living Heritage
                  </span>
                  <p className="font-serif text-lg sm:text-xl font-normal text-stone-100 leading-snug">
                    Where copper samovars brew green cardamom tea under carved deodar balconies.
                  </p>
                </div>
              </div>

              {/* Floating Miniature Cultural Token */}
              <div className="absolute -bottom-4 right-4 sm:right-6 bg-white px-4 py-3 rounded-2xl border border-gray-200 shadow-lg flex items-center gap-3 z-20">
                <div className="w-9 h-9 rounded-xl bg-[#FEF7E0] text-[#B06000] flex items-center justify-center shrink-0">
                  <Landmark className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-900">32 Curated Experiences</p>
                  <p className="text-[11px] text-gray-500 font-urdu">تاریخ، دستکاری اور روایات</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: WHAT'S YOUR MOOD?
          Interactive mood selector that directly influences the planner.
          ========================================================================= */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#1A73E8] block">
              Tailored Discovery
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-gray-900 mt-1">
              What’s your mood today?
            </h2>
          </div>
          <p className="text-sm text-gray-600 max-w-md">
            Choose an experience to start. Your selection shapes your itinerary right away.
          </p>
        </div>

        {/* 4 Interactive Mood Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MOODS.map((mood) => {
            const isSelected = selectedMood === mood.id;
            return (
              <div
                key={mood.id}
                onClick={() => setSelectedMood(mood.id)}
                className={`group relative rounded-2xl p-5 border transition-all cursor-pointer bg-white flex flex-col justify-between ${
                  isSelected
                    ? `${mood.accentBorder} border-2 shadow-md ring-2 ${mood.ringColor}`
                    : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                }`}
              >
                <div className="space-y-3.5">
                  {/* Photo Thumbnail with High-Contrast Gradient */}
                  <div className="relative h-36 rounded-xl overflow-hidden bg-stone-900">
                    <img
                      src={mood.image}
                      alt={mood.title}
                      className="w-full h-full object-cover photo-zoom"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white">
                      <span className="text-xs font-bold drop-shadow-xs">{mood.title}</span>
                      <span className="font-urdu text-xs text-amber-200 drop-shadow-xs">{mood.urdu}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {mood.tagline}
                  </p>

                  {/* Example Spots */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {mood.spots.map((s, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-700 text-[10px] font-medium"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Bottom CTA */}
                <div className="pt-4 mt-3 border-t border-gray-100 flex items-center justify-between">
                  <span className={`text-xs font-semibold flex items-center gap-1.5 ${mood.badgeText}`}>
                    {mood.icon}
                    <span>{isSelected ? 'Active Choice' : 'Select Theme'}</span>
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate('plan', mood.id);
                    }}
                    className={`p-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#1A73E8] text-white hover:bg-[#1557B0]'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                    title={`Plan with ${mood.title}`}
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Mood Action Banner */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-gray-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className={`w-10 h-10 rounded-xl ${currentMood.badgeBg} flex items-center justify-center shrink-0`}>
              {currentMood.icon}
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900">
                Ready to plan for {currentMood.title}?
              </p>
              <p className="text-xs text-gray-500">
                We'll tailor your route around {currentMood.spots.join(', ')}.
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigate('plan', currentMood.id)}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white text-xs font-semibold transition-all shadow-xs cursor-pointer whitespace-nowrap"
          >
            <span>Plan a {currentMood.title} Day</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: DISCOVER PESHAWAR
          Curated visual collection of local experiences without walls of text.
          ========================================================================= */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0F9D58] block">
              Curated Highlights
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-gray-900 mt-1">
              Discover Peshawar
            </h2>
          </div>

          <button
            onClick={() => onNavigate('explore')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A73E8] hover:text-[#1557B0] transition-colors cursor-pointer"
          >
            <span>Browse all 32 spots in Explore</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 4 Flagship Landmark Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Landmark 1: Sethi House */}
          <div
            onClick={() => onNavigate('explore')}
            className="group rounded-2xl overflow-hidden border border-gray-200 bg-white transition-all hover:shadow-md cursor-pointer flex flex-col justify-between"
          >
            <div className="relative h-48 overflow-hidden bg-stone-900">
              <img
                src="/assets/images/sethi-house-haveli.jpg"
                alt="Sethi House Haveli Complex"
                className="w-full h-full object-cover photo-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-medium border border-white/20">
                  Old City
                </span>
              </div>
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <span className="font-urdu text-xs text-amber-200 block">سیٹھی ہاؤس حویلی</span>
                <h4 className="text-base font-bold">Sethi House Complex</h4>
              </div>
            </div>
            <div className="p-4 space-y-2 text-xs text-gray-600">
              <p className="leading-relaxed">
                1884 deodar timber jharokas, hand-carved ceilings, and colorful stained glass.
              </p>
              <div className="flex items-center justify-between text-[11px] text-gray-500 pt-2 border-t border-gray-100">
                <span>Best in morning light</span>
                <span className="font-semibold text-[#1A73E8] group-hover:underline">Explore spot →</span>
              </div>
            </div>
          </div>

          {/* Landmark 2: Peshawar Museum */}
          <div
            onClick={() => onNavigate('explore')}
            className="group rounded-2xl overflow-hidden border border-gray-200 bg-white transition-all hover:shadow-md cursor-pointer flex flex-col justify-between"
          >
            <div className="relative h-48 overflow-hidden bg-stone-900">
              <img
                src="/assets/images/peshawar-museum.jpg"
                alt="Peshawar Museum"
                className="w-full h-full object-cover photo-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-medium border border-white/20">
                  Saddar Cantt
                </span>
              </div>
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <span className="font-urdu text-xs text-amber-200 block">پشاور عجائب گھر</span>
                <h4 className="text-base font-bold">Peshawar Museum</h4>
              </div>
            </div>
            <div className="p-4 space-y-2 text-xs text-gray-600">
              <p className="leading-relaxed">
                The world’s premier Gandhara Greco-Buddhist collection in a red-brick colonial hall.
              </p>
              <div className="flex items-center justify-between text-[11px] text-gray-500 pt-2 border-t border-gray-100">
                <span>Fully accessible</span>
                <span className="font-semibold text-[#1A73E8] group-hover:underline">Explore spot →</span>
              </div>
            </div>
          </div>

          {/* Landmark 3: Islamia College */}
          <div
            onClick={() => onNavigate('explore')}
            className="group rounded-2xl overflow-hidden border border-gray-200 bg-white transition-all hover:shadow-md cursor-pointer flex flex-col justify-between"
          >
            <div className="relative h-48 overflow-hidden bg-stone-900">
              <img
                src="/assets/images/islamia-college-peshawar.jpg"
                alt="Islamia College Peshawar"
                className="w-full h-full object-cover photo-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-medium border border-white/20">
                  University Road
                </span>
              </div>
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <span className="font-urdu text-xs text-amber-200 block">اسلامیہ کالج</span>
                <h4 className="text-base font-bold">Islamia College Lawn</h4>
              </div>
            </div>
            <div className="p-4 space-y-2 text-xs text-gray-600">
              <p className="leading-relaxed">
                1913 Victorian-Mughal brick arches under the iconic clock tower, ideal for sunset tea.
              </p>
              <div className="flex items-center justify-between text-[11px] text-gray-500 pt-2 border-t border-gray-100">
                <span>Sunset promenade</span>
                <span className="font-semibold text-[#1A73E8] group-hover:underline">Explore spot →</span>
              </div>
            </div>
          </div>

          {/* Landmark 4: Namak Mandi Shinwari */}
          <div
            onClick={() => onNavigate('explore')}
            className="group rounded-2xl overflow-hidden border border-gray-200 bg-white transition-all hover:shadow-md cursor-pointer flex flex-col justify-between"
          >
            <div className="relative h-48 overflow-hidden bg-stone-900">
              <img
                src="/assets/images/shinwari-karahi-grill.jpg"
                alt="Namak Mandi Karahi"
                className="w-full h-full object-cover photo-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-medium border border-white/20">
                  Ring Road
                </span>
              </div>
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <span className="font-urdu text-xs text-amber-200 block">نمک منڈی شنواری</span>
                <h4 className="text-base font-bold">Namak Mandi Karahi</h4>
              </div>
            </div>
            <div className="p-4 space-y-2 text-xs text-gray-600">
              <p className="leading-relaxed">
                Tender mountain mutton cooked over roaring charcoal in rendered fat and rock salt.
              </p>
              <div className="flex items-center justify-between text-[11px] text-gray-500 pt-2 border-t border-gray-100">
                <span>Evening dinner</span>
                <span className="font-semibold text-[#1A73E8] group-hover:underline">Explore spot →</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: PLANS CHANGE. SO DO WE.
          Interactive demonstration of adaptive replanning, clearly identified as an example.
          ========================================================================= */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-semibold mb-2">
              <RefreshCw className="w-3 h-3 text-amber-600" />
              <span>Interactive Demonstration</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-gray-900">
              Plans change. So do we.
            </h2>
          </div>
          <p className="text-sm text-gray-600 max-w-md">
            Peshawar is a living city. See how Rawaan re-routes your day when unexpected surprises happen.
          </p>
        </div>

        {/* Interactive Demonstration Box */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-xs space-y-6">
          {/* Scenario Tab Buttons */}
          <div className="flex flex-wrap gap-2 pb-2 border-b border-gray-100">
            {REPLAN_SCENARIOS.map((scenario) => {
              const isActive = activeScenarioId === scenario.id;
              return (
                <button
                  key={scenario.id}
                  onClick={() => setActiveScenarioId(scenario.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-2 ${
                    isActive
                      ? 'bg-gray-900 text-white shadow-xs'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}
                >
                  {scenario.icon}
                  <span>{scenario.label}</span>
                </button>
              );
            })}
          </div>

          {/* Condition Notification */}
          <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200/80 text-xs text-amber-900 flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
            <span className="font-semibold">Simulated Disruption:</span>
            <span>{currentScenario.condition}</span>
          </div>

          {/* Before & After Interactive Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {/* Original Stop (Disrupted) */}
            <div className="p-5 rounded-xl border border-red-200 bg-red-50/30 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-red-600">
                  Original Stop
                </span>
                <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-700 text-[10px] font-semibold">
                  Affected
                </span>
              </div>
              <h4 className="text-base font-bold text-gray-900">
                {currentScenario.originalStop.title}
              </h4>
              <p className="text-xs text-gray-600">
                {currentScenario.originalStop.type}
              </p>
              <div className="pt-2 text-xs text-red-700 font-medium">
                ⚠️ {currentScenario.originalStop.issue}
              </div>
            </div>

            {/* Adapted Stop (Rawaan Replan) */}
            <div className="p-5 rounded-xl border border-emerald-200 bg-emerald-50/30 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  Rawaan Adaptive Alternative
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  Substitute Ready
                </span>
              </div>
              <h4 className="text-base font-bold text-gray-900">
                {currentScenario.adaptedStop.title}
              </h4>
              <p className="text-xs text-gray-600">
                {currentScenario.adaptedStop.type}
              </p>
              <div className="pt-2 text-xs text-emerald-800 font-medium">
                ✨ {currentScenario.adaptedStop.reason}
              </div>
            </div>
          </div>

          {/* Bottom Reassurance Banner */}
          <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-gray-600">
            <div className="flex items-center gap-2 text-gray-700">
              <CheckCircle2 className="w-4 h-4 text-[#0F9D58] shrink-0" />
              <span>Constraint Protection: <strong>{currentScenario.reassurance}</strong></span>
            </div>

            <span className="text-gray-400 text-[11px]">
              Any live itinerary modification requires your explicit approval.
            </span>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: FINAL CALL TO ACTION
          Warm, encouraging invitation to begin their journey.
          ========================================================================= */}
      <section className="rounded-3xl bg-[#111827] text-white p-8 sm:p-12 relative overflow-hidden border border-gray-800 shadow-xl">
        <div className="absolute top-0 inset-x-0">
          <DevFestRainbowTrack height="h-[4px]" />
        </div>
        <div className="absolute -right-16 -bottom-16 w-64 h-64 rounded-full bg-[#1A73E8]/10 blur-3xl pointer-events-none" />

        <div className="max-w-2xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 text-amber-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Peshawar Awaits</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-normal leading-tight text-white">
            Three thousand years of stories. Start your day in Peshawar.
          </h2>

          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            Curate an authentic journey with transparent pricing, realistic pacing, and verified local transit.
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-3.5">
            <button
              onClick={() => onNavigate('plan')}
              className="px-7 py-3.5 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white font-semibold text-xs sm:text-sm transition-all shadow-md cursor-pointer flex items-center gap-2"
            >
              <span>Start Planning Your Day</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigate('explore')}
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-medium text-xs sm:text-sm transition-all cursor-pointer"
            >
              Explore All Experiences
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
