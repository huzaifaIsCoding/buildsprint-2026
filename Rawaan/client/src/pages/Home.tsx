import React, { useState } from 'react';
import { ArrowRight, Sparkles, MapPin, ShieldCheck, Bus, Clock, Landmark } from 'lucide-react';
import { PeshawarSkylineHero, ClusterIcon } from '../components/common/CulturalGraphics';

interface HomeProps {
  onNavigate: (tab: 'home' | 'explore' | 'plan' | 'results' | 'journey') => void;
}

const CLUSTERS = [
  {
    id: 'old-city',
    name: 'Old City (Andar Shehr)',
    urdu: 'اندرونِ شہر پشاور',
    tagline: 'Centuries of silk traders, wooden jharokas, and storytelling teas.',
    highlights: ['Sethi House Haveli', 'Gor Khatri Caravanserai', 'Qissa Khwani Bazaar', 'Chowk Yadgar Brass Market'],
    transit: 'Malik Saad Shaheed BRT Station',
    vibe: 'Living History & Craftsmanship'
  },
  {
    id: 'saddar',
    name: 'Saddar Cantonment',
    urdu: 'صدر کنٹونمنٹ',
    tagline: 'Colonial Indo-Saracenic avenues, Gandharan treasures, and vintage bakeries.',
    highlights: ['Peshawar Museum (Gandhara Art)', 'Imperial & Jan’s Bakeries', 'Deans Trade Center', 'Cantonment Gardens'],
    transit: 'Saddar Bazaar BRT Station',
    vibe: 'Heritage & Colonial Gastronomy'
  },
  {
    id: 'university',
    name: 'University Road',
    urdu: 'یونیورسٹی روڈ',
    tagline: 'Academic red-brick spires, vibrant student cafes, and book bazaars.',
    highlights: ['Islamia College Peshawar (1913)', 'University Campus Oval', 'Bagh-e-Naran', 'Khyber Literary Tea House'],
    transit: 'University of Peshawar BRT Station',
    vibe: 'Intellectual & Architectural Grandeur'
  },
  {
    id: 'hayatabad',
    name: 'Hayatabad & Industrial Borders',
    urdu: 'حیات آباد',
    tagline: 'Contemporary tree-lined avenues, mountain viewpoints, and artisan craft marts.',
    highlights: ['Tatara Park & Lake', 'Karkhano Bazaars (Silk & Electronics)', 'Hayatabad Food Street', 'Bagh-e-Khyber'],
    transit: 'Karkhano / Hayatabad Phase 3 BRT Station',
    vibe: 'Modern Leisure & Bazaars'
  },
  {
    id: 'khyber',
    name: 'Khyber Pass Corridor',
    urdu: 'خیبر کوریڈور',
    tagline: 'The historic passage between Central Asia and the subcontinent.',
    highlights: ['Bab-e-Khyber Stone Gateway', 'Jamrud Fort', 'Pass Viewpoint & Historic Railway Line', 'Shagai Fort View'],
    transit: 'Karkhano Terminal to Shuttle',
    vibe: 'Epic Frontiers & Mountain Pass'
  },
  {
    id: 'ring-road',
    name: 'Ring Road & Charsadda Axis',
    urdu: 'رنگ روڈ اور چارسدہ روڈ',
    tagline: 'Sizzling open-fire karahi pits, spiced chapli kebabs, and night food culture.',
    highlights: ['Ring Road Charcoal Karahi Pits', 'Charsadda Chappal Workshops', 'Khyber Shinwari Meat Dastarkhwan', 'Late-night Falooda Stalls'],
    transit: 'Chamkani Terminal / Feeder Route',
    vibe: 'Feasting & Street Energy'
  }
];

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [activeClusterIndex, setActiveClusterIndex] = useState(0);
  const activeCluster = CLUSTERS[activeClusterIndex];

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* Editorial Hero Section */}
      <section className="relative space-y-8">
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#C25E38]/10 border border-[#C25E38]/20 text-[#89381C] text-xs font-semibold tracking-wide uppercase">
            <span className="w-2 h-2 rounded-full bg-[#C25E38]" />
            <span>Contemporary Cultural Editorial • GDG BuildSprint 2026</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#231712] leading-[1.12]">
            Peshawar’s living pulse, <br />
            <span className="italic font-normal text-[#C25E38]">orchestrated</span> with intelligence.
          </h1>

          <p className="text-[#3F2B20] text-base sm:text-xl leading-relaxed font-sans max-w-2xl">
            Experience the historic crossroads of Gandhara and Central Asia. Rawaan couples curated local heritage with strict deterministic PKR budgeting, authentic Zu Peshawar transit timelines, and adaptive replanning when disruptions happen.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              onClick={() => onNavigate('plan')}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#C25E38] hover:bg-[#9F4522] text-white font-medium text-sm transition-all shadow-md hover:shadow-lg shadow-[#C25E38]/20 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-200" />
              <span>Build Your Experience</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigate('explore')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-[#F3ECE1] text-[#231712] border border-[#E7DECE] font-medium text-sm transition-all shadow-xs cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-[#C25E38]" />
              <span>Explore 32 Curated Spots</span>
            </button>
          </div>
        </div>

        {/* Bespoke Peshawar Skyline Hero Artwork */}
        <div className="relative pt-4">
          <PeshawarSkylineHero />
          <div className="mt-2 flex items-center justify-between text-[11px] text-[#78350F] px-1 font-mono">
            <span>ARTWORK: SETHI HOUSE JHAROKA • GHANTA GHAR • BALA HISSAR • QISSA KHWANI SAMOVAR • ZU BRT</span>
            <span className="hidden sm:inline">VECTOR SCALE 1200×480 • RETINA READY</span>
          </div>
        </div>
      </section>

      {/* Live System Pillars Bar */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <div className="p-5 rounded-2xl bg-white border border-[#E7DECE] shadow-xs space-y-1">
          <div className="flex items-center gap-2 text-[#C25E38]">
            <Landmark className="w-5 h-5" />
            <span className="font-serif text-2xl sm:text-3xl font-bold text-[#231712]">32</span>
          </div>
          <p className="font-serif font-bold text-sm text-[#231712]">Curated Experiences</p>
          <p className="text-stone-500 text-xs">Across 6 historic Peshawar clusters with verified cultural notes.</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E7DECE] shadow-xs space-y-1">
          <div className="flex items-center gap-2 text-[#059669]">
            <Bus className="w-5 h-5" />
            <span className="font-serif text-2xl sm:text-3xl font-bold text-[#231712]">10</span>
          </div>
          <p className="font-serif font-bold text-sm text-[#231712]">Zu BRT Stations</p>
          <p className="text-stone-500 text-xs">Realistic group fares and calculated transit durations (up to 36 min).</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E7DECE] shadow-xs space-y-1">
          <div className="flex items-center gap-2 text-[#B45309]">
            <ShieldCheck className="w-5 h-5" />
            <span className="font-serif text-2xl sm:text-3xl font-bold text-[#231712]">0%</span>
          </div>
          <p className="font-serif font-bold text-sm text-[#231712]">Zero Hallucination</p>
          <p className="text-stone-500 text-xs">Strict deterministic constraint math guarantees budget adherence.</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E7DECE] shadow-xs space-y-1">
          <div className="flex items-center gap-2 text-[#7C3AED]">
            <Clock className="w-5 h-5" />
            <span className="font-serif text-2xl sm:text-3xl font-bold text-[#231712]">100%</span>
          </div>
          <p className="font-serif font-bold text-sm text-[#231712]">Adaptive Replanning</p>
          <p className="text-stone-500 text-xs">Automatic re-routing on rain, venue closure, and traffic delays.</p>
        </div>
      </section>

      {/* Cultural Editorial Deep Dive */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#C25E38]">
              Living Heritage & Crafts
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#231712]">
              Explore Peshawar Across 6 Distinct Clusters
            </h2>
          </div>
          <p className="text-stone-600 text-sm max-w-md">
            Peshawar is not a single tourist strip. Each sector possesses a distinct cultural cadence, architectural style, and culinary signature.
          </p>
        </div>

        {/* Cluster Tabs & Interactive Editorial Card */}
        <div className="space-y-6">
          {/* Cluster Selector Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            {CLUSTERS.map((c, index) => {
              const isSelected = activeClusterIndex === index;
              return (
                <button
                  key={c.id}
                  onClick={() => setActiveClusterIndex(index)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all flex items-center gap-2 border cursor-pointer ${
                    isSelected
                      ? 'bg-[#231712] text-white border-[#231712] shadow-sm'
                      : 'bg-white text-stone-700 border-[#E7DECE] hover:bg-[#F3ECE1]'
                  }`}
                >
                  <ClusterIcon cluster={c.name} className="w-6 h-6" />
                  <span>{c.name}</span>
                </button>
              );
            })}
          </div>

          {/* Active Cluster Showcase */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E7DECE] shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E7DECE] pb-5">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="font-serif text-2xl font-bold text-[#231712]">{activeCluster.name}</h3>
                  <span className="font-urdu text-xl text-[#C25E38] font-bold">{activeCluster.urdu}</span>
                </div>
                <p className="text-stone-600 text-sm mt-1">{activeCluster.tagline}</p>
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#059669]/10 border border-[#059669]/20 text-[#047857] text-xs font-semibold">
                <Bus className="w-4 h-4 shrink-0" />
                <span>{activeCluster.transit}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {activeCluster.highlights.map((h, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-[#FBF8F3] border border-[#E7DECE] text-stone-800 space-y-1 group hover:border-[#C25E38] transition-colors"
                >
                  <span className="text-[10px] font-mono text-[#C25E38] font-semibold">SPOT 0{i + 1}</span>
                  <p className="font-serif font-bold text-sm text-[#231712] group-hover:text-[#C25E38] transition-colors">
                    {h}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <span className="text-xs text-stone-500 italic">
                Signature vibe: <strong className="text-stone-700 not-italic font-semibold">{activeCluster.vibe}</strong>
              </span>
              <button
                onClick={() => onNavigate('explore')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C25E38] hover:text-[#9F4522] group cursor-pointer"
              >
                <span>Filter experiences in this cluster</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How Rawaan Works: Tri-Fold Architecture */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#C25E38]">
            Predictable & Grounded Experience Design
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#231712]">
            How Rawaan Engineers Your Journey
          </h2>
          <p className="text-stone-600 text-sm">
            We avoid generic travel checklists by separating creative AI exploration from mathematical verification.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-[#E7DECE] shadow-xs space-y-4 relative">
            <div className="w-12 h-12 rounded-xl bg-[#C25E38]/10 text-[#C25E38] flex items-center justify-center font-serif text-xl font-bold">
              1
            </div>
            <div className="space-y-2">
              <h3 className="font-serif font-bold text-lg text-[#231712]">Set Group & Constraints</h3>
              <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                Define exact family composition (adults, children, elderly), accessibility requirements, visit date, and your strict budget ceiling in Pakistani Rupees.
              </p>
            </div>
            <div className="text-[11px] font-mono text-stone-500 pt-2 border-t border-stone-100">
              Input: GroupProfile & PKR Limit
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#E7DECE] shadow-xs space-y-4 relative">
            <div className="w-12 h-12 rounded-xl bg-[#B45309]/10 text-[#B45309] flex items-center justify-center font-serif text-xl font-bold">
              2
            </div>
            <div className="space-y-2">
              <h3 className="font-serif font-bold text-lg text-[#231712]">Compare Verified Itineraries</h3>
              <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                Receive two thematic plans with transparent trade-offs. Opening hours, Friday Jummah prayers, Zu BRT connections, and promotional vouchers are verified deterministically.
              </p>
            </div>
            <div className="text-[11px] font-mono text-stone-500 pt-2 border-t border-stone-100">
              Output: Dual Itinerary Comparison
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#E7DECE] shadow-xs space-y-4 relative">
            <div className="w-12 h-12 rounded-xl bg-[#059669]/10 text-[#059669] flex items-center justify-center font-serif text-xl font-bold">
              3
            </div>
            <div className="space-y-2">
              <h3 className="font-serif font-bold text-lg text-[#231712]">Adaptive Replanning</h3>
              <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                Encounter rain, unexpected venue closures, or traffic jams? Rawaan recalculates remaining stops while locking in your actual spending so far, never exceeding your budget ceiling.
              </p>
            </div>
            <div className="text-[11px] font-mono text-stone-500 pt-2 border-t border-stone-100">
              Feature: Disruption Recovery Lab
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Bottom Call to Action */}
      <section className="relative overflow-hidden rounded-3xl bg-[#231712] text-[#FBF8F3] p-8 sm:p-12 border border-[#492215] shadow-xl">
        <div className="relative z-10 max-w-2xl space-y-4">
          <span className="text-amber-400 font-semibold text-xs tracking-widest uppercase">
            Start Your Authentic Journey
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold leading-tight">
            Ready to experience Peshawar without surprises?
          </h2>
          <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
            Personalize your day across heritage alleys, sizzling mutton karahi dastarkhwans, and mountain viewpoints with complete price confidence.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate('plan')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C25E38] hover:bg-[#9F4522] text-white font-medium text-sm transition-all shadow-md cursor-pointer"
            >
              <span>Build an Itinerary</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('explore')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 font-medium text-sm transition-all cursor-pointer"
            >
              <span>Browse All 32 Spots</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
