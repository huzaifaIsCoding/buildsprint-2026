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
  ArrowRight,
  Camera,
  RotateCcw,
  Info,
  ExternalLink,
  Star,
  SlidersHorizontal,
  ChevronDown,
  Plus
} from 'lucide-react';
import { Experience, ExperienceCategory, AreaCluster } from '../types';
import { DevFestRainbowTrack } from '../components/common/CulturalGraphics';
import { getExperienceImageMeta, DEFAULT_FALLBACK_IMAGE } from '../utils/experienceImages';
import { WeatherBadge } from '../components/common/WeatherBadge';

interface ExploreProps {
  onSelectExperienceForPlan?: (experience: Experience) => void;
  onNavigateToPlan: () => void;
  initialQuery?: string;
  initialCategory?: ExperienceCategory;
}

const CATEGORIES: { id: ExperienceCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Spots' },
  { id: 'heritage', label: 'Heritage' },
  { id: 'food', label: 'Food' },
  { id: 'craft', label: 'Craft' },
  { id: 'nature', label: 'Nature' },
  { id: 'social', label: 'Chai & Social' },
  { id: 'recreation', label: 'Recreation' }
];

const CLUSTERS: AreaCluster[] = [
  'Old City (Andar Shehr)',
  'Saddar Cantonment',
  'University Road',
  'Hayatabad',
  'Khyber Pass Corridor',
  'Ring Road & Charsadda Road'
];

const INITIAL_PAGE_SIZE = 12;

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

  // Filter Popover visibility
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  // Pagination / Display limit
  const [visibleCount, setVisibleCount] = useState(INITIAL_PAGE_SIZE);

  // Selected modal experience
  const [activeModalExp, setActiveModalExp] = useState<Experience | null>(null);

  // Synchronize incoming props with local state and clear stale filters when navigating
  useEffect(() => {
    if (initialQuery !== undefined) {
      setSearchQuery(initialQuery);
    }
    setSelectedCategory(initialCategory || 'all');
  }, [initialQuery, initialCategory]);

  // Reset pagination limit when search or filters change
  useEffect(() => {
    setVisibleCount(INITIAL_PAGE_SIZE);
  }, [selectedCategory, selectedCluster, accessibleOnly, offersOnly, indoorOutdoor, searchQuery]);

  // Keyboard escape handler for modal and filter popover
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeModalExp) setActiveModalExp(null);
        if (showFilterMenu) setShowFilterMenu(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModalExp, showFilterMenu]);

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
    }, 150);
    return () => clearTimeout(timer);
  }, [selectedCategory, selectedCluster, accessibleOnly, offersOnly, indoorOutdoor, searchQuery]);

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedCluster('all');
    setAccessibleOnly(false);
    setOffersOnly(false);
    setIndoorOutdoor('all');
    setSearchQuery('');
  };

  const activeAdvancedFilterCount =
    (selectedCluster !== 'all' ? 1 : 0) +
    (accessibleOnly ? 1 : 0) +
    (offersOnly ? 1 : 0) +
    (indoorOutdoor !== 'all' ? 1 : 0);

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    activeAdvancedFilterCount > 0 ||
    Boolean(searchQuery.trim());

  const handleAddToMyDay = (exp: Experience) => {
    if (onSelectExperienceForPlan) {
      onSelectExperienceForPlan(exp);
    } else {
      onNavigateToPlan();
    }
  };

  // Sliced experiences for initial 9-12 limit with Load More
  const visibleExperiences = experiences.slice(0, visibleCount);
  const hasMore = experiences.length > visibleCount;

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Header Section */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-gray-200 text-[#1A73E8] text-xs font-semibold tracking-wider mb-2 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#1A73E8]" />
              <span>Peshawar Travel Discovery</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight">
              Explore Peshawar
            </h1>
          </div>
          <div className="text-xs text-gray-500 font-medium">
            <span className="font-bold text-gray-900">{experiences.length}</span> destinations matching • 32 total
          </div>
        </div>
        <p className="text-gray-600 text-sm sm:text-base max-w-2xl leading-relaxed">
          Discover historic havelis, centuries-old tea houses, Gandharan antiquity, and bustling food streets with authentic photography, Zu BRT transit connections, and transparent local budgets.
        </p>

        {/* Real-time Weather Telemetry */}
        <WeatherBadge mode="banner" />
      </div>

      {/* Search & Category Filter Bar */}
      <div className="space-y-3">
        {/* Search Bar + Filter Trigger */}
        <div className="flex items-center gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search destinations, stories, or foods (e.g. Sethi, Karahi, Bazaar)..."
              className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white border border-gray-200 text-gray-900 placeholder:text-gray-400 text-sm shadow-2xs focus:ring-2 focus:ring-[#1A73E8] focus:border-[#1A73E8] outline-none transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-gray-400 hover:text-gray-700 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filter Popover Button */}
          <div className="relative">
            <button
              onClick={() => setShowFilterMenu(!showFilterMenu)}
              className={`px-4 py-3 rounded-2xl border text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-2xs ${
                activeAdvancedFilterCount > 0
                  ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                  : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
              }`}
              aria-label="Open filter options"
              aria-expanded={showFilterMenu}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="hidden sm:inline">Filters</span>
              {activeAdvancedFilterCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-white text-[#1A73E8] font-bold text-xs flex items-center justify-center">
                  {activeAdvancedFilterCount}
                </span>
              )}
            </button>

            {/* Filter Popover Dropdown Panel */}
            {showFilterMenu && (
              <>
                <div
                  className="fixed inset-0 z-40 bg-black/20 sm:bg-transparent"
                  onClick={() => setShowFilterMenu(false)}
                />
                <div className="absolute right-0 top-full mt-2 z-50 w-72 sm:w-80 p-4 bg-white rounded-2xl border border-gray-200 shadow-xl space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900">
                      Filter Destinations
                    </h4>
                    <button
                      onClick={() => setShowFilterMenu(false)}
                      className="text-gray-400 hover:text-gray-700 p-1 cursor-pointer"
                      aria-label="Close filters"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Sector / Area Cluster */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#1A73E8]" />
                      <span>Neighborhood Sector</span>
                    </label>
                    <select
                      value={selectedCluster}
                      onChange={(e) => setSelectedCluster(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs text-gray-800 outline-none focus:ring-1 focus:ring-[#1A73E8] cursor-pointer"
                    >
                      <option value="all">All Sectors (6)</option>
                      {CLUSTERS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Setting (Indoor / Outdoor) */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700">Setting</label>
                    <div className="grid grid-cols-2 gap-1.5 text-xs">
                      {(['all', 'indoor', 'outdoor', 'mixed'] as const).map((mode) => (
                        <button
                          key={mode}
                          onClick={() => setIndoorOutdoor(mode)}
                          className={`py-1.5 px-2 rounded-lg text-xs font-medium border capitalize transition-all cursor-pointer ${
                            indoorOutdoor === mode
                              ? 'bg-blue-50 text-[#1A73E8] border-[#1A73E8] font-semibold'
                              : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                          }`}
                        >
                          {mode === 'all' ? 'All Settings' : mode}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Accessibility & Offers Toggles */}
                  <div className="space-y-2 pt-1 border-t border-gray-100">
                    <label className="flex items-center justify-between p-2 rounded-xl bg-gray-50 hover:bg-gray-100/80 transition-colors cursor-pointer">
                      <span className="text-xs font-medium text-gray-800 flex items-center gap-2">
                        <Accessibility className="w-4 h-4 text-[#0F9D58]" />
                        Step-Free Accessible
                      </span>
                      <input
                        type="checkbox"
                        checked={accessibleOnly}
                        onChange={(e) => setAccessibleOnly(e.target.checked)}
                        className="rounded text-[#0F9D58] focus:ring-[#0F9D58] w-4 h-4 cursor-pointer"
                      />
                    </label>

                    <label className="flex items-center justify-between p-2 rounded-xl bg-gray-50 hover:bg-gray-100/80 transition-colors cursor-pointer">
                      <span className="text-xs font-medium text-gray-800 flex items-center gap-2">
                        <Tag className="w-4 h-4 text-[#EA4335]" />
                        Special Offers Only
                      </span>
                      <input
                        type="checkbox"
                        checked={offersOnly}
                        onChange={(e) => setOffersOnly(e.target.checked)}
                        className="rounded text-[#EA4335] focus:ring-[#EA4335] w-4 h-4 cursor-pointer"
                      />
                    </label>
                  </div>

                  {/* Popover Action Buttons */}
                  <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs">
                    <button
                      onClick={handleResetFilters}
                      className="text-gray-500 hover:text-gray-900 font-medium cursor-pointer"
                    >
                      Reset All
                    </button>
                    <button
                      onClick={() => setShowFilterMenu(false)}
                      className="px-4 py-1.5 rounded-lg bg-[#1A73E8] text-white font-semibold hover:bg-[#1557B0] transition-colors cursor-pointer"
                    >
                      Apply Filters
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Compact Category Pills (Bilingual Urdu text removed for clarity & consistency) */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none text-xs sm:text-sm">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-full whitespace-nowrap transition-all border cursor-pointer font-medium ${
                  isSelected
                    ? 'bg-[#1A73E8] text-white border-[#1A73E8] shadow-xs font-semibold'
                    : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Active Filter Tags & Quick Reset */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 text-xs pt-0.5">
            <span className="text-gray-400 font-medium">Active:</span>
            {selectedCategory !== 'all' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 text-[#1A73E8] border border-blue-200 font-medium">
                {CATEGORIES.find((c) => c.id === selectedCategory)?.label}
                <button
                  onClick={() => setSelectedCategory('all')}
                  className="hover:text-blue-900 cursor-pointer"
                  aria-label="Remove category filter"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {selectedCluster !== 'all' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 text-[#1A73E8] border border-blue-200 font-medium">
                {selectedCluster.split(' (')[0]}
                <button
                  onClick={() => setSelectedCluster('all')}
                  className="hover:text-blue-900 cursor-pointer"
                  aria-label="Remove area filter"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {indoorOutdoor !== 'all' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gray-100 text-gray-700 border border-gray-200 font-medium capitalize">
                {indoorOutdoor}
                <button
                  onClick={() => setIndoorOutdoor('all')}
                  className="hover:text-gray-900 cursor-pointer"
                  aria-label="Remove setting filter"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {accessibleOnly && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-medium">
                Step-Free
                <button
                  onClick={() => setAccessibleOnly(false)}
                  className="hover:text-emerald-900 cursor-pointer"
                  aria-label="Remove accessibility filter"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {offersOnly && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-50 text-red-800 border border-red-200 font-medium">
                Special Offers
                <button
                  onClick={() => setOffersOnly(false)}
                  className="hover:text-red-900 cursor-pointer"
                  aria-label="Remove offers filter"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            <button
              onClick={handleResetFilters}
              className="text-[#1A73E8] hover:underline font-medium text-xs px-1.5 flex items-center gap-1 cursor-pointer ml-auto sm:ml-0"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset All</span>
            </button>
          </div>
        )}
      </div>

      {/* Grid of Experience Cards */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="rounded-2xl bg-white border border-gray-200 animate-pulse overflow-hidden shadow-xs">
              <div className="h-52 bg-gray-100" />
              <div className="p-5 space-y-3">
                <div className="h-5 bg-gray-200 rounded-md w-3/4" />
                <div className="h-4 bg-gray-100 rounded-md w-1/2" />
                <div className="h-10 bg-gray-100 rounded-md w-full" />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="p-8 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm space-y-2">
          <p className="font-bold">{error}</p>
        </div>
      ) : experiences.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-white border border-dashed border-gray-200 space-y-4">
          <div className="w-12 h-12 mx-auto rounded-full bg-gray-100 text-gray-500 flex items-center justify-center">
            <Search className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-gray-900">No Destinations Found</h3>
            <p className="text-gray-500 text-xs sm:text-sm max-w-sm mx-auto">
              No spots matched your current search filters. Try clearing some criteria to discover more venues.
            </p>
          </div>
          <button
            onClick={handleResetFilters}
            className="px-4 py-2 rounded-xl bg-[#1A73E8] text-white text-xs font-semibold hover:bg-[#1557B0] transition-colors cursor-pointer"
          >
            Show All 32 Spots
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {visibleExperiences.map((exp) => {
              const imgMeta = getExperienceImageMeta(exp);
              return (
                <div
                  key={exp.id}
                  className="group flex flex-col justify-between rounded-2xl bg-white border border-gray-200/90 hover:border-[#1A73E8]/60 shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden"
                >
                  {/* Visual Photography Hero */}
                  <div
                    onClick={() => setActiveModalExp(exp)}
                    className="relative h-52 overflow-hidden bg-stone-900 cursor-pointer"
                  >
                    <img
                      src={imgMeta.url}
                      alt={exp.name}
                      onError={(e) => {
                        e.currentTarget.src = DEFAULT_FALLBACK_IMAGE;
                      }}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Minimal Category Tag (Top Left) */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-semibold tracking-wide border border-white/20 capitalize">
                        {exp.category}
                      </span>
                      {exp.accessibility.wheelchairAccessible && (
                        <span className="p-1 rounded-full bg-black/60 backdrop-blur-md text-emerald-300 border border-white/20" title="Step-free accessible">
                          <Accessibility className="w-3 h-3" />
                        </span>
                      )}
                    </div>

                    {/* Area Badge (Top Right) */}
                    <div className="absolute top-3 right-3">
                      <span className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-gray-900 text-[11px] font-medium shadow-2xs">
                        {exp.location.area.split(' (')[0]}
                      </span>
                    </div>

                    {/* Representative Notice if Applicable */}
                    {imgMeta.isRepresentative && (
                      <div className="absolute bottom-2.5 left-3">
                        <span className="px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-amber-300 text-[10px] font-medium border border-amber-400/30">
                          Representative Setting
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3.5">
                    {/* Destination Names */}
                    <div className="space-y-0.5 cursor-pointer" onClick={() => setActiveModalExp(exp)}>
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-bold text-base sm:text-lg text-gray-950 group-hover:text-[#1A73E8] transition-colors leading-snug line-clamp-1">
                          {exp.name}
                        </h3>
                        <span className="font-urdu text-sm text-gray-500 shrink-0 font-normal">
                          {exp.urduName}
                        </span>
                      </div>
                      <p className="text-gray-600 text-xs line-clamp-2 leading-relaxed pt-0.5">
                        {exp.culturalStory}
                      </p>
                    </div>

                    {/* Offer Tag if Available */}
                    {exp.offers && exp.offers.length > 0 && (
                      <div className="px-2.5 py-1.5 rounded-lg bg-amber-50/90 border border-amber-200/80 text-amber-900 text-[11px] flex items-center gap-2">
                        <Tag className="w-3.5 h-3.5 shrink-0 text-amber-600" />
                        <span className="font-medium truncate">{exp.offers[0].title}: {exp.offers[0].description}</span>
                      </div>
                    )}

                    {/* Meta Details & Pricing */}
                    <div className="pt-3 border-t border-gray-100 space-y-3">
                      <div className="flex items-center justify-between text-xs text-gray-600">
                        <div className="flex items-center gap-1 font-semibold text-gray-900">
                          <Coins className="w-3.5 h-3.5 text-[#FBBC04]" />
                          <span>PKR {exp.pricing.averageCostPerPerson.toLocaleString()}</span>
                          <span className="text-[10px] text-gray-400 font-normal">/person</span>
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

                      {/* Action Buttons: View Details & Quick Add */}
                      <div className="flex items-center gap-2 pt-0.5">
                        <button
                          onClick={() => setActiveModalExp(exp)}
                          className="flex-1 py-2.5 rounded-xl bg-gray-50 hover:bg-[#1A73E8] text-gray-800 hover:text-white border border-gray-200 hover:border-[#1A73E8] font-semibold text-xs transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                        >
                          <span>View Details</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleAddToMyDay(exp)}
                          title="Add to my day plan"
                          className="p-2.5 rounded-xl bg-blue-50 hover:bg-[#1A73E8] text-[#1A73E8] hover:text-white border border-blue-200 hover:border-[#1A73E8] transition-all cursor-pointer shadow-2xs"
                          aria-label={`Add ${exp.name} to plan`}
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Load More Button */}
          {hasMore && (
            <div className="text-center pt-2">
              <button
                onClick={() => setVisibleCount((prev) => prev + INITIAL_PAGE_SIZE)}
                className="px-6 py-3 rounded-2xl bg-white border border-gray-200 hover:border-[#1A73E8] text-gray-800 hover:text-[#1A73E8] text-xs sm:text-sm font-semibold shadow-xs hover:shadow-md transition-all cursor-pointer inline-flex items-center gap-2"
              >
                <span>Load More Destinations</span>
                <span className="text-xs text-gray-400 font-normal">
                  (Showing {visibleExperiences.length} of {experiences.length})
                </span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Heritage Photography Attribution Notice */}
      <div className="p-4 rounded-2xl bg-gray-50/80 border border-gray-200/80 flex items-start gap-3 text-xs text-gray-500">
        <Info className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-gray-700 font-semibold">Verified Heritage & Ground Truth:</strong> Photography is authenticated through local Creative Commons archives and live Google Places integration. Operational hours and entry fees reflect real local guidelines; timings may adjust during regional festivals or Friday prayer periods.
        </p>
      </div>

      {/* Destination Details Modal */}
      {activeModalExp && (() => {
        const modalImg = getExperienceImageMeta(activeModalExp);
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
            {/* Backdrop click to dismiss */}
            <div className="fixed inset-0" onClick={() => setActiveModalExp(null)} />

            <div className="relative w-full max-w-2xl max-h-[92vh] flex flex-col bg-white rounded-3xl border border-gray-200 shadow-2xl overflow-hidden z-10">
              {/* DevFest Track */}
              <DevFestRainbowTrack height="h-[3px]" />

              {/* Scrollable Content Body */}
              <div className="overflow-y-auto flex-1">
                {/* Photography Header */}
                <div className="relative h-64 sm:h-76 overflow-hidden bg-stone-900">
                  <img
                    src={modalImg.url}
                    alt={activeModalExp.name}
                    onError={(e) => {
                      e.currentTarget.src = DEFAULT_FALLBACK_IMAGE;
                    }}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                  {/* Close button with large tap target */}
                  <button
                    onClick={() => setActiveModalExp(null)}
                    className="absolute top-4 right-4 p-2.5 rounded-full bg-black/50 text-white hover:bg-black/80 border border-white/20 shadow-xs cursor-pointer z-20"
                    aria-label="Close details"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {/* Photo Attribution Pill */}
                  <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-1.5 max-w-[75%]">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white/90 text-[10px] border border-white/20">
                      <Camera className="w-3 h-3 text-amber-300" />
                      <span className="truncate">{modalImg.landmark} • {modalImg.author}</span>
                    </span>
                    {modalImg.isRepresentative && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-amber-400/90 text-stone-950 text-[10px] font-bold shadow-xs">
                        Representative Setting
                      </span>
                    )}
                  </div>

                  {/* Modal Title Overlay */}
                  <div className="absolute bottom-5 inset-x-6 text-white space-y-1">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider bg-[#1A73E8] text-white">
                        {activeModalExp.category}
                      </span>
                      <span className="text-gray-300 font-medium">• {activeModalExp.location.area}</span>
                    </div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h2 className="text-2xl sm:text-3xl font-bold leading-tight">{activeModalExp.name}</h2>
                      <span className="font-urdu text-xl text-amber-200 shrink-0 font-normal">
                        {activeModalExp.urduName}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content Sections */}
                <div className="p-6 sm:p-8 space-y-6">
                  {/* Cultural Story */}
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#1A73E8]">
                      About this Destination
                    </h4>
                    <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                      {activeModalExp.culturalStory}
                    </p>
                  </div>

                  {/* Local Tip */}
                  {activeModalExp.insiderTip && (
                    <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 flex items-start gap-3">
                      <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <h5 className="text-xs font-bold uppercase tracking-wider text-amber-900">
                          Local Tip
                        </h5>
                        <p className="text-xs sm:text-sm text-amber-800 leading-relaxed">
                          {activeModalExp.insiderTip}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Essential Details (Clean Icon + Text list layout instead of boxed cards) */}
                  <div className="space-y-2.5 pt-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900">
                      Essential Details
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50/80 border border-gray-200/70">
                        <div className="w-8 h-8 rounded-lg bg-amber-100/70 text-[#B45309] flex items-center justify-center shrink-0">
                          <Coins className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-[11px] text-gray-500 font-medium">Estimated Cost</span>
                          <p className="text-sm font-bold text-gray-900">
                            PKR {activeModalExp.pricing.averageCostPerPerson} <span className="text-xs font-normal text-gray-500">/ person</span>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50/80 border border-gray-200/70">
                        <div className="w-8 h-8 rounded-lg bg-blue-100/70 text-[#1A73E8] flex items-center justify-center shrink-0">
                          <Clock className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-[11px] text-gray-500 font-medium">Operating Hours</span>
                          <p className="text-sm font-bold text-gray-900">
                            {activeModalExp.timing.openHour} – {activeModalExp.timing.closeHour}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50/80 border border-gray-200/70">
                        <div className="w-8 h-8 rounded-lg bg-emerald-100/70 text-[#0F9D58] flex items-center justify-center shrink-0">
                          <Bus className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-[11px] text-gray-500 font-medium">Getting There</span>
                          <p className="text-sm font-bold text-gray-900 truncate">
                            {activeModalExp.location.nearestBrtStation || 'Zu BRT Corridor'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50/80 border border-gray-200/70">
                        <div className="w-8 h-8 rounded-lg bg-purple-100/70 text-purple-700 flex items-center justify-center shrink-0">
                          <Accessibility className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-[11px] text-gray-500 font-medium">Accessibility</span>
                          <p className="text-sm font-bold text-gray-900">
                            {activeModalExp.accessibility.wheelchairAccessible ? 'Step-Free Access' : 'Historic Steps'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Offers Section if Available */}
                  {activeModalExp.offers && activeModalExp.offers.length > 0 && (
                    <div className="space-y-2 pt-1">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#EA4335]">
                        Offers
                      </h4>
                      <div className="space-y-2">
                        {activeModalExp.offers.map((off) => (
                          <div
                            key={off.offerId}
                            className="p-3.5 rounded-xl bg-red-50/80 border border-red-200 text-red-900 flex items-center justify-between gap-3 text-xs"
                          >
                            <div className="flex items-center gap-2.5">
                              <Tag className="w-4 h-4 text-red-600 shrink-0" />
                              <div>
                                <span className="font-bold">{off.title}</span>
                                <p className="text-[11px] text-red-800">{off.description}</p>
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

                  {/* Verified Location & Map (No raw internal Place IDs) */}
                  {activeModalExp.googlePlaceMetadata && (
                    <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-200/80 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1A73E8]">
                          <MapPin className="w-4 h-4 text-[#1A73E8]" />
                          <span>Location & Maps</span>
                        </div>
                        {activeModalExp.googlePlaceMetadata.rating && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-200">
                            <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                            <span>{activeModalExp.googlePlaceMetadata.rating}</span>
                            {activeModalExp.googlePlaceMetadata.userRatingCount && (
                              <span className="text-amber-700 font-normal">
                                ({activeModalExp.googlePlaceMetadata.userRatingCount.toLocaleString()})
                              </span>
                            )}
                          </span>
                        )}
                      </div>

                      <div className="space-y-0.5 text-xs">
                        <p className="text-gray-900 font-bold text-sm">
                          {activeModalExp.googlePlaceMetadata.verifiedName}
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                          {activeModalExp.googlePlaceMetadata.formattedAddress}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-blue-100 flex items-center justify-between">
                        <span className="text-[11px] text-gray-500">Peshawar, Khyber Pakhtunkhwa</span>
                        <a
                          href={activeModalExp.googlePlaceMetadata.googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-blue-200 text-[#1A73E8] hover:bg-blue-50 font-semibold text-xs shadow-2xs transition-colors"
                        >
                          <span>Open in Google Maps</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Sticky Action Footer */}
              <div className="p-4 sm:p-5 border-t border-gray-200 bg-white/95 backdrop-blur-md flex items-center justify-between gap-3">
                <button
                  onClick={() => setActiveModalExp(null)}
                  className="px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Close
                </button>

                <button
                  onClick={() => {
                    handleAddToMyDay(activeModalExp);
                    setActiveModalExp(null);
                  }}
                  className="px-6 py-2.5 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white text-xs sm:text-sm font-semibold shadow-sm hover:shadow-md transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-amber-200" />
                  <span>Add to My Day</span>
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
