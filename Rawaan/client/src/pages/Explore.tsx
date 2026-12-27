import React, { useState, useEffect } from 'react';
import {
  Search,
  MapPin,
  Clock,
  Coins,
  Bus,
  Tag,
  X,
  Info,
  AlertCircle,
  Accessibility,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Experience, ExperienceCategory, AreaCluster } from '../types';
import { ClusterIcon } from '../components/common/CulturalGraphics';

interface ExploreProps {
  onSelectExperienceForPlan?: (experience: Experience) => void;
  onNavigateToPlan: () => void;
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

export const Explore: React.FC<ExploreProps> = ({ onSelectExperienceForPlan, onNavigateToPlan }) => {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ExperienceCategory | 'all'>('all');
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
    const timer = setTimeout(() => {
      fetchExperiences();
    }, 200);
    return () => clearTimeout(timer);
  }, [selectedCategory, selectedCluster, accessibleOnly, offersOnly, indoorOutdoor, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Header & Vision */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#C25E38]">
              Verified Curated Directory
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#231712]">
              Explore Authentic Peshawar
            </h1>
          </div>
          <div className="text-xs text-stone-500 font-mono">
            {experiences.length} spots matched • 32 total in verified dataset
          </div>
        </div>
        <p className="text-stone-600 text-sm max-w-2xl">
          Search historic havelis, authentic mutton karahi pits, Mughal caravanserais, and mountain gateways. Every venue includes verified accessibility data, Zu BRT stops, and structured promotional vouchers.
        </p>
      </div>

      {/* Search & Category Chips */}
      <div className="space-y-4">
        {/* Search Input Bar */}
        <div className="relative">
          <Search className="w-5 h-5 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by landmark name, Urdu title, historical story, or tag (e.g. 'Sethi', 'Karahi', 'Bazaar')..."
            className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-white border border-[#E7DECE] text-stone-900 placeholder:text-stone-400 text-sm shadow-xs focus:ring-2 focus:ring-[#C25E38] focus:border-[#C25E38] outline-none transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-stone-400 hover:text-stone-700"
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
                className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all border cursor-pointer ${
                  isSelected
                    ? 'bg-[#C25E38] text-white border-[#C25E38] shadow-xs'
                    : 'bg-white text-stone-700 border-[#E7DECE] hover:bg-[#F3ECE1]'
                }`}
              >
                <span>{cat.label}</span>
                <span className="font-urdu ml-1.5 opacity-80">{cat.urdu}</span>
              </button>
            );
          })}
        </div>

        {/* Secondary Filter Dropdowns & Toggles */}
        <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
          {/* Cluster filter */}
          <div className="flex items-center gap-1.5 bg-white border border-[#E7DECE] rounded-xl px-3 py-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#C25E38]" />
            <select
              value={selectedCluster}
              onChange={(e) => setSelectedCluster(e.target.value)}
              className="bg-transparent text-stone-800 outline-none text-xs font-medium cursor-pointer"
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
          <div className="flex items-center gap-1.5 bg-white border border-[#E7DECE] rounded-xl px-3 py-1.5">
            <span className="text-stone-500">Setting:</span>
            <select
              value={indoorOutdoor}
              onChange={(e) => setIndoorOutdoor(e.target.value as any)}
              className="bg-transparent text-stone-800 outline-none text-xs font-medium cursor-pointer"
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
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
              accessibleOnly
                ? 'bg-[#059669] text-white border-[#059669] shadow-xs'
                : 'bg-white text-stone-700 border-[#E7DECE] hover:bg-[#F3ECE1]'
            }`}
          >
            <Accessibility className="w-3.5 h-3.5" />
            <span>Accessible / Elderly Friendly</span>
          </button>

          {/* Promotional Offers Only */}
          <button
            onClick={() => setOffersOnly(!offersOnly)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
              offersOnly
                ? 'bg-[#B45309] text-white border-[#B45309] shadow-xs'
                : 'bg-white text-stone-700 border-[#E7DECE] hover:bg-[#F3ECE1]'
            }`}
          >
            <Tag className="w-3.5 h-3.5" />
            <span>Promotional Offers (17)</span>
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
              className="text-[#C25E38] hover:underline font-medium text-xs px-2 cursor-pointer"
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
            <div key={n} className="p-6 rounded-2xl bg-white border border-[#E7DECE] animate-pulse space-y-4">
              <div className="h-5 bg-stone-200 rounded-md w-3/4" />
              <div className="h-4 bg-stone-100 rounded-md w-1/2" />
              <div className="h-16 bg-stone-100 rounded-md w-full" />
              <div className="h-8 bg-stone-200 rounded-xl w-full" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="p-8 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm space-y-2">
          <div className="flex items-center gap-2 font-bold">
            <AlertCircle className="w-5 h-5 text-red-600" />
            <span>Connection Error</span>
          </div>
          <p>{error}</p>
        </div>
      ) : experiences.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-white border border-dashed border-[#E7DECE] space-y-3">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#F3ECE1] text-[#78350F] flex items-center justify-center">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-lg font-bold text-stone-900">No Experiences Found</h3>
          <p className="text-stone-500 text-xs max-w-sm mx-auto">
            Try adjusting your search terms or relaxing the accessibility/cluster filters to discover more of Peshawar.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="group flex flex-col justify-between p-6 rounded-2xl bg-white border border-[#E7DECE] hover:border-[#C25E38] shadow-xs hover:shadow-md transition-all space-y-4"
            >
              {/* Card Header */}
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <ClusterIcon cluster={exp.location.area} className="w-8 h-8" />
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[#C25E38]">
                        {exp.category}
                      </span>
                      <h3 className="font-serif font-bold text-lg text-[#231712] group-hover:text-[#C25E38] transition-colors leading-snug">
                        {exp.name}
                      </h3>
                    </div>
                  </div>
                  <span className="font-urdu text-sm font-semibold text-[#89381C] shrink-0">
                    {exp.urduName}
                  </span>
                </div>

                <p className="text-stone-600 text-xs line-clamp-3 leading-relaxed">
                  {exp.culturalStory}
                </p>

                {/* Offer Callout Banner if Available */}
                {exp.offers && exp.offers.length > 0 && (
                  <div className="p-2.5 rounded-xl bg-[#FEF3C7] border border-[#F59E0B]/30 text-[#92400E] text-[11px] flex items-center gap-2">
                    <Tag className="w-3.5 h-3.5 shrink-0 text-[#B45309]" />
                    <span className="font-medium truncate">{exp.offers[0].title}: {exp.offers[0].description}</span>
                  </div>
                )}
              </div>

              {/* Card Meta Footer */}
              <div className="pt-3 border-t border-[#E7DECE] space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 font-semibold text-stone-900">
                    <Coins className="w-3.5 h-3.5 text-[#B45309]" />
                    <span>PKR {exp.pricing.averageCostPerPerson.toLocaleString()}</span>
                    <span className="text-[10px] text-stone-400 font-normal">/person</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-stone-500 text-[11px]">
                    <Clock className="w-3 h-3 text-stone-400" />
                    <span>{exp.timing.openHour} - {exp.timing.closeHour}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-stone-500">
                  <div className="flex items-center gap-1 truncate max-w-[170px]">
                    <Bus className="w-3 h-3 text-emerald-600 shrink-0" />
                    <span className="truncate">{exp.location.nearestBrtStation || exp.location.area}</span>
                  </div>

                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      exp.accessibility.wheelchairAccessible
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-stone-100 text-stone-600'
                    }`}
                  >
                    {exp.accessibility.wheelchairAccessible ? 'Wheelchair OK' : 'Moderate Steps'}
                  </span>
                </div>

                {/* Inspect Button */}
                <button
                  onClick={() => setActiveModalExp(exp)}
                  className="w-full py-2.5 rounded-xl bg-[#FBF8F3] hover:bg-[#C25E38] text-[#231712] hover:text-white border border-[#E7DECE] hover:border-[#C25E38] font-medium text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Inspect Cultural Details & Offers</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Experience Inspection Modal */}
      {activeModalExp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FBF8F3] rounded-3xl border border-[#E7DECE] shadow-2xl p-6 sm:p-8 space-y-6">
            {/* Close button */}
            <button
              onClick={() => setActiveModalExp(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white text-stone-500 hover:text-stone-900 border border-[#E7DECE] shadow-xs cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="space-y-1.5 pr-8">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#C25E38]/10 text-[#C25E38]">
                  {activeModalExp.category}
                </span>
                <span className="text-xs text-stone-500">• {activeModalExp.location.area}</span>
              </div>
              <div className="flex flex-wrap items-baseline gap-3">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#231712]">
                  {activeModalExp.name}
                </h2>
                <span className="font-urdu text-xl text-[#89381C] font-bold">
                  {activeModalExp.urduName}
                </span>
              </div>
              <p className="text-xs text-stone-500 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#C25E38]" />
                <span>{activeModalExp.location.address}</span>
              </p>
            </div>

            {/* Cultural Narrative */}
            <div className="p-4 rounded-2xl bg-white border border-[#E7DECE] space-y-2">
              <h4 className="font-serif text-sm font-bold text-[#231712] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#C25E38]" />
                <span>Cultural Heritage & Significance</span>
              </h4>
              <p className="text-stone-700 text-xs sm:text-sm leading-relaxed">
                {activeModalExp.culturalStory}
              </p>
            </div>

            {/* Insider Tip */}
            <div className="p-4 rounded-2xl bg-[#FEF3C7] border border-[#F59E0B]/30 space-y-1">
              <h4 className="font-serif text-xs font-bold text-[#92400E] flex items-center gap-1.5 uppercase tracking-wide">
                <Info className="w-3.5 h-3.5 text-[#B45309]" />
                <span>Local Insider Tip</span>
              </h4>
              <p className="text-[#78350F] text-xs leading-relaxed italic">
                "{activeModalExp.insiderTip}"
              </p>
            </div>

            {/* Key Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-white border border-[#E7DECE] space-y-1">
                <span className="text-stone-400 text-[10px] uppercase font-bold">Adult Price</span>
                <p className="font-bold text-stone-900">PKR {activeModalExp.pricing.averageCostPerPerson}</p>
                <p className="text-[10px] text-stone-500">Tier: {activeModalExp.pricing.tier}</p>
              </div>

              <div className="p-3 rounded-xl bg-white border border-[#E7DECE] space-y-1">
                <span className="text-stone-400 text-[10px] uppercase font-bold">Operating Hours</span>
                <p className="font-bold text-stone-900">{activeModalExp.timing.openHour} - {activeModalExp.timing.closeHour}</p>
                <p className="text-[10px] text-stone-500">Duration: {activeModalExp.timing.typicalDurationMinutes}m</p>
              </div>

              <div className="p-3 rounded-xl bg-white border border-[#E7DECE] space-y-1">
                <span className="text-stone-400 text-[10px] uppercase font-bold">Zu BRT Access</span>
                <p className="font-bold text-emerald-800 truncate">{activeModalExp.location.nearestBrtStation || 'Feeder bus'}</p>
                <p className="text-[10px] text-stone-500">Dedicated corridor</p>
              </div>

              <div className="p-3 rounded-xl bg-white border border-[#E7DECE] space-y-1">
                <span className="text-stone-400 text-[10px] uppercase font-bold">Accessibility</span>
                <p className={`font-bold ${activeModalExp.accessibility.wheelchairAccessible ? 'text-emerald-700' : 'text-amber-700'}`}>
                  {activeModalExp.accessibility.wheelchairAccessible ? 'Wheelchair Ready' : 'Limited Access'}
                </p>
                <p className="text-[10px] text-stone-500">Exertion: {activeModalExp.accessibility.physicalExertionLevel}</p>
              </div>
            </div>

            {/* Accessibility Detail */}
            <div className="text-xs text-stone-600 bg-stone-100/70 p-3 rounded-xl space-y-1">
              <span className="font-semibold text-stone-800">Accessibility & Mobility Profile:</span>
              <p className="text-[11px] leading-relaxed">{activeModalExp.accessibility.notes}</p>
            </div>

            {/* Promotional Offers Section */}
            {activeModalExp.offers && activeModalExp.offers.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-serif text-sm font-bold text-[#231712]">Available Promotional Offers</h4>
                <div className="space-y-2">
                  {activeModalExp.offers.map((off) => (
                    <div
                      key={off.offerId}
                      className="p-3.5 rounded-xl bg-white border border-[#F59E0B]/40 shadow-xs flex items-start justify-between gap-3 text-xs"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Tag className="w-4 h-4 text-[#B45309]" />
                          <span className="font-bold text-stone-900">{off.title}</span>
                          <span className="px-2 py-0.2 rounded-full text-[10px] font-bold bg-[#FEF3C7] text-[#92400E]">
                            {off.discountType === 'percentage' ? `${off.discountValue}% OFF` : `PKR ${off.discountValue} OFF`}
                          </span>
                        </div>
                        <p className="text-stone-600 text-[11px]">{off.description}</p>
                        <p className="text-[10px] text-stone-400">
                          Valid on: {off.validDays.join(', ')} • {off.validFromHour} to {off.validToHour} • Expires {off.expirationDate}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Simulated Data Disclaimer */}
            <div className="text-[11px] text-stone-400 border-t border-[#E7DECE] pt-3">
              <p>{activeModalExp.operationalDataDisclaimer}</p>
            </div>

            {/* Modal Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setActiveModalExp(null)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-stone-300 text-stone-700 text-xs font-semibold hover:bg-stone-100 transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  if (onSelectExperienceForPlan) onSelectExperienceForPlan(activeModalExp);
                  setActiveModalExp(null);
                  onNavigateToPlan();
                }}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#C25E38] hover:bg-[#9F4522] text-white text-xs font-semibold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Build Journey with this Category</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
