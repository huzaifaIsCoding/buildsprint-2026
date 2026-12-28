import React, { useState } from 'react';
import {
  ArrowRight,
  Sparkles,
  MapPin,
  Bus,
  Clock,
  ShieldCheck,
  Utensils,
  Landmark,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { DevFestRainbowTrack } from '../components/common/CulturalGraphics';

interface HomeProps {
  onNavigate: (tab: 'home' | 'explore' | 'plan' | 'results' | 'journey') => void;
}

interface ClusterFeature {
  id: string;
  name: string;
  urdu: string;
  tagline: string;
  description: string;
  image: string;
  signatureDish: string;
  highlights: string[];
  transitStation: string;
  mood: string;
  colorScheme: 'yellow' | 'blue' | 'cyan' | 'purple' | 'red' | 'green';
}

const CLUSTERS: ClusterFeature[] = [
  {
    id: 'old-city',
    name: 'Old City (Andar Shehr)',
    urdu: 'اندرونِ شہر پشاور',
    tagline: 'Centuries of silk merchants, carved timber jharokas, and storytelling teahouses.',
    description: 'Encircled by sixteen historic gates, the Old City is Peshawar’s beating heart. Narrow brick alleys open into sunlit haveli courtyards where coppersmiths hammer brass samovars and cardamom green tea drifts from carved wooden balconies.',
    image: '/assets/images/sethi-house-haveli.jpg',
    signatureDish: 'Cardamom Green Qahwa & Peshawari Halwa',
    highlights: ['Sethi House Haveli Complex', 'Gor Khatri Caravanserai', 'Qissa Khwani Bazaar', 'Chowk Yadgar Brass Alleys'],
    transitStation: 'Malik Saad Shaheed BRT Station (Corridor 1)',
    mood: 'Living Silk Road Heritage & Craft',
    colorScheme: 'yellow'
  },
  {
    id: 'saddar',
    name: 'Saddar Cantonment',
    urdu: 'صدر کنٹونمنٹ',
    tagline: 'Colonial Indo-Saracenic avenues, Gandharan masterpieces, and vintage bakeries.',
    description: 'Broad avenues shaded by century-old banyan trees, red-brick colonial colonnades, and the crown jewel of ancient Greco-Buddhist art. A refined corridor where vintage European-style bakeries stand alongside antique bookshops.',
    image: '/assets/images/peshawar-museum.jpg',
    signatureDish: 'Jan’s Bakery Cream Rolls & Peshawari Ice Cream',
    highlights: ['Peshawar Museum (World Gandhara Collection)', 'Saddar Colonial High Street', 'Imperial & Jan’s Historic Bakeries', 'Cantonment Botanical Gardens'],
    transitStation: 'Saddar Bazaar BRT Station (Corridor 1)',
    mood: 'Antiquity, Indo-Saracenic Halls & Vintage Tea',
    colorScheme: 'blue'
  },
  {
    id: 'university',
    name: 'University Road',
    urdu: 'یونیورسٹی روڈ',
    tagline: 'Academic red-brick spires, student bookshops, and literary debate.',
    description: 'Home to the iconic 1913 Islamia College with its sweeping Mughal arches and clock tower featured on Pakistan’s currency. This tree-shaded corridor pulses with youthful intellectual energy, literary open-air cafes, and lush botanic lawns.',
    image: '/assets/images/islamia-college-peshawar.jpg',
    signatureDish: 'Khyber Literary Tea House Chai & Samosa Chaat',
    highlights: ['Islamia College Peshawar (1913 Mughal Landmark)', 'University Campus Oval', 'Bagh-e-Naran Family Park', 'Campus Book Bazaars'],
    transitStation: 'University of Peshawar BRT Station',
    mood: 'Intellectual Majesty & Youthful Culture',
    colorScheme: 'cyan'
  },
  {
    id: 'khyber',
    name: 'Khyber Pass Corridor',
    urdu: 'خیبر کوریڈور',
    tagline: 'The monumental stone threshold between Central Asia and the Subcontinent.',
    description: 'Stand before the monumental Bab-e-Khyber stone gate where Alexander, Babur, and caravans of the ancient Silk Road crossed. A dramatic mountain corridor of storied stone outposts, railway viaducts, and legendary frontier hospitality.',
    image: '/assets/images/bab-e-khyber-gate.jpg',
    signatureDish: 'Tribal Flatbread with Salted Roaster Mutton',
    highlights: ['Bab-e-Khyber Monumental Stone Gateway', 'Jamrud Fort Historical Outpost', 'Khyber Steam Railway Overlook', 'Shagai Frontier Vista'],
    transitStation: 'Karkhano Station with Dedicated Feeder Shuttle',
    mood: 'Epic Frontiers & Mountain Vistas',
    colorScheme: 'purple'
  },
  {
    id: 'ring-road',
    name: 'Ring Road & Namak Mandi',
    urdu: 'رنگ روڈ اور نمک منڈی',
    tagline: 'Sizzling open-fire karahi pits, spiced chapli kebabs, and handcrafted leather sandals.',
    description: 'When dusk settles over Peshawar, charcoal braziers roar across Namak Mandi. Whole cuts of tender Shinwari lamb sizzle in their own rendered fat with pure rock salt, while master cobblers down Charsadda Road hand-stitch iconic traditional chappals.',
    image: '/assets/images/shinwari-karahi-grill.jpg',
    signatureDish: 'Namak Mandi Shinwari Dumbah Karahi & Chapli Kebab',
    highlights: ['Open-Flame Charcoal Karahi Dastarkhwans', 'Charsadda Chappal Master Workshops', 'Tandoor Patteer Naan Pits', 'Spiced Beef Chapli Kebab'],
    transitStation: 'Chamkani Terminal / Ring Road Feeder',
    mood: 'Nocturnal Feasting & Artisan Leatherwork',
    colorScheme: 'red'
  },
  {
    id: 'hayatabad',
    name: 'Hayatabad & Karkhano',
    urdu: 'حیات آباد اور کارخانو',
    tagline: 'Tree-lined contemporary avenues, mountain views, and sprawling trade marts.',
    description: 'Peshawar’s modern residential expanse framed by the rugged foothills of the Khyber range. By day, explore the labyrinthine Karkhano Silk Road spice and dry fruit marts; by evening, stroll the landscaped lakes of Tatara Park.',
    image: '/assets/images/karkhano-spices-bazaar.jpg',
    signatureDish: 'Shinwari Lamb Chops & Afghan Kabuli Pulao',
    highlights: ['Tatara Park & Mountain-View Lake', 'Karkhano Silk & Spice Marts', 'Hayatabad Central Food Street', 'Bagh-e-Khyber Gardens'],
    transitStation: 'Karkhano Terminal / Hayatabad Phase 3 BRT',
    mood: 'Modern Leisure & Bountiful Bazaars',
    colorScheme: 'green'
  }
];

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [activeClusterIndex, setActiveClusterIndex] = useState(0);
  const activeCluster = CLUSTERS[activeClusterIndex];

  return (
    <div className="space-y-20 sm:space-y-28">
      {/* 1. HERO SECTION: EDITORIAL GATEWAY WITH MODERN SPEED TRACK AESTHETIC */}
      <section className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Hero Column: Headline & Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-gray-200 text-gray-700 text-xs font-semibold shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#1A73E8] animate-pulse" />
              <span>Three Millennia of Living Silk Road Heritage</span>
              <span className="text-gray-300">•</span>
              <span className="text-[#EA4335] font-urdu text-[11px]">پشاور</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[4rem] font-bold tracking-tight text-gray-900 leading-[1.08]">
              Three thousand years of stories.{' '}
              <span className="devfest-gradient-text block sm:inline">Navigated with intelligence.</span>
            </h1>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed font-sans max-w-xl">
              Step into hand-carved deodar havelis, fragrant green cardamom tea alleys, and sizzling open-fire dastarkhwans. Rawaan orchestrates your day through Peshawar with honest spending math and real transit timing you can trust.
            </p>

            {/* Primary Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                onClick={() => onNavigate('plan')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white font-medium text-sm transition-all shadow-md hover:shadow-lg shadow-[#1A73E8]/20 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-200" />
                <span className="font-semibold">Plan Your Day in Peshawar</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('explore')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 font-medium text-sm transition-all shadow-2xs cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-[#EA4335]" />
                <span>Explore 32 Curated Spots</span>
              </button>
            </div>

            {/* Curated Route Quick-Starts */}
            <div className="pt-4 border-t border-gray-200 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold uppercase tracking-wider text-gray-500 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FBBC04]" />
                  Curated Day Inspirations:
                </span>
                <span className="text-gray-400 font-urdu text-sm">انتخاباتِ پشاور</span>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                <button
                  onClick={() => onNavigate('plan')}
                  className="px-3.5 py-2 rounded-lg bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 transition-all hover:border-[#1A73E8] hover:text-[#1A73E8] cursor-pointer flex items-center gap-1.5 shadow-2xs"
                >
                  <span>🏛️</span>
                  <span className="font-medium">Silk Road & Old Havelis</span>
                </button>
                <button
                  onClick={() => onNavigate('plan')}
                  className="px-3.5 py-2 rounded-lg bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 transition-all hover:border-[#EA4335] hover:text-[#EA4335] cursor-pointer flex items-center gap-1.5 shadow-2xs"
                >
                  <span>🍲</span>
                  <span className="font-medium">Namak Mandi Gastronomy</span>
                </button>
                <button
                  onClick={() => onNavigate('plan')}
                  className="px-3.5 py-2 rounded-lg bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 transition-all hover:border-[#0F9D58] hover:text-[#0F9D58] cursor-pointer flex items-center gap-1.5 shadow-2xs"
                >
                  <span>🎓</span>
                  <span className="font-medium">Gandhara & Islamia Spires</span>
                </button>
                <button
                  onClick={() => onNavigate('plan')}
                  className="px-3.5 py-2 rounded-lg bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 transition-all hover:border-[#9C27B0] hover:text-[#9C27B0] cursor-pointer flex items-center gap-1.5 shadow-2xs"
                >
                  <span>👨‍👩‍👧</span>
                  <span className="font-medium">Accessible Family Day</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Hero Column: Interactive Day in Peshawar Preview */}
          <div className="lg:col-span-5">
            <div className="devfest-card-rainbow-top rounded-2xl p-6 sm:p-7 relative shadow-sm border border-gray-200 bg-white">
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <div>
                  <span className="text-[11px] uppercase tracking-wider font-bold text-[#1A73E8] block">
                    Realistic Pacing
                  </span>
                  <h3 className="text-xl font-bold text-gray-900">A Day in Peshawar</h3>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  Verified Timeline
                </span>
              </div>

              {/* Sequential Timeline Preview with Authentic Stops */}
              <div className="mt-4 space-y-3.5 text-xs">
                <div className="flex items-start gap-3 group">
                  <span className="font-mono text-[#EA4335] font-bold shrink-0 pt-0.5">08:30 AM</span>
                  <div className="flex-1 pb-3 border-b border-gray-100">
                    <p className="font-semibold text-gray-900 text-sm">Cardamom Qahwa & Kulcha</p>
                    <p className="text-gray-500 text-xs">Qissa Khwani Bazaar of Storytellers • Fresh green tea</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 group">
                  <span className="font-mono text-[#FBBC04] font-bold shrink-0 pt-0.5">11:00 AM</span>
                  <div className="flex-1 pb-3 border-b border-gray-100">
                    <p className="font-semibold text-gray-900 text-sm">Sethi House Haveli Complex</p>
                    <p className="text-gray-500 text-xs">Pinjrakari carved wood balconies & Russian stained glass</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 group">
                  <span className="font-mono text-[#0F9D58] font-bold shrink-0 pt-0.5">01:30 PM</span>
                  <div className="flex-1 pb-3 border-b border-gray-100">
                    <div className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                      <Bus className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Zu BRT to Peshawar Museum</span>
                    </div>
                    <p className="text-gray-500 text-xs">18 min transit • Premier Gandhara Greco-Buddhist collection</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 group">
                  <span className="font-mono text-[#1A73E8] font-bold shrink-0 pt-0.5">04:45 PM</span>
                  <div className="flex-1 pb-3 border-b border-gray-100">
                    <p className="font-semibold text-gray-900 text-sm">Islamia College Sunset Promenade</p>
                    <p className="text-gray-500 text-xs">1913 Mughal red-brick arches & historic campus tea lawn</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 group">
                  <span className="font-mono text-[#EA4335] font-bold shrink-0 pt-0.5">07:30 PM</span>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900 text-sm">Namak Mandi Sizzling Karahi</p>
                    <p className="text-gray-500 text-xs">Shinwari mutton simmered in natural fat & rock salt</p>
                  </div>
                </div>
              </div>

              {/* Bottom Total Summary & Action */}
              <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold block">
                    Estimated Group Total
                  </span>
                  <span className="text-base font-bold text-gray-900">
                    PKR 4,200 <span className="text-xs font-normal text-gray-500">for 2 adults</span>
                  </span>
                </div>

                <button
                  onClick={() => onNavigate('plan')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1A73E8] hover:text-[#1557B0] transition-colors cursor-pointer"
                >
                  <span>Build your own</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THE LIVING GATEWAY: INTERACTIVE 6 SECTORS WITH REAL PHOTOGRAPHY */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#1A73E8] block">
              Curated Cultural Atlas
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-1">
              Peshawar Across Six Living Sectors
            </h2>
          </div>
          <p className="text-sm text-gray-600 max-w-md">
            Peshawar is not a single tourist strip. Each sector possesses its own ancient cadence, architectural style, and culinary soul.
          </p>
        </div>

        {/* Sector Navigation Tabs with DevFest Styling */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-gray-200">
          {CLUSTERS.map((cluster, index) => {
            const isActive = activeClusterIndex === index;
            return (
              <button
                key={cluster.id}
                onClick={() => setActiveClusterIndex(index)}
                className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? 'bg-[#1A73E8] text-white shadow-xs font-semibold'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                <span>{cluster.name.split(' (')[0]}</span>
                <span className={`font-urdu text-xs ${isActive ? 'text-amber-200' : 'text-gray-400'}`}>
                  {cluster.urdu.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Sector Feature Display with Authentic Photography */}
        <div className="devfest-card rounded-2xl overflow-hidden border border-gray-200 shadow-sm bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            {/* Sector Visual Frame with Real Photography */}
            <div className="lg:col-span-6 relative min-h-[340px] sm:min-h-[420px] bg-stone-900 group overflow-hidden">
              <img
                src={activeCluster.image}
                alt={activeCluster.name}
                className="w-full h-full object-cover photo-zoom opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

              {/* Floating Landmark Metadata Badge */}
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-medium border border-white/20">
                  {activeCluster.mood}
                </span>
              </div>

              {/* Bottom Image Caption */}
              <div className="absolute bottom-4 inset-x-4 text-white">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-2xl font-bold">{activeCluster.name}</h3>
                  <span className="font-urdu text-xl text-amber-200">{activeCluster.urdu}</span>
                </div>
                <p className="text-xs text-stone-200 mt-1 line-clamp-2">{activeCluster.tagline}</p>
              </div>
            </div>

            {/* Sector Editorial Story & Highlights */}
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#1A73E8]">
                    Cultural Essence & Life
                  </span>
                  <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                    {activeCluster.description}
                  </p>
                </div>

                {/* Signature Dish Highlight */}
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#FCE8E6] text-[#EA4335] flex items-center justify-center shrink-0">
                    <Utensils className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500">
                      Signature Local Flavor
                    </span>
                    <p className="text-sm font-semibold text-gray-900">
                      {activeCluster.signatureDish}
                    </p>
                  </div>
                </div>

                {/* Key Landmarks in this Sector */}
                <div className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Authentic Landmarks
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {activeCluster.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-gray-800">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0F9D58] shrink-0" />
                        <span className="truncate">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Transit Connectivity & Action */}
              <div className="pt-4 border-t border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <Bus className="w-4 h-4 text-[#0F9D58] shrink-0" />
                  <span className="truncate">{activeCluster.transitStation}</span>
                </div>

                <button
                  onClick={() => onNavigate('plan')}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white text-xs font-semibold transition-all shadow-xs cursor-pointer"
                >
                  <span>Curate route in this sector</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SENSORY TRADITIONS OF PESHAWAR (VISUAL STORYTELLING) */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#EA4335] block">
            Living Silk Road Traditions
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Moments You Will Remember Forever
          </h2>
          <p className="text-sm text-gray-600">
            Peshawar lives through its sensory rituals — the aroma of crushed green cardamom, the warmth of deodar woodwork, and the crackle of open fires.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Moment 1: Qahwa */}
          <div className="group devfest-card rounded-2xl overflow-hidden border border-gray-200 transition-all hover:shadow-md bg-white">
            <div className="relative h-48 overflow-hidden bg-stone-900">
              <img
                src="/assets/images/qahwa-tea-bazaar.jpg"
                alt="Storyteller's Samovar"
                className="w-full h-full object-cover photo-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 text-white">
                <span className="font-urdu text-sm text-amber-200">قصہ خوانی قہوہ</span>
                <h4 className="text-base font-bold">The Storyteller’s Samovar</h4>
              </div>
            </div>
            <div className="p-4 space-y-1.5 text-xs text-gray-600">
              <p className="leading-relaxed">
                Cardamom-infused green tea brewed in bubbling brass samovars, served in clear tulip glasses at Qissa Khwani Bazaar.
              </p>
            </div>
          </div>

          {/* Moment 2: Sethi Woodwork */}
          <div className="group devfest-card rounded-2xl overflow-hidden border border-gray-200 transition-all hover:shadow-md bg-white">
            <div className="relative h-48 overflow-hidden bg-stone-900">
              <img
                src="/assets/images/sethi-house-haveli.jpg"
                alt="Deodar Jharokas"
                className="w-full h-full object-cover photo-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 text-white">
                <span className="font-urdu text-sm text-amber-200">سیٹھی جھروکے</span>
                <h4 className="text-base font-bold">Pinjrakari Deodar Woodwork</h4>
              </div>
            </div>
            <div className="p-4 space-y-1.5 text-xs text-gray-600">
              <p className="leading-relaxed">
                Standing inside Sethi Mohallah’s 1884 havelis, gazing through hand-carved deodar latticework and vibrant Russian stained glass.
              </p>
            </div>
          </div>

          {/* Moment 3: Shinwari Dastarkhwan */}
          <div className="group devfest-card rounded-2xl overflow-hidden border border-gray-200 transition-all hover:shadow-md bg-white">
            <div className="relative h-48 overflow-hidden bg-stone-900">
              <img
                src="/assets/images/shinwari-karahi-grill.jpg"
                alt="Shinwari Karahi"
                className="w-full h-full object-cover photo-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 text-white">
                <span className="font-urdu text-sm text-amber-200">شنواری دسترخوان</span>
                <h4 className="text-base font-bold">The Shinwari Dastarkhwan</h4>
              </div>
            </div>
            <div className="p-4 space-y-1.5 text-xs text-gray-600">
              <p className="leading-relaxed">
                Sitting cross-legged over fresh patteer naan while tender mountain mutton sizzles in cast-iron karahis with rock salt.
              </p>
            </div>
          </div>

          {/* Moment 4: Islamia College Spires */}
          <div className="group devfest-card rounded-2xl overflow-hidden border border-gray-200 transition-all hover:shadow-md bg-white">
            <div className="relative h-48 overflow-hidden bg-stone-900">
              <img
                src="/assets/images/islamia-college-peshawar.jpg"
                alt="Islamia Spires"
                className="w-full h-full object-cover photo-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 text-white">
                <span className="font-urdu text-sm text-amber-200">اسلامیہ کالج پشاور</span>
                <h4 className="text-base font-bold">1913 Academic Spires</h4>
              </div>
            </div>
            <div className="p-4 space-y-1.5 text-xs text-gray-600">
              <p className="leading-relaxed">
                Strolling through manicured lawns framed by Victorian-Mughal brick arches under the shadow of the historic clock tower.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY RAWAAN FEELS DIFFERENT (VERIFIABLE LOCAL INTELLIGENCE) */}
      <section className="devfest-card rounded-2xl p-8 sm:p-10 border border-gray-200 space-y-8 bg-white shadow-sm">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0F9D58] block">
            Guaranteed Verifiable Grounding
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Why Exploring with Rawaan Feels Different
          </h2>
          <p className="text-sm text-gray-600">
            We replaced vague tourism clichés with verifiable local intelligence and realistic family budgeting.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#E8F0FE] text-[#1A73E8] flex items-center justify-center">
              <Landmark className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-gray-900">Authentic Cultural Depth</h4>
            <p className="text-xs text-gray-600 leading-relaxed">
              Every haveli, caravanserai, and bazaar is curated with genuine historical context, local traditions, and insider timing.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#FCE8E6] text-[#EA4335] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-gray-900">Exact PKR Pricing</h4>
            <p className="text-xs text-gray-600 leading-relaxed">
              Transparent group math for adults, children, and seniors. Strict budget ceiling enforcement prevents counter surprises.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#E6F4EA] text-[#0F9D58] flex items-center justify-center">
              <Bus className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-gray-900">Real Zu BRT Transit</h4>
            <p className="text-xs text-gray-600 leading-relaxed">
              Actual calculated transit durations between stops across all 6 clusters. No unrealistic 5-minute hops across the city.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#FEF7E0] text-[#B06000] flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-gray-900">Effortless Replanning</h4>
            <p className="text-xs text-gray-600 leading-relaxed">
              Encounter sudden monsoon rain, Friday prayer closures, or traffic? Instant rerouting preserves your day while protecting your budget.
            </p>
          </div>
        </div>
      </section>

      {/* 6. HOW IT WORKS IN THREE TRANSPARENT STEPS */}
      <section className="space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#FBBC04] block">
            Simple & Transparent
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            How Rawaan Builds Your Day
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">
            No endless questionnaires. Just your preferences, verified math, and unforgettable memories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="devfest-card rounded-2xl p-6 border border-gray-200 space-y-3 bg-white">
            <div className="w-8 h-8 rounded-full bg-[#1A73E8] text-white flex items-center justify-center font-bold text-xs">
              1
            </div>
            <h4 className="text-base font-bold text-gray-900">Set Group & Constraints</h4>
            <p className="text-xs text-gray-600 leading-relaxed">
              Choose who you are traveling with (adults, kids, elderly), any mobility needs, and your strict budget ceiling in Pakistani Rupees.
            </p>
          </div>

          <div className="devfest-card rounded-2xl p-6 border border-gray-200 space-y-3 bg-white">
            <div className="w-8 h-8 rounded-full bg-[#EA4335] text-white flex items-center justify-center font-bold text-xs">
              2
            </div>
            <h4 className="text-base font-bold text-gray-900">Compare Verified Itineraries</h4>
            <p className="text-xs text-gray-600 leading-relaxed">
              Receive two thematic plans with transparent trade-offs. Opening hours, Friday Jummah prayers, and Zu BRT connections are pre-verified.
            </p>
          </div>

          <div className="devfest-card rounded-2xl p-6 border border-gray-200 space-y-3 bg-white">
            <div className="w-8 h-8 rounded-full bg-[#0F9D58] text-white flex items-center justify-center font-bold text-xs">
              3
            </div>
            <h4 className="text-base font-bold text-gray-900">Experience Without Anxiety</h4>
            <p className="text-xs text-gray-600 leading-relaxed">
              Follow your step-by-step timeline. If unexpected rain or venue closures occur, adaptive replanning adjusts your stops automatically.
            </p>
          </div>
        </div>
      </section>

      {/* 7. CALL TO ACTION BANNER */}
      <section className="rounded-2xl sm:rounded-3xl bg-[#0F172A] text-white p-8 sm:p-12 relative overflow-hidden border border-gray-800 shadow-xl">
        <div className="absolute top-0 inset-x-0">
          <DevFestRainbowTrack height="h-[4px]" />
        </div>
        <div className="absolute -right-12 -bottom-12 w-64 h-64 rounded-full bg-[#1A73E8]/10 blur-3xl pointer-events-none" />

        <div className="max-w-2xl space-y-4 relative z-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#FBBC04] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#FBBC04]" />
            Your Peshawar Journey Begins Here
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
            Ready to experience Peshawar without surprises?
          </h2>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            Curate your day across ancient trade lanes, peaceful college lawns, and mountain vistas with total price and transit confidence.
          </p>

          <div className="pt-3 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('plan')}
              className="px-6 py-3.5 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white font-semibold text-xs sm:text-sm transition-all shadow-md cursor-pointer"
            >
              Build an Itinerary →
            </button>
            <button
              onClick={() => onNavigate('explore')}
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-medium text-xs sm:text-sm transition-all cursor-pointer"
            >
              Browse All 32 Spots
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
