import React, { useState } from 'react';
import { ArrowRight, Sparkles, MapPin, Bus, Clock, ShieldCheck, Compass, Utensils, Landmark, Coffee } from 'lucide-react';
import { PeshawarSkylineHero, ClusterIcon } from '../components/common/CulturalGraphics';

interface HomeProps {
  onNavigate: (tab: 'home' | 'explore' | 'plan' | 'results' | 'journey') => void;
}

interface ClusterData {
  id: string;
  name: string;
  urdu: string;
  tagline: string;
  description: string;
  signatureDish: string;
  highlights: string[];
  transit: string;
  vibe: string;
}

const CLUSTERS: ClusterData[] = [
  {
    id: 'old-city',
    name: 'Old City (Andar Shehr)',
    urdu: 'اندرونِ شہر پشاور',
    tagline: 'Centuries of silk traders, carved timber jharokas, and storytelling teahouses.',
    description: 'Encircled by sixteen historic gates, the Old City is Peshawar’s beating heart. Wander through narrow brick alleys where coppersmiths hammer brass teapots and the scent of cardamom qahwa drifts from second-floor balconies.',
    signatureDish: 'Cardamom Green Qahwa & Peshawari Halwa',
    highlights: ['Sethi House Haveli Complex', 'Gor Khatri Caravanserai & Fire Temple', 'Qissa Khwani (Bazaar of Storytellers)', 'Chowk Yadgar Brass & Spice Alleys'],
    transit: 'Malik Saad Shaheed BRT Station (Corridor 1)',
    vibe: 'Living Silk Road Heritage & Craft'
  },
  {
    id: 'saddar',
    name: 'Saddar Cantonment',
    urdu: 'صدر کنٹونمنٹ',
    tagline: 'Colonial Indo-Saracenic avenues, Gandharan masterpieces, and vintage bakeries.',
    description: 'Broad avenues lined with grand banyan trees, red-brick colonial colonnades, and the crown jewel of ancient Buddhist art. A refined neighborhood where century-old bakeries stand alongside bustling modern trade corridors.',
    signatureDish: 'Jan’s Bakery Cream Rolls & Peshawari Ice Cream',
    highlights: ['Peshawar Museum (World-renowned Gandhara Collection)', 'Saddar Colonial High Street', 'Imperial & Jan’s Historic Bakeries', 'Cantonment Botanical Gardens'],
    transit: 'Saddar Bazaar BRT Station (Corridor 1)',
    vibe: 'Antiquity, Indo-Saracenic Architecture & Vintage Cafes'
  },
  {
    id: 'university',
    name: 'University Road',
    urdu: 'یونیورسٹی روڈ',
    tagline: 'Academic red-brick spires, lively student bookshops, and literary teahouses.',
    description: 'Home to the iconic 1913 Islamia College with its sweeping Mughal arches and clock tower featured on Pakistan’s currency. This corridor pulses with youthful energy, literary debates, and vibrant open-air teahouses.',
    signatureDish: 'Khyber Literary Tea House Chai & Samosa Chaat',
    highlights: ['Islamia College Peshawar (1913 Mughal Landmark)', 'University Campus Oval & Botanical Walk', 'Bagh-e-Naran Family Park', 'University Book Bazaars & Cafes'],
    transit: 'University of Peshawar BRT Station',
    vibe: 'Intellectual Majesty & Youthful Culture'
  },
  {
    id: 'hayatabad',
    name: 'Hayatabad & Karkhano',
    urdu: 'حیات آباد اور کارخانو',
    tagline: 'Tree-lined contemporary avenues, mountain views, and sprawling artisan trade marts.',
    description: 'Peshawar’s modern residential expanse framed by the rugged foothills of the Khyber range. By day, explore the labyrinthine Karkhano trade marts; by evening, stroll the landscaped lakes of Tatara Park.',
    signatureDish: 'Shinwari Lamb Chops & Afghan Pulao',
    highlights: ['Tatara Park & Mountain-View Lake', 'Karkhano Silk & Electronic Bazaars', 'Hayatabad Central Food Street', 'Bagh-e-Khyber Gardens'],
    transit: 'Karkhano Terminal / Hayatabad Phase 3 BRT',
    vibe: 'Modern Leisure & Bountiful Bazaars'
  },
  {
    id: 'khyber',
    name: 'Khyber Pass Corridor',
    urdu: 'خیبر کوریڈور',
    tagline: 'The legendary stone threshold between Central Asia and the Indian subcontinent.',
    description: 'Stand before the monumental Bab-e-Khyber stone gate where Alexander, Babur, and caravans of the ancient world passed. A landscape of storied forts, winding mountain passes, and historic railway viaducts.',
    signatureDish: 'Tribal Flatbread with Salted Roaster Mutton',
    highlights: ['Bab-e-Khyber Monumental Stone Gateway', 'Jamrud Fort Historical Outpost', 'Khyber Steam Railway Overlook', 'Shagai Frontier Vista'],
    transit: 'Karkhano Station with Dedicated Feeder',
    vibe: 'Epic Frontiers & Mountain Vistas'
  },
  {
    id: 'ring-road',
    name: 'Ring Road & Charsadda Axis',
    urdu: 'رنگ روڈ اور چارسدہ روڈ',
    tagline: 'Sizzling open-fire karahi pits, spiced chapli kebabs, and handcrafted leather sandals.',
    description: 'When dusk settles over Peshawar, Ring Road comes alive with charcoal fires. Whole sides of tender Shinwari mutton sizzle in their own rendered fat, while master cobblers down Charsadda Road hand-stitch iconic traditional chappals.',
    signatureDish: 'Namak Mandi Shinwari Dumbah Karahi & Chapli Kebab',
    highlights: ['Open-Flame Charcoal Karahi Dastarkhwans', 'Charsadda Chappal Master Workshops', 'Late-Night Falooda & Kulfi Stalls', 'Spiced Beef Chapli Kebab Pits'],
    transit: 'Chamkani Terminal / Ring Road Shuttle',
    vibe: 'Nocturnal Feasting & Artisan Leatherwork'
  }
];

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [activeClusterIndex, setActiveClusterIndex] = useState(0);
  const activeCluster = CLUSTERS[activeClusterIndex];

  return (
    <div className="space-y-20 sm:space-y-28">
      {/* 1. EDITORIAL HERO SECTION */}
      <section className="space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Poetic Headline & Primary Actions */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF5EB] border border-[#E8E0D2] text-[#8C3A1D] text-xs font-semibold tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#C25E38]" />
              <span>Three Millennia of Living Heritage</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#231712] leading-[1.08]">
              Three thousand years of stories. <br />
              <span className="text-[#C25E38]">One effortless day.</span>
            </h1>

            <p className="text-[#4A3326] text-base sm:text-xl leading-relaxed font-sans max-w-xl">
              Step into hand-carved deodar havelis, fragrant green cardamom tea alleys, and sizzling open-fire dastarkhwans. Rawaan orchestrates your day through Peshawar with honest spending math and real transit timing you can trust.
            </p>

            {/* Primary Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                onClick={() => onNavigate('plan')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#C25E38] hover:bg-[#9F4522] text-white font-medium text-sm transition-all shadow-md hover:shadow-lg shadow-[#C25E38]/20 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-200" />
                <span>Curate Your Day</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('explore')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FAF5EB] hover:bg-[#F1E9DC] text-[#231712] border border-[#E8E0D2] font-medium text-sm transition-all shadow-2xs cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-[#C25E38]" />
                <span>Browse 32 Curated Spots</span>
              </button>
            </div>

            {/* Fast-Track Route Inspirations */}
            <div className="pt-3 border-t border-[#E8E0D2]/80 space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#8C3A1D]">
                Quick Inspirations:
              </span>
              <div className="flex flex-wrap gap-2 text-xs">
                <button
                  onClick={() => onNavigate('plan')}
                  className="px-3 py-1.5 rounded-lg bg-[#FAF5EB] hover:bg-[#F1E9DC] border border-[#E8E0D2] text-[#4A3326] transition-colors cursor-pointer"
                >
                  🏛️ Silk Road & Havelis
                </button>
                <button
                  onClick={() => onNavigate('plan')}
                  className="px-3 py-1.5 rounded-lg bg-[#FAF5EB] hover:bg-[#F1E9DC] border border-[#E8E0D2] text-[#4A3326] transition-colors cursor-pointer"
                >
                  🍖 Namak Mandi Gastronomy
                </button>
                <button
                  onClick={() => onNavigate('plan')}
                  className="px-3 py-1.5 rounded-lg bg-[#FAF5EB] hover:bg-[#F1E9DC] border border-[#E8E0D2] text-[#4A3326] transition-colors cursor-pointer"
                >
                  👨‍👩‍👧 Family with Elders
                </button>
                <button
                  onClick={() => onNavigate('plan')}
                  className="px-3 py-1.5 rounded-lg bg-[#FAF5EB] hover:bg-[#F1E9DC] border border-[#E8E0D2] text-[#4A3326] transition-colors cursor-pointer"
                >
                  🚌 Zu BRT Accessible
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive "A Day in Peshawar" Editorial Timeline Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="paper-sheet rounded-2xl p-6 sm:p-7 space-y-5 relative overflow-hidden">
              {/* Subtle top brand stamp */}
              <div className="flex items-center justify-between border-b border-[#E8E0D2] pb-3">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#C25E38]" />
                  <span className="font-serif text-sm font-bold text-[#231712]">A Sample Day in Peshawar</span>
                </div>
                <span className="text-[11px] font-medium text-[#8C3A1D] bg-[#C25E38]/10 px-2 py-0.5 rounded-full">
                  Fully Verified Flow
                </span>
              </div>

              {/* Sample Timeline Sequence */}
              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <div className="w-14 shrink-0 font-serif font-bold text-[#8C3A1D] pt-0.5">08:30 AM</div>
                  <div className="space-y-0.5 flex-1">
                    <p className="font-serif font-bold text-sm text-[#231712]">Cardamom Qahwa at Qissa Khwani</p>
                    <p className="text-stone-500 text-[11px]">Bazaar of Storytellers • Fresh green tea & local kulcha</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-14 shrink-0 font-serif font-bold text-[#8C3A1D] pt-0.5">11:00 AM</div>
                  <div className="space-y-0.5 flex-1">
                    <p className="font-serif font-bold text-sm text-[#231712]">Sethi House Haveli Complex</p>
                    <p className="text-stone-500 text-[11px]">Pinjrakari wood jharokas & painted timber ceilings</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-14 shrink-0 font-serif font-bold text-[#059669] pt-0.5">01:30 PM</div>
                  <div className="space-y-0.5 flex-1">
                    <p className="font-serif font-bold text-sm text-[#231712]">Zu BRT to Peshawar Museum</p>
                    <p className="text-stone-500 text-[11px]">18 min transit • World’s largest Gandhara Buddha collection</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-14 shrink-0 font-serif font-bold text-[#8C3A1D] pt-0.5">04:45 PM</div>
                  <div className="space-y-0.5 flex-1">
                    <p className="font-serif font-bold text-sm text-[#231712]">Islamia College Sunset Promenade</p>
                    <p className="text-stone-500 text-[11px]">Mughal red-brick arches & historic campus tea lawn</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-14 shrink-0 font-serif font-bold text-[#8C3A1D] pt-0.5">07:30 PM</div>
                  <div className="space-y-0.5 flex-1">
                    <p className="font-serif font-bold text-sm text-[#231712]">Namak Mandi Sizzling Karahi</p>
                    <p className="text-stone-500 text-[11px]">Open-fire Shinwari mutton cooked in natural fat & rock salt</p>
                  </div>
                </div>
              </div>

              {/* Card Footer with CTA */}
              <div className="pt-3 border-t border-[#E8E0D2] flex items-center justify-between text-xs">
                <span className="text-stone-500 font-medium">Estimated PKR 4,200 for 2 adults</span>
                <button
                  onClick={() => onNavigate('plan')}
                  className="font-semibold text-[#C25E38] hover:text-[#9F4522] flex items-center gap-1 cursor-pointer"
                >
                  <span>Build your own</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bespoke Peshawar Cultural Panorama Banner */}
        <div className="space-y-2 pt-2">
          <PeshawarSkylineHero />
          <div className="flex items-center justify-between text-xs text-stone-500 px-1 pt-1">
            <span>Sethi House Havelis • Cunningham Clock Tower • Islamia College • Zu Peshawar BRT Corridor</span>
            <span className="hidden sm:inline italic">Living Architecture of the Khyber Gateway</span>
          </div>
        </div>
      </section>

      {/* 2. THE FOUR PILLARS OF EXPERIENCE CONFIDENCE */}
      <section className="space-y-8">
        <div className="max-w-2xl space-y-2">
          <span className="editorial-kicker">Guaranteed Grounding</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#231712]">
            Why Exploring with Rawaan Feels Different
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            We replace vague tourism itineraries with verifiable local intelligence and realistic family budgeting.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Pillar 1 */}
          <div className="paper-sheet rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#C25E38]/10 text-[#C25E38] flex items-center justify-center">
              <Landmark className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#231712]">Authentic Cultural Depth</h3>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              Every haveli, caravanserai, and bazaar is curated with genuine historical context, local traditions, and insider timing.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="paper-sheet rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#B45309]/10 text-[#B45309] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#231712]">Exact PKR Pricing</h3>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              Transparent group math for adults, children, and seniors. Strict budget ceiling enforcement prevents counter surprises.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="paper-sheet rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#059669]/10 text-[#059669] flex items-center justify-center">
              <Bus className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#231712]">Real Zu BRT Transit</h3>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              Actual calculated transit durations between stops across all 6 clusters. No unrealistic 5-minute hops across the city.
            </p>
          </div>

          {/* Pillar 4 */}
          <div className="paper-sheet rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#1E3A3A]/10 text-[#1E3A3A] flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#231712]">Effortless Replanning</h3>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              Encounter rain, Friday prayer closures, or traffic? Instant rerouting preserves your day while protecting your budget.
            </p>
          </div>
        </div>
      </section>

      {/* 3. THE 6 LIVING CLUSTERS ATLAS */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="editorial-kicker">Curated Cultural Atlas</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#231712]">
              Peshawar Across Six Living Sectors
            </h2>
          </div>
          <p className="text-stone-600 text-sm max-w-md">
            Peshawar is not a single tourist strip. Each sector possesses a distinct cultural cadence, architectural style, and culinary signature.
          </p>
        </div>

        {/* Cluster Selector Tabs */}
        <div className="space-y-6">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            {CLUSTERS.map((c, index) => {
              const isSelected = activeClusterIndex === index;
              return (
                <button
                  key={c.id}
                  onClick={() => setActiveClusterIndex(index)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium whitespace-nowrap transition-all flex items-center gap-2.5 border cursor-pointer ${
                    isSelected
                      ? 'bg-[#231712] text-white border-[#231712] shadow-sm font-semibold'
                      : 'bg-white text-stone-700 border-[#E8E0D2] hover:bg-[#FAF5EB]'
                  }`}
                >
                  <ClusterIcon cluster={c.name} className="w-5 h-5" />
                  <span>{c.name}</span>
                </button>
              );
            })}
          </div>

          {/* Active Cluster Showcase Card */}
          <div className="paper-sheet rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8E0D2] pb-5">
              <div className="space-y-1">
                <div className="flex items-center gap-3 flex-wrap">
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#231712]">
                    {activeCluster.name}
                  </h3>
                  <span className="font-urdu text-xl text-[#C25E38] font-bold">
                    {activeCluster.urdu}
                  </span>
                </div>
                <p className="text-[#8C3A1D] font-medium text-sm">{activeCluster.tagline}</p>
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold shrink-0">
                <Bus className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>{activeCluster.transit}</span>
              </div>
            </div>

            <p className="text-stone-700 text-sm sm:text-base leading-relaxed max-w-3xl">
              {activeCluster.description}
            </p>

            {/* Signature Local Dish / Specialty */}
            <div className="p-4 rounded-xl bg-[#FAF5EB] border border-[#E8E0D2] flex items-center gap-3">
              <Utensils className="w-5 h-5 text-[#C25E38] shrink-0" />
              <div className="text-xs sm:text-sm">
                <span className="font-semibold text-[#231712]">Signature Flavor: </span>
                <span className="text-[#4A3326]">{activeCluster.signatureDish}</span>
              </div>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {activeCluster.highlights.map((h, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-white border border-[#E8E0D2] text-stone-800 space-y-1 group hover:border-[#C25E38] transition-colors"
                >
                  <span className="text-[10px] font-mono text-[#C25E38] font-bold">SPOT 0{i + 1}</span>
                  <p className="font-serif font-bold text-sm text-[#231712] group-hover:text-[#C25E38] transition-colors">
                    {h}
                  </p>
                </div>
              ))}
            </div>

            {/* Cluster Footer with Action */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#E8E0D2]">
              <span className="text-xs text-stone-500">
                Sector essence: <strong className="text-stone-800 font-semibold">{activeCluster.vibe}</strong>
              </span>

              <button
                onClick={() => onNavigate('plan')}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#C25E38] hover:text-[#9F4522] group cursor-pointer"
              >
                <span>Curate an itinerary in this cluster</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SENSORY EXPERIENCES OF PESHAWAR */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="editorial-kicker">Sensory Traditions</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#231712]">
            Moments You Will Remember Forever
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            What residents treasure and travelers never forget about the ancient gateway.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Moment 1 */}
          <div className="paper-sheet rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#C25E38]/10 text-[#C25E38] flex items-center justify-center">
              <Coffee className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#231712]">The Storyteller’s Samovar</h3>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              Cardamom-infused green tea brewed in bubbling brass samovars, served in clear tulip glasses with crystal sugar at Qissa Khwani Bazaar.
            </p>
          </div>

          {/* Moment 2 */}
          <div className="paper-sheet rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#B45309]/10 text-[#B45309] flex items-center justify-center">
              <Landmark className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#231712]">Deodar Timber Jharokas</h3>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              Standing inside Sethi Mohallah’s seven historic havelis, looking through hand-carved pinjrakari latticework and vibrant Russian stained glass.
            </p>
          </div>

          {/* Moment 3 */}
          <div className="paper-sheet rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#1E3A3A]/10 text-[#1E3A3A] flex items-center justify-center">
              <Utensils className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#231712]">The Shinwari Dastarkhwan</h3>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              Sitting cross-legged over fresh naan while tender mountain mutton sizzles in cast-iron karahis with only rock salt, green chilies, and ripe tomatoes.
            </p>
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS: THE THREE STEPS */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="editorial-kicker">Simple & Transparent</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#231712]">
            How Rawaan Builds Your Day
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            No endless questionnaires. Just your preferences, verified math, and unforgettable memories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="paper-sheet rounded-2xl p-6 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-[#231712] text-white flex items-center justify-center font-serif text-lg font-bold">
              1
            </div>
            <div className="space-y-2">
              <h3 className="font-serif font-bold text-lg text-[#231712]">Set Group & Constraints</h3>
              <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                Choose who you are traveling with (adults, kids, elderly), any mobility needs, and your strict budget ceiling in Pakistani Rupees.
              </p>
            </div>
          </div>

          <div className="paper-sheet rounded-2xl p-6 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-[#231712] text-white flex items-center justify-center font-serif text-lg font-bold">
              2
            </div>
            <div className="space-y-2">
              <h3 className="font-serif font-bold text-lg text-[#231712]">Compare Verified Itineraries</h3>
              <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                Receive two thematic plans with transparent trade-offs. Opening hours, Friday Jummah prayers, and Zu BRT connections are pre-verified.
              </p>
            </div>
          </div>

          <div className="paper-sheet rounded-2xl p-6 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-[#231712] text-white flex items-center justify-center font-serif text-lg font-bold">
              3
            </div>
            <div className="space-y-2">
              <h3 className="font-serif font-bold text-lg text-[#231712]">Experience Without Anxiety</h3>
              <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                Follow your step-by-step timeline. If unexpected rain or venue closures occur, adaptive replanning adjusts your stops automatically.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BOTTOM CALL TO ACTION */}
      <section className="relative overflow-hidden rounded-3xl bg-[#1F140F] text-[#FAF5EB] p-8 sm:p-14 border border-[#3D251A] shadow-xl">
        <div className="relative z-10 max-w-2xl space-y-5">
          <span className="text-amber-300 font-semibold text-xs tracking-widest uppercase">
            Your Peshawar Journey Begins Here
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold leading-tight text-white">
            Ready to experience Peshawar without surprises?
          </h2>
          <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
            Curate your day across ancient trade lanes, peaceful college lawns, and mountain vistas with total price and transit confidence.
          </p>
          <div className="pt-2 flex flex-wrap gap-3 sm:gap-4">
            <button
              onClick={() => onNavigate('plan')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C25E38] hover:bg-[#9F4522] text-white font-medium text-sm transition-all shadow-md cursor-pointer"
            >
              <span>Build an Itinerary</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('explore')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#2E1D15] hover:bg-[#3D281E] text-stone-200 font-medium text-sm border border-[#4A2F22] transition-all cursor-pointer"
            >
              <span>Browse All 32 Spots</span>
            </button>
          </div>
        </div>

        {/* Subtle Decorative Arch in Background */}
        <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-10 pointer-events-none hidden md:flex items-center justify-center">
          <svg viewBox="0 0 200 300" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full text-amber-200">
            <path d="M20 280V120C20 60 100 20 100 20C100 20 180 60 180 120V280" />
            <path d="M40 280V130C40 80 100 45 100 45C100 45 160 80 160 130V280" />
          </svg>
        </div>
      </section>
    </div>
  );
};
