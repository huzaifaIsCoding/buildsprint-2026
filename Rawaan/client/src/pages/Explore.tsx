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
  Plus,
  Check
} from 'lucide-react';
import { Experience, ExperienceCategory, AreaCluster } from '../types';
import { DevFestRainbowTrack } from '../components/common/CulturalGraphics';
import { getExperienceImageMeta, DEFAULT_FALLBACK_IMAGE } from '../utils/experienceImages';
import { WeatherBadge } from '../components/common/WeatherBadge';
import {
  getCleanDestinationName,
  getFriendlyStory,
  getFriendlyTip
} from '../utils/friendlyCopy';

interface ExploreProps {
  onSelectExperienceForPlan?: (experience: Experience) => void;
  onNavigateToPlan: () => void;
  initialQuery?: string;
  initialCategory?: ExperienceCategory;
}

const CATEGORIES: { id: ExperienceCategory | 'all'; label: string; accentClass: string }[] = [
  { id: 'all', label: 'All Spots', accentClass: 'border-blue-200 text-[#1A73E8]' },
  { id: 'heritage', label: 'Heritage', accentClass: 'border-amber-200 text-amber-800' },
  { id: 'food', label: 'Food', accentClass: 'border-red-200 text-red-800' },
  { id: 'craft', label: 'Craft', accentClass: 'border-indigo-200 text-indigo-800' },
  { id: 'nature', label: 'Nature', accentClass: 'border-emerald-200 text-emerald-800' },
  { id: 'social', label: 'Chai & Social', accentClass: 'border-orange-200 text-orange-800' },
  { id: 'recreation', label: 'Recreation', accentClass: 'border-cyan-200 text-cyan-800' }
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
  const [totalCount, setTotalCount] = useState<number>(32);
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

  // Temporary visual feedback when adding a card to plan
  const [addedCardId, setAddedCardId] = useState<string | null>(null);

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
        if (data.totalInDataset) {
          setTotalCount(data.totalInDataset);
        }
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
    setAddedCardId(exp.id);
    setTimeout(() => {
      setAddedCardId(null);
    }, 1400);

    if (onSelectExperienceForPlan) {
      onSelectExperienceForPlan(exp);
    } else {
      onNavigateToPlan();
    }
  };

  // Category pill styling helper
  const getCategoryBadgeClass = (cat: string) => {
    switch (cat.toLowerCase()) {
      case 'heritage':
        return 'bg-amber-500/90 text-white border-amber-300/40';
      case 'food':
        return 'bg-[#EA4335]/90 text-white border-red-300/40';
      case 'craft':
        return 'bg-indigo-600/90 text-white border-indigo-300/40';
      case 'nature':
        return 'bg-[#0F9D58]/90 text-white border-emerald-300/40';
      case 'social':
        return 'bg-orange-500/90 text-white border-orange-300/40';
      case 'recreation':
        return 'bg-cyan-600/90 text-white border-cyan-300/40';
      default:
        return 'bg-black/60 text-white border-white/20';
    }
  };

  // Sliced experiences for initial 9-12 limit with Load More
  const visibleExperiences = experiences.slice(0, visibleCount);
  const hasMore = experiences.length > visibleCount;

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Header Section */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight">
              Explore Peshawar
            </h1>
          </div>
          <div className="text-xs text-stone-500 font-medium bg-stone-100/80 px-3 py-1.5 rounded-full border border-stone-200/80 w-fit">
            <span className="font-bold text-stone-900">{experiences.length}</span> spots matching • {totalCount} total
          </div>
        </div>
        <p className="text-stone-600 text-sm sm:text-base max-w-2xl leading-relaxed">
          Discover historic havelis, centuries-old tea houses, Gandharan antiquity, and lively food streets across Peshawar.
        </p>

        {/* Real-time Weather Telemetry */}
        <WeatherBadge mode="banner" />
      </div>

      {/* Search & Category Filter Bar */}
      <div className="space-y-3">
        {/* Search Bar + Filter Trigger */}
        <div className="flex items-center gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search places, stories, or food (e.g. Sethi, Karahi, Qissa Khwani)..."
              className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white border border-stone-200/90 text-stone-900 placeholder:text-stone-400 text-sm shadow-2xs focus:ring-2 focus:ring-[#1A73E8] focus:border-[#1A73E8] outline-none transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-stone-400 hover:text-stone-700 cursor-pointer"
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
                  : 'bg-white text-stone-700 border-stone-200/90 hover:bg-stone-50'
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
                <div className="absolute right-0 top-full mt-2 z-50 w-72 sm:w-80 p-4 bg-white rounded-2xl border border-stone-200 shadow-xl space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900">
                      Filter Destinations
                    </h4>
                    <button
                      onClick={() => setShowFilterMenu(false)}
                      className="text-stone-400 hover:text-stone-700 p-1 cursor-pointer"
                      aria-label="Close filters"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Sector / Area Cluster */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-stone-700 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#1A73E8]" />
                      <span>Neighborhood Sector</span>
                    </label>
                    <select
                      value={selectedCluster}
                      onChange={(e) => setSelectedCluster(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-800 outline-none focus:ring-1 focus:ring-[#1A73E8] cursor-pointer"
                    >
                      <option value="all">All Sectors ({CLUSTERS.length})</option>
                      {CLUSTERS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Setting (Indoor / Outdoor) */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-stone-700">Setting</label>
                    <div className="grid grid-cols-2 gap-1.5 text-xs">
                      {(['all', 'indoor', 'outdoor', 'mixed'] as const).map((mode) => (
                        <button
                          key={mode}
                          onClick={() => setIndoorOutdoor(mode)}
                          className={`py-1.5 px-2 rounded-lg text-xs font-medium border capitalize transition-all cursor-pointer ${
                            indoorOutdoor === mode
                              ? 'bg-blue-50 text-[#1A73E8] border-[#1A73E8] font-semibold'
                              : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100'
                          }`}
                        >
                          {mode === 'all' ? 'All Settings' : mode}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Accessibility & Offers Toggles */}
                  <div className="space-y-2 pt-1 border-t border-stone-100">
                    <label className="flex items-center justify-between p-2 rounded-xl bg-stone-50 hover:bg-stone-100/80 transition-colors cursor-pointer">
                      <span className="text-xs font-medium text-stone-800 flex items-center gap-2">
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

                    <label className="flex items-center justify-between p-2 rounded-xl bg-stone-50 hover:bg-stone-100/80 transition-colors cursor-pointer">
                      <span className="text-xs font-medium text-stone-800 flex items-center gap-2">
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
                  <div className="flex items-center justify-between pt-2 border-t border-stone-100 text-xs">
                    <button
                      onClick={handleResetFilters}
                      className="text-stone-500 hover:text-stone-900 font-medium cursor-pointer"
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

        {/* Compact Category Pills */}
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
                    : 'bg-white text-stone-700 border-stone-200/90 hover:bg-stone-50'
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
            <span className="text-stone-400 font-medium">Active:</span>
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
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-stone-100 text-stone-700 border border-stone-200 font-medium capitalize">
                {indoorOutdoor}
                <button
                  onClick={() => setIndoorOutdoor('all')}
                  className="hover:text-stone-900 cursor-pointer"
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
            <div key={n} className="rounded-2xl bg-white border border-stone-200 animate-pulse overflow-hidden shadow-xs">
              <div className="h-52 bg-stone-100" />
              <div className="p-5 space-y-3">
                <div className="h-5 bg-stone-200 rounded-md w-3/4" />
                <div className="h-4 bg-stone-100 rounded-md w-1/2" />
                <div className="h-10 bg-stone-100 rounded-md w-full" />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="p-8 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm space-y-2">
          <p className="font-bold">{error}</p>
        </div>
      ) : experiences.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-white border border-dashed border-stone-200 space-y-4">
          <div className="w-12 h-12 mx-auto rounded-full bg-stone-100 text-stone-500 flex items-center justify-center">
            <Search className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-stone-900">No Destinations Found</h3>
            <p className="text-stone-500 text-xs sm:text-sm max-w-sm mx-auto">
              No spots matched your current search filters. Try clearing some criteria to discover more venues.
            </p>
          </div>
          <button
            onClick={handleResetFilters}
            className="px-4 py-2 rounded-xl bg-[#1A73E8] text-white text-xs font-semibold hover:bg-[#1557B0] transition-colors cursor-pointer"
          >
            Show All {totalCount} Spots
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {visibleExperiences.map((exp) => {
              const imgMeta = getExperienceImageMeta(exp);
              const cleanName = getCleanDestinationName(exp);
              const cleanStory = getFriendlyStory(exp);
              const isAdded = addedCardId === exp.id;
              const rating = exp.googlePlaceMetadata?.rating;

              return (
                <div
                  key={exp.id}
                  className="group flex flex-col justify-between rounded-2xl bg-white border border-stone-200/90 hover:border-[#1A73E8]/60 shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden"
                >
                  {/* Visual Photography Hero */}
                  <div
                    onClick={() => setActiveModalExp(exp)}
                    className="relative h-52 overflow-hidden bg-stone-900 cursor-pointer"
                  >
                    <img
                      src={imgMeta.url}
                      alt={cleanName}
                      onError={(e) => {
                        e.currentTarget.src = DEFAULT_FALLBACK_IMAGE;
                      }}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Category Pill (Top Left) */}
                    <div className="absolute top-3 left-3">
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide border shadow-2xs capitalize backdrop-blur-xs ${getCategoryBadgeClass(exp.category)}`}>
                        {exp.category}
                      </span>
                    </div>

                    {/* Area Badge (Top Right) */}
                    <div className="absolute top-3 right-3">
                      <span className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-stone-900 text-[11px] font-medium shadow-2xs border border-white/40">
                        {exp.location.area.split(' (')[0]}
                      </span>
                    </div>

                    {/* Verified Rating (Bottom Left if Available) */}
                    {rating && (
                      <div className="absolute bottom-2.5 left-3">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-bold border border-white/20">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          <span>{rating}</span>
                          {exp.googlePlaceMetadata?.userRatingCount && (
                            <span className="text-white/70 font-normal text-[10px]">
                              ({exp.googlePlaceMetadata.userRatingCount})
                            </span>
                          )}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Body - Focused & Simplified (No prices, hours, BRT, stay, or Urdu) */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5 cursor-pointer" onClick={() => setActiveModalExp(exp)}>
                      <h3 className="font-bold text-base sm:text-lg text-stone-950 group-hover:text-[#1A73E8] transition-colors leading-snug">
                        {cleanName}
                      </h3>
                      <p className="text-stone-600 text-xs sm:text-[13px] line-clamp-2 leading-relaxed">
                        {cleanStory}
                      </p>
                    </div>

                    {/* Action Buttons: View Details & Add to My Day */}
                    <div className="pt-2 border-t border-stone-100 flex items-center gap-2">
                      <button
                        onClick={() => setActiveModalExp(exp)}
                        className="flex-1 py-2.5 rounded-xl bg-stone-50 hover:bg-[#1A73E8] text-stone-800 hover:text-white border border-stone-200/90 hover:border-[#1A73E8] font-semibold text-xs transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => handleAddToMyDay(exp)}
                        title="Add to my day plan"
                        className={`px-3 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs border ${
                          isAdded
                            ? 'bg-emerald-50 text-[#0F9D58] border-emerald-300'
                            : 'bg-blue-50 hover:bg-[#1A73E8] text-[#1A73E8] hover:text-white border-blue-200 hover:border-[#1A73E8]'
                        }`}
                        aria-label={`Add ${cleanName} to plan`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#0F9D58]" />
                            <span>Added!</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Add</span>
                          </>
                        )}
                      </button>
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
                className="px-6 py-3 rounded-2xl bg-white border border-stone-200 hover:border-[#1A73E8] text-stone-800 hover:text-[#1A73E8] text-xs sm:text-sm font-semibold shadow-xs hover:shadow-md transition-all cursor-pointer inline-flex items-center gap-2"
              >
                <span>Load More Destinations</span>
                <span className="text-xs text-stone-400 font-normal">
                  (Showing {visibleExperiences.length} of {experiences.length})
                </span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Verified Visitor Information Notice */}
      <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 flex items-start gap-3 text-xs text-stone-600">
        <Info className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-stone-800 font-semibold">Visitor Note:</strong> Operational hours and entry fees reflect verified local guidelines and official timings. Hours may adjust slightly on Fridays and during regional cultural festivals.
        </p>
      </div>

      {/* Destination Details Modal */}
      {activeModalExp && (() => {
        const modalImg = getExperienceImageMeta(activeModalExp);
        const modalName = activeModalExp.name;
        const modalStory = getFriendlyStory(activeModalExp);
        const modalTip = getFriendlyTip(activeModalExp);

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
            {/* Backdrop click to dismiss */}
            <div className="fixed inset-0" onClick={() => setActiveModalExp(null)} />

            <div className="relative w-full max-w-2xl max-h-[92vh] flex flex-col bg-white rounded-3xl border border-stone-200 shadow-2xl overflow-hidden z-10">
              {/* DevFest Track */}
              <DevFestRainbowTrack height="h-[3px]" />

              {/* Scrollable Content Body */}
              <div className="overflow-y-auto flex-1">
                {/* Photography Header with softer overlay */}
                <div className="relative h-64 sm:h-72 overflow-hidden bg-stone-900">
                  <img
                    src={modalImg.url}
                    alt={modalName}
                    onError={(e) => {
                      e.currentTarget.src = DEFAULT_FALLBACK_IMAGE;
                    }}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                  {/* Close button with comfortable tap target */}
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
                  </div>

                  {/* Modal Title Overlay - Urdu Name beneath English title */}
                  <div className="absolute bottom-5 inset-x-6 text-white space-y-1">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider bg-[#1A73E8] text-white">
                        {activeModalExp.category}
                      </span>
                      <span className="text-stone-300 font-medium">• {activeModalExp.location.area}</span>
                    </div>

                    <div className="flex flex-col items-start text-left">
                      <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-white">{modalName}</h2>
                      <span className="font-urdu text-base sm:text-lg text-amber-200/95 font-normal pt-0.5 text-left inline-block">
                        {activeModalExp.urduName}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content Sections - Clean, open, border-reduced layout */}
                <div className="p-6 sm:p-8 space-y-6">
                  {/* About Destination */}
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-bold text-[#1A73E8] uppercase tracking-wider">
                      About this place
                    </h4>
                    <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                      {modalStory}
                    </p>
                  </div>

                  {/* Local Tip */}
                  {modalTip && (
                    <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 flex items-start gap-3">
                      <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <h5 className="text-xs font-bold text-amber-900 uppercase tracking-wider">
                          Local Tip
                        </h5>
                        <p className="text-xs sm:text-sm text-amber-800 leading-relaxed">
                          {modalTip}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Essential Details (Clear, context-specific pricing & timings) */}
                  <div className="space-y-2.5 pt-1">
                    <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider">
                      Visiting details
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      {/* Visit Cost & Tickets (Context specific: Confirmed vs Estimate) */}
                      <div className="flex items-start gap-3 p-3.5 rounded-xl bg-stone-50 border border-stone-200/70">
                        <div className="w-8 h-8 rounded-lg bg-amber-100/70 text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
                          <Coins className="w-4 h-4" />
                        </div>
                        <div className="space-y-0.5">
                          <span className="text-[11px] text-stone-500 font-medium">
                            {activeModalExp.pricing.entryFeePerPerson > 0 ? 'Entry Ticket' : 'Estimated Budget'}
                          </span>
                          <p className="text-sm font-bold text-stone-900">
                            {activeModalExp.pricing.entryFeePerPerson > 0
                              ? `PKR ${activeModalExp.pricing.entryFeePerPerson}`
                              : `~PKR ${activeModalExp.pricing.averageCostPerPerson}`}
                            <span className="text-xs font-normal text-stone-500"> / person</span>
                          </p>
                          <p className="text-[11px] text-stone-500">
                            {activeModalExp.pricing.pricingNote || (activeModalExp.pricing.entryFeePerPerson === 0 ? 'Free public entry' : 'Admission fee')}
                          </p>
                        </div>
                      </div>

                      {/* Hours */}
                      <div className="flex items-start gap-3 p-3.5 rounded-xl bg-stone-50 border border-stone-200/70">
                        <div className="w-8 h-8 rounded-lg bg-blue-100/70 text-[#1A73E8] flex items-center justify-center shrink-0 mt-0.5">
                          <Clock className="w-4 h-4" />
                        </div>
                        <div className="space-y-0.5">
                          <span className="text-[11px] text-stone-500 font-medium">Operating Hours</span>
                          <p className="text-sm font-bold text-stone-900">
                            {activeModalExp.timing.openHour} – {activeModalExp.timing.closeHour}
                          </p>
                          <p className="text-[11px] text-stone-500">
                            {activeModalExp.timing.typicalDurationMinutes} min suggested visit
                          </p>
                        </div>
                      </div>

                      {/* Getting There */}
                      <div className="flex items-start gap-3 p-3.5 rounded-xl bg-stone-50 border border-stone-200/70">
                        <div className="w-8 h-8 rounded-lg bg-emerald-100/70 text-[#0F9D58] flex items-center justify-center shrink-0 mt-0.5">
                          <Bus className="w-4 h-4" />
                        </div>
                        <div className="space-y-0.5">
                          <span className="text-[11px] text-stone-500 font-medium">Getting There</span>
                          <p className="text-sm font-bold text-stone-900 truncate">
                            {activeModalExp.location.nearestBrtStation || 'Zu BRT Corridor'}
                          </p>
                          <p className="text-[11px] text-stone-500">
                            {activeModalExp.location.area.split(' (')[0]}
                          </p>
                        </div>
                      </div>

                      {/* Accessibility */}
                      <div className="flex items-start gap-3 p-3.5 rounded-xl bg-stone-50 border border-stone-200/70">
                        <div className="w-8 h-8 rounded-lg bg-purple-100/70 text-purple-700 flex items-center justify-center shrink-0 mt-0.5">
                          <Accessibility className="w-4 h-4" />
                        </div>
                        <div className="space-y-0.5">
                          <span className="text-[11px] text-stone-500 font-medium">Accessibility</span>
                          <p className="text-sm font-bold text-stone-900">
                            {activeModalExp.accessibility.wheelchairAccessible ? 'Step-Free Accessible' : 'Historic Steps & Stairs'}
                          </p>
                          <p className="text-[11px] text-stone-500 capitalize">
                            {activeModalExp.accessibility.physicalExertionLevel} exertion
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Offers Section - Clearly Labeled Demo Offers */}
                  {activeModalExp.offers && activeModalExp.offers.length > 0 && (
                    <div className="space-y-2 pt-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-[#EA4335] uppercase tracking-wider">
                          Offers
                        </h4>
                        <span className="text-[10px] font-semibold text-stone-400 bg-stone-100 px-2 py-0.5 rounded-md">
                          Demo Simulation
                        </span>
                      </div>
                      <div className="space-y-2">
                        {activeModalExp.offers.map((off) => (
                          <div
                            key={off.offerId}
                            className="p-3.5 rounded-xl bg-red-50/70 border border-red-200/80 text-red-900 flex items-center justify-between gap-3 text-xs"
                          >
                            <div className="flex items-center gap-2.5">
                              <Tag className="w-4 h-4 text-red-600 shrink-0" />
                              <div>
                                <span className="font-bold">{off.title}</span>
                                <p className="text-[11px] text-red-800">{off.description}</p>
                              </div>
                            </div>
                            <span className="px-2.5 py-1 rounded-lg bg-[#EA4335] text-white font-bold text-[11px] shrink-0 shadow-2xs">
                              {off.discountType === 'percentage' ? `${off.discountValue}% OFF` : `PKR ${off.discountValue} OFF`}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Simplified Location & Google Maps Section */}
                  {activeModalExp.googlePlaceMetadata && (
                    <div className="p-4 rounded-2xl bg-blue-50/40 border border-blue-200/70 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#1A73E8] uppercase tracking-wider">
                          <MapPin className="w-4 h-4 text-[#1A73E8]" />
                          <span>Location & Directions</span>
                        </div>
                        {activeModalExp.googlePlaceMetadata.rating && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-200">
                            <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                            <span>{activeModalExp.googlePlaceMetadata.rating}</span>
                            {activeModalExp.googlePlaceMetadata.userRatingCount && (
                              <span className="text-amber-700 font-normal">
                                ({activeModalExp.googlePlaceMetadata.userRatingCount.toLocaleString()} reviews)
                              </span>
                            )}
                          </span>
                        )}
                      </div>

                      <p className="text-stone-700 text-xs sm:text-sm leading-relaxed">
                        {activeModalExp.googlePlaceMetadata.formattedAddress}
                      </p>

                      <div className="pt-2 border-t border-blue-100 flex items-center justify-between">
                        <span className="text-[11px] text-stone-500">Peshawar, Khyber Pakhtunkhwa</span>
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
              <div className="p-4 sm:p-5 border-t border-stone-200 bg-white/95 backdrop-blur-md flex items-center justify-between gap-3">
                <button
                  onClick={() => setActiveModalExp(null)}
                  className="px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold transition-colors cursor-pointer"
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
