import React, { useState, useEffect } from 'react';
import {
  Search,
  MapPin,
  Clock,
  Coins,
  Bus,
  Tag,
  X,
  Accessibility,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Experience, ExperienceCategory, AreaCluster } from '../types';
import { DevFestRainbowTrack } from '../components/common/CulturalGraphics';

interface ExploreProps {
  onSelectExperienceForPlan?: (experience: Experience) => void;
  onNavigateToPlan: () => void;
  initialQuery?: string;
  initialCategory?: ExperienceCategory;
}

const CATEGORIES: { id: ExperienceCategory | 'all'; label: string; urdu: string }[] = [
  { id: 'all', label: 'All Experiences', urdu: 'تمام مقامات' },
  { id: 'heritage', label: 'Cultural Heritage', urdu: 'تاریخ و ثقافت' },
  { id: 'food', label: 'Food & Dastarkhwan', urdu: 'کھانے اور دسترخوان' },
  { id: 'craft', label: 'Craft & Bazaars', urdu: 'دستکاری اور بازار' },
  { id: 'nature', label: 'Nature & Parks', urdu: 'فطرت اور باغات' },
  { id: 'social', label: 'Chai & Social', urdu: 'چائے خانے اور بیٹھک' },
  { id: 'recreation', label: 'Recreation & Family', urdu: 'تفریح اور کھیل' }
];

const CLUSTERS: AreaCluster[] = [
  'Old City (Andar Shehr)',
  'Saddar Cantonment',
  'University Road',
  'Hayatabad',
  'Khyber Pass Corridor',
  'Ring Road & Charsadda Road'
];

/**
 * Associates an authentic visual asset with each experience
 */
function getExperienceImage(exp: Experience): string {
  const id = exp.id.toLowerCase();
  const name = exp.name.toLowerCase();

  if (id.includes('sethi') || name.includes('sethi')) return '/assets/images/sethi-house-haveli.jpg';
  if (id.includes('gor_khatri') || name.includes('gor khatri')) return '/assets/images/sethi-house-haveli.jpg';
  if (id.includes('qissa_khwani') || name.includes('qissa khwani') || name.includes('chana') || name.includes('kahwa')) return '/assets/images/qahwa-tea-bazaar.jpg';
  if (id.includes('peshawar_museum') || name.includes('museum') || name.includes('gandhara')) return '/assets/images/peshawar-museum.jpg';
  if (id.includes('mahabat') || name.includes('mahabat')) return '/assets/images/mahabat-khan-mosque.jpg';
  if (id.includes('islamia') || name.includes('islamia')) return '/assets/images/islamia-college-peshawar.jpg';
  if (id.includes('bab_e_khyber') || name.includes('khyber') || name.includes('jamrud')) return '/assets/images/bab-e-khyber-gate.jpg';
  if (id.includes('shinwari') || id.includes('karahi') || name.includes('karahi') || id.includes('charsi') || name.includes('tikka') || name.includes('kabab')) return '/assets/images/shinwari-karahi-grill.jpg';
  if (id.includes('charsadda') || name.includes('chappal') || name.includes('leather')) return '/assets/images/charsadda-leather-craft.jpg';
  if (id.includes('misgaran') || name.includes('copper') || name.includes('brass')) return '/assets/images/bazaar-copper-brass.jpg';
  if (id.includes('karkhano') || id.includes('spice') || name.includes('spice') || name.includes('apothecary')) return '/assets/images/karkhano-spices-bazaar.jpg';
  if (name.includes('naan') || name.includes('bread') || name.includes('roti')) return '/assets/images/tandoor-naan-bread.jpg';

  // Category fallbacks
  switch (exp.category) {
    case 'food':
      return '/assets/images/shinwari-karahi-grill.jpg';
    case 'craft':
      return '/assets/images/bazaar-copper-brass.jpg';
    case 'social':
      return '/assets/images/qahwa-tea-bazaar.jpg';
    case 'heritage':
      return '/assets/images/sethi-house-haveli.jpg';
    case 'nature':
      return '/assets/images/islamia-college-peshawar.jpg';
    default:
      return '/assets/images/karkhano-spices-bazaar.jpg';
  }
}

export const Explore: React.FC<ExploreProps> = ({
  onSelectExperienceForPlan,
  onNavigateToPlan,
  initialQuery,
  initialCategory
}) => {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [searchQuery, setSearchQuery] = useState(initialQuery || '');
  const [selectedCategory, setSelectedCategory] = useState<ExperienceCategory | 'all'>(initialCategory || 'all');
  const [selectedCluster, setSelectedCluster] = useState<string>('all');
  const [accessibleOnly, setAccessibleOnly] = useState(false);
  const [offersOnly, setOffersOnly] = useState(false);
  const [indoorOutdoor, setIndoorOutdoor] = useState<'all' | 'indoor' | 'outdoor' | 'mixed'>('all');

  // Selected modal experience
  const [activeModalExp, setActiveModalExp] = useState<Experience | null>(null);

  // Fetch experiences from backend API
  const fetchExperiences = () => {
    setLoading(true);
    setError(null);

    const params = new URLSearchParams();
    if (selectedCategory !== 'all') params.append('category', selectedCategory);
    if (selectedCluster !== 'all') params.append('area', selectedCluster);
    if (accessibleOnly) params.append('accessible', 'true');
    if (indoorOutdoor !== 'all') params.append('indoorOutdoor', indoorOutdoor);
    if (searchQuery.trim()) params.append('search', searchQuery.trim());

    fetch(`/api/experiences?${params.toString()}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error ${res.status}`);
        return res.json();
      })
      .then((data) => {
        let list: Experience[] = data.data || [];
        if (offersOnly) {
          list = list.filter((e) => e.offers && e.offers.length > 0);
        }
        setExperiences(list);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch experiences:', err);
        setError('Could not connect to experiences endpoint. Ensure the server is running on port 3001.');
        setLoading(false);
      });
  };

  useEffect(() => {
    if (initialQuery !== undefined) {
      setSearchQuery(initialQuery);
    }
    if (initialCategory) {
      setSelectedCategory(initialCategory);
    }
  }, [initialQuery, initialCategory]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchExperiences();
    }, 200);
    return () => clearTimeout(timer);
  }, [selectedCategory, selectedCluster, accessibleOnly, offersOnly, indoorOutdoor, searchQuery]);

  return (
    <div className="space-y-10">
      {/* Header & Vision */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-gray-200 text-[#1A73E8] text-xs font-semibold tracking-wider mb-2 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#1A73E8]" />
              <span>Verified Local Curations</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold text-gray-900">
              Explore Authentic Peshawar
            </h1>
          </div>
          <div className="text-xs text-gray-500 font-medium">
            <span className="font-bold text-gray-900">{experiences.length}</span> spots matched • 32 total in verified dataset
          </div>
        </div>
        <p className="text-gray-600 text-sm sm:text-base max-w-2xl leading-relaxed">
          Search historic havelis, authentic mutton karahi pits, Mughal caravanserais, and mountain gateways. Every venue includes verified accessibility data, Zu BRT stops, and structured promotional vouchers.
        </p>
      </div>

      {/* Search & Category Chips */}
      <div className="space-y-4">
        {/* Search Input Bar */}
        <div className="relative">
          <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by landmark name, Urdu title, historical story, or tag (e.g. 'Sethi', 'Karahi', 'Bazaar')..."
            className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-white border border-gray-200 text-gray-900 placeholder:text-gray-400 text-sm shadow-xs focus:ring-2 focus:ring-[#1A73E8] focus:border-[#1A73E8] outline-none transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-gray-400 hover:text-gray-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Categories Bar */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all border cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-[#1A73E8] text-white border-[#1A73E8] shadow-xs font-semibold'
                    : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`font-urdu text-xs opacity-80 ${isSelected ? 'text-white' : 'text-gray-400'}`}>
                  {cat.urdu}
                </span>
              </button>
            );
          })}
        </div>

        {/* Secondary Filter Dropdowns & Toggles */}
        <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
          {/* Cluster filter */}
          <div className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-xl px-3.5 py-2 shadow-2xs">
            <MapPin className="w-3.5 h-3.5 text-[#1A73E8]" />
            <select
              value={selectedCluster}
              onChange={(e) => setSelectedCluster(e.target.value)}
              className="bg-transparent text-gray-800 outline-none text-xs font-medium cursor-pointer"
            >
              <option value="all">All Clusters (6)</option>
              {CLUSTERS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Indoor / Outdoor */}
          <div className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-xl px-3.5 py-2 shadow-2xs">
            <span className="text-gray-500">Setting:</span>
            <select
              value={indoorOutdoor}
              onChange={(e) => setIndoorOutdoor(e.target.value as any)}
              className="bg-transparent text-gray-800 outline-none text-xs font-medium cursor-pointer"
            >
              <option value="all">All Settings</option>
              <option value="indoor">Indoor Only</option>
              <option value="outdoor">Outdoor Only</option>
              <option value="mixed">Mixed Setting</option>
            </select>
          </div>

          {/* Wheelchair Toggle */}
          <button
            onClick={() => setAccessibleOnly(!accessibleOnly)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl border transition-all cursor-pointer ${
              accessibleOnly
                ? 'bg-[#0F9D58] text-white border-[#0F9D58] shadow-xs'
                : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
            }`}
          >
            <Accessibility className="w-3.5 h-3.5" />
            <span>Accessible / Step-Free</span>
          </button>

          {/* Promotional Offers Only */}
          <button
            onClick={() => setOffersOnly(!offersOnly)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl border transition-all cursor-pointer ${
              offersOnly
                ? 'bg-[#EA4335] text-white border-[#EA4335] shadow-xs'
                : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
            }`}
          >
            <Tag className="w-3.5 h-3.5" />
            <span>Verified Offers (17)</span>
          </button>

          {/* Reset button if filters active */}
          {(selectedCategory !== 'all' ||
            selectedCluster !== 'all' ||
            accessibleOnly ||
            offersOnly ||
            indoorOutdoor !== 'all' ||
            searchQuery) && (
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedCluster('all');
                setAccessibleOnly(false);
                setOffersOnly(false);
                setIndoorOutdoor('all');
                setSearchQuery('');
              }}
              className="text-[#1A73E8] hover:underline font-medium text-xs px-2 cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Grid of Experience Cards */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-12">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="rounded-2xl bg-white border border-gray-200 animate-pulse space-y-4 overflow-hidden">
              <div className="h-44 bg-gray-200" />
              <div className="p-6 space-y-3">
                <div className="h-5 bg-gray-200 rounded-md w-3/4" />
                <div className="h-4 bg-gray-100 rounded-md w-1/2" />
                <div className="h-14 bg-gray-100 rounded-md w-full" />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="p-8 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm space-y-2">
          <p className="font-bold">{error}</p>
        </div>
      ) : experiences.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-white border border-dashed border-gray-200 space-y-3">
          <div className="w-12 h-12 mx-auto rounded-full bg-gray-100 text-gray-500 flex items-center justify-center">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-gray-900">No Experiences Found</h3>
          <p className="text-gray-500 text-xs max-w-sm mx-auto">
            Try adjusting your search terms or relaxing the accessibility/cluster filters to discover more of Peshawar.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {experiences.map((exp) => {
            const expImage = getExperienceImage(exp);
            return (
              <div
                key={exp.id}
                className="group flex flex-col justify-between rounded-2xl bg-white border border-gray-200 hover:border-[#1A73E8]/60 shadow-xs hover:shadow-xl transition-all overflow-hidden"
              >
                {/* Visual Image Header */}
                <div
                  onClick={() => setActiveModalExp(exp)}
                  className="relative h-48 overflow-hidden bg-stone-900 cursor-pointer"
                >
                  <img
                    src={expImage}
                    alt={exp.name}
                    className="w-full h-full object-cover photo-zoom opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                  {/* Top Category Badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-semibold tracking-wide border border-white/20 uppercase">
                      {exp.category}
                    </span>
                    {exp.accessibility.wheelchairAccessible && (
                      <span className="px-2 py-1 rounded-full bg-emerald-900/80 backdrop-blur-md text-emerald-200 text-[10px] font-medium border border-emerald-400/30">
                        Step-Free
                      </span>
                    )}
                  </div>

                  {/* Top Right Cluster Name */}
                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-gray-900 text-[11px] font-medium shadow-2xs">
                      {exp.location.area.split(' (')[0]}
                    </span>
                  </div>

                  {/* Bottom Title on Image */}
                  <div className="absolute bottom-3 inset-x-3 text-white flex items-baseline justify-between">
                    <h3 className="font-bold text-lg text-white group-hover:text-amber-200 transition-colors leading-tight line-clamp-1">
                      {exp.name}
                    </h3>
                    <span className="font-urdu text-sm text-amber-200/90 ml-2 shrink-0">
                      {exp.urduName}
                    </span>
                  </div>
                </div>

                {/* Card Body & Story */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <p className="text-gray-600 text-xs line-clamp-3 leading-relaxed">
                    {exp.culturalStory}
                  </p>

                  {/* Offer Callout Banner if Available */}
                  {exp.offers && exp.offers.length > 0 && (
                    <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-[11px] flex items-center gap-2">
                      <Tag className="w-3.5 h-3.5 shrink-0 text-amber-600" />
                      <span className="font-medium truncate">{exp.offers[0].title}: {exp.offers[0].description}</span>
                    </div>
                  )}

                  {/* Meta Details & Pricing */}
                  <div className="pt-3 border-t border-gray-100 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1 font-semibold text-gray-900">
                        <Coins className="w-3.5 h-3.5 text-[#FBBC04]" />
                        <span>PKR {exp.pricing.averageCostPerPerson.toLocaleString()}</span>
                        <span className="text-[10px] text-gray-500 font-normal">/person</span>
                      </div>

                      <div className="flex items-center gap-1 text-gray-500 text-[11px]">
                        <Clock className="w-3 h-3 text-gray-400" />
                        <span>{exp.timing.openHour} – {exp.timing.closeHour}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-gray-500">
                      <div className="flex items-center gap-1 truncate max-w-[190px]">
                        <Bus className="w-3.5 h-3.5 text-[#0F9D58] shrink-0" />
                        <span className="truncate">{exp.location.nearestBrtStation || exp.location.area}</span>
                      </div>
                      <span className="text-[10px] font-medium text-gray-400">
                        {exp.timing.typicalDurationMinutes} min stay
                      </span>
                    </div>

                    {/* Inspect Button */}
                    <button
                      onClick={() => setActiveModalExp(exp)}
                      className="w-full mt-1 py-2.5 rounded-xl bg-gray-50 hover:bg-[#1A73E8] text-gray-800 hover:text-white border border-gray-200 hover:border-[#1A73E8] font-medium text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                    >
                      <span>View Heritage Details & Offers</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Experience Inspection Modal */}
      {activeModalExp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl border border-gray-200 shadow-2xl overflow-hidden">
            {/* Modal Rainbow Track */}
            <DevFestRainbowTrack height="h-[3px]" />

            {/* Modal Photo Header */}
            <div className="relative h-60 sm:h-72 overflow-hidden bg-stone-900">
              <img
                src={getExperienceImage(activeModalExp)}
                alt={activeModalExp.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              {/* Close button */}
              <button
                onClick={() => setActiveModalExp(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 border border-white/20 shadow-xs cursor-pointer z-10"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Title & Urdu */}
              <div className="absolute bottom-5 inset-x-6 text-white space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#1A73E8] text-white">
                    {activeModalExp.category}
                  </span>
                  <span className="text-xs text-gray-300">• {activeModalExp.location.area}</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <h2 className="text-2xl sm:text-3xl font-bold">{activeModalExp.name}</h2>
                  <span className="font-urdu text-xl text-amber-200">{activeModalExp.urduName}</span>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6">
              {/* Cultural Story */}
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1A73E8]">
                  Cultural Heritage & History
                </span>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  {activeModalExp.culturalStory}
                </p>
              </div>

              {/* Insider Tip Highlight Box */}
              {activeModalExp.insiderTip && (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-wider text-amber-900">
                      Local Insider Advice
                    </h5>
                    <p className="text-xs sm:text-sm text-amber-800 mt-0.5 leading-relaxed">
                      {activeModalExp.insiderTip}
                    </p>
                  </div>
                </div>
              )}

              {/* Operational & Pricing Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-gray-50 border border-gray-200 space-y-0.5">
                  <span className="text-[10px] uppercase font-semibold text-gray-500">Average Cost</span>
                  <p className="text-base font-bold text-gray-900">
                    PKR {activeModalExp.pricing.averageCostPerPerson}
                  </p>
                  <span className="text-[10px] text-gray-400">per person</span>
                </div>

                <div className="p-3 rounded-xl bg-gray-50 border border-gray-200 space-y-0.5">
                  <span className="text-[10px] uppercase font-semibold text-gray-500">Operating Hours</span>
                  <p className="font-mono text-xs font-bold text-gray-900 pt-1">
                    {activeModalExp.timing.openHour} - {activeModalExp.timing.closeHour}
                  </p>
                  <span className="text-[10px] text-gray-400">
                    {activeModalExp.timing.closedDays.length > 0 ? `Closed ${activeModalExp.timing.closedDays.join(', ')}` : 'Open daily'}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-gray-50 border border-gray-200 space-y-0.5">
                  <span className="text-[10px] uppercase font-semibold text-gray-500">Transit Access</span>
                  <p className="text-xs font-bold text-gray-900 truncate pt-1">
                    {activeModalExp.location.nearestBrtStation || 'Feeder bus'}
                  </p>
                  <span className="text-[10px] text-[#0F9D58] font-medium">Zu BRT Corridor</span>
                </div>

                <div className="p-3 rounded-xl bg-gray-50 border border-gray-200 space-y-0.5">
                  <span className="text-[10px] uppercase font-semibold text-gray-500">Accessibility</span>
                  <p className="text-xs font-bold text-gray-900 pt-1">
                    {activeModalExp.accessibility.wheelchairAccessible ? 'Step-Free Ramps' : 'Steep Historic Steps'}
                  </p>
                  <span className="text-[10px] text-gray-400 capitalize">
                    {activeModalExp.accessibility.physicalExertionLevel} exertion
                  </span>
                </div>
              </div>

              {/* Promotional Offers */}
              {activeModalExp.offers && activeModalExp.offers.length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#EA4335]">
                    Verified Promotional Vouchers
                  </span>
                  <div className="space-y-2">
                    {activeModalExp.offers.map((off) => (
                      <div
                        key={off.offerId}
                        className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="flex items-center gap-2.5">
                          <Tag className="w-4 h-4 text-amber-600 shrink-0" />
                          <div>
                            <span className="font-bold">{off.title}</span>
                            <p className="text-[11px] text-amber-800">{off.description}</p>
                          </div>
                        </div>
                        <span className="px-2 py-1 rounded-lg bg-[#EA4335] text-white font-bold text-[11px] shrink-0">
                          {off.discountType === 'percentage' ? `${off.discountValue}% OFF` : `PKR ${off.discountValue} OFF`}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-4 border-t border-gray-200 flex flex-wrap items-center justify-end gap-3">
                <button
                  onClick={() => setActiveModalExp(null)}
                  className="px-5 py-2.5 rounded-xl bg-white border border-gray-200 text-gray-700 text-xs font-medium hover:bg-gray-50 cursor-pointer"
                >
                  Close
                </button>

                <button
                  onClick={() => {
                    if (onSelectExperienceForPlan) {
                      onSelectExperienceForPlan(activeModalExp);
                    } else {
                      onNavigateToPlan();
                    }
                    setActiveModalExp(null);
                  }}
                  className="px-6 py-2.5 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white text-xs font-semibold shadow-sm hover:shadow-md transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-amber-200" />
                  <span>Curate Itinerary Around This Spot</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
