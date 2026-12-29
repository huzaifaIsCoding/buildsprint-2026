import React, { useState, useEffect } from 'react';
import {
  Search,
  MapPin,
  Tag,
  X,
  Accessibility,
  ArrowRight,
  RotateCcw,
  Info,
  Star,
  SlidersHorizontal,
  ChevronDown,
  Plus,
  Check
} from 'lucide-react';
import { Experience, ExperienceCategory, AreaCluster } from '../types';
import { getExperienceImageMeta, DEFAULT_FALLBACK_IMAGE } from '../utils/experienceImages';
import { DestinationModal } from '../components/common/DestinationModal';
import {
  getCleanDestinationName,
  getFriendlyStory
} from '../utils/friendlyCopy';

interface ExploreProps {
  onSelectExperienceForPlan?: (experience: Experience) => void;
  onNavigateToPlan: () => void;
  initialQuery?: string;
  initialCategory?: ExperienceCategory;
  selectedExperiences?: Experience[];
  onToggleSelectExperience?: (experience: Experience) => void;
  onClearSelectedExperiences?: () => void;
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
  initialCategory,
  selectedExperiences = [],
  onToggleSelectExperience,
  onClearSelectedExperiences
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

  const handleToggleExperience = (exp: Experience) => {
    setAddedCardId(exp.id);
    setTimeout(() => {
      setAddedCardId(null);
    }, 1400);

    if (onToggleSelectExperience) {
      onToggleSelectExperience(exp);
    } else if (onSelectExperienceForPlan) {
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
    <div className="space-y-8 sm:space-y-10 font-sans">
      {/* Standardized Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-gray-200/80">
        <div className="space-y-1.5 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-gray-950 font-sans">
            Explore Peshawar
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-sans">
            Discover historic havelis, centuries-old tea houses, Gandharan antiquity, and lively food streets across Peshawar.
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {selectedExperiences.length > 0 && (
            <div className="flex items-center gap-1.5">
              <button
                onClick={onNavigateToPlan}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white text-xs sm:text-sm font-semibold shadow-xs transition-all cursor-pointer"
              >
                <span>Plan with {selectedExperiences.length} selected</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              {onClearSelectedExperiences && (
                <button
                  onClick={onClearSelectedExperiences}
                  className="px-2.5 py-2 rounded-xl text-xs text-stone-500 hover:text-stone-800 hover:bg-gray-100 transition-colors cursor-pointer"
                  title="Clear selected destinations"
                >
                  Clear
                </button>
              )}
            </div>
          )}
          <div className="text-xs text-gray-600 font-medium bg-gray-100/80 px-3.5 py-2 rounded-xl border border-gray-200/80 w-fit shrink-0 self-start sm:self-auto">
            <span className="font-bold text-gray-950">{experiences.length}</span> spots matching • {totalCount} total
          </div>
        </div>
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
              const isSelected = selectedExperiences.some((e) => e.id === exp.id);
              const isAdded = addedCardId === exp.id;
              const rating = exp.googlePlaceMetadata?.rating;
              const hasOffer = Boolean(exp.offers && exp.offers.length > 0);

              return (
                <div
                  key={exp.id}
                  className={`group flex flex-col justify-between rounded-2xl bg-white border ${
                    isSelected ? 'border-[#1A73E8] ring-2 ring-[#1A73E8]/30 shadow-md' : 'border-stone-200/90 hover:border-[#1A73E8]/60 shadow-xs hover:shadow-lg'
                  } transition-all duration-300 overflow-hidden`}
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

                    {/* Category Pill & Special Offer (Top Left) */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide border shadow-2xs capitalize backdrop-blur-xs ${getCategoryBadgeClass(exp.category)}`}>
                        {exp.category}
                      </span>
                      {hasOffer && (
                        <span
                          className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#EA4335] text-white shadow-2xs border border-white/50"
                          title="Special offer available"
                          aria-label="Special offer available"
                        >
                          <Tag className="w-3 h-3" />
                        </span>
                      )}
                    </div>

                    {/* Selected Checkbox or Area Badge (Top Right) */}
                    <div className="absolute top-3 right-3 flex items-center gap-1.5">
                      {isSelected && (
                        <span className="px-2.5 py-1 rounded-full bg-[#1A73E8] text-white text-[11px] font-bold shadow-2xs flex items-center gap-1">
                          <Check className="w-3 h-3" />
                          <span>Selected</span>
                        </span>
                      )}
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

                  {/* Card Body - Focused & Simplified */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5 cursor-pointer" onClick={() => setActiveModalExp(exp)}>
                      <h3 className="font-bold text-base sm:text-lg text-stone-950 group-hover:text-[#1A73E8] transition-colors leading-snug">
                        {cleanName}
                      </h3>
                      <p className="text-stone-600 text-xs sm:text-[13px] line-clamp-2 leading-relaxed">
                        {cleanStory}
                      </p>
                    </div>

                    {/* Action Buttons: View Details & Select/Deselect */}
                    <div className="pt-2 border-t border-stone-100 flex items-center gap-2">
                      <button
                        onClick={() => setActiveModalExp(exp)}
                        className="flex-1 py-2.5 rounded-xl bg-stone-50 hover:bg-[#1A73E8] text-stone-800 hover:text-white border border-stone-200/90 hover:border-[#1A73E8] font-semibold text-xs transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => handleToggleExperience(exp)}
                        title={isSelected ? 'Remove from plan destinations' : 'Add to plan destinations'}
                        className={`px-3 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs border ${
                          isSelected
                            ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                            : isAdded
                            ? 'bg-emerald-50 text-[#0F9D58] border-emerald-300'
                            : 'bg-blue-50 hover:bg-[#1A73E8] text-[#1A73E8] hover:text-white border-blue-200 hover:border-[#1A73E8]'
                        }`}
                        aria-label={`Select ${cleanName} for plan`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Selected</span>
                          </>
                        ) : isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#0F9D58]" />
                            <span>Added!</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Select</span>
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
      <DestinationModal
        experience={activeModalExp}
        isOpen={!!activeModalExp}
        onClose={() => setActiveModalExp(null)}
        onAddToMyDay={handleToggleExperience}
        isAlreadyAdded={activeModalExp ? selectedExperiences.some((e) => e.id === activeModalExp.id) : false}
      />
    </div>
  );
};
