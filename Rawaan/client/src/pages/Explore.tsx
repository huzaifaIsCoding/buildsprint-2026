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
  ShieldCheck
} from 'lucide-react';
import { Experience, ExperienceCategory, AreaCluster } from '../types';
import { DevFestRainbowTrack } from '../components/common/CulturalGraphics';
import { getExperienceImageMeta } from '../utils/experienceImages';
import { WeatherBadge } from '../components/common/WeatherBadge';

interface ExploreProps {
  onSelectExperienceForPlan?: (experience: Experience) => void;
  onNavigateToPlan: () => void;
  initialQuery?: string;
  initialCategory?: ExperienceCategory;
}

const CATEGORIES: { id: ExperienceCategory | 'all'; label: string; urdu: string; color: string }[] = [
  { id: 'all', label: 'All Curated Spots', urdu: 'تمام مقامات', color: '#1A73E8' },
  { id: 'heritage', label: 'Cultural Heritage', urdu: 'تاریخ و ثقافت', color: '#D97706' },
  { id: 'food', label: 'Food & Dastarkhwan', urdu: 'کھانے اور دسترخوان', color: '#EA4335' },
  { id: 'craft', label: 'Craft & Bazaars', urdu: 'دستکاری اور بازار', color: '#B45309' },
  { id: 'nature', label: 'Nature & Parks', urdu: 'فطرت اور باغات', color: '#0F9D58' },
  { id: 'social', label: 'Chai & Social', urdu: 'چائے خانے اور بیٹھک', color: '#1A73E8' },
  { id: 'recreation', label: 'Recreation & Play', urdu: 'تفریح اور کھیل', color: '#00ACC1' }
];

const CLUSTERS: AreaCluster[] = [
  'Old City (Andar Shehr)',
  'Saddar Cantonment',
  'University Road',
  'Hayatabad',
  'Khyber Pass Corridor',
  'Ring Road & Charsadda Road'
];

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

  // Synchronize incoming props with local state and clear stale filters when navigating
  useEffect(() => {
    if (initialQuery !== undefined) {
      setSearchQuery(initialQuery);
    }
    setSelectedCategory(initialCategory || 'all');
  }, [initialQuery, initialCategory]);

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

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedCluster !== 'all' ||
    accessibleOnly ||
    offersOnly ||
    indoorOutdoor !== 'all' ||
    Boolean(searchQuery.trim());

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Header Section */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-gray-200 text-[#1A73E8] text-xs font-semibold tracking-wider mb-2 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#1A73E8]" />
              <span>Authentic Peshawar Directory</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight">
              Curated Spots in Peshawar
            </h1>
          </div>
          <div className="text-xs text-gray-500 font-medium">
            <span className="font-bold text-gray-900">{experiences.length}</span> spots matching • 32 total in database
          </div>
        </div>
        <p className="text-gray-600 text-sm sm:text-base max-w-2xl leading-relaxed">
          Explore historic merchant havelis, century-old tea houses, Gandharan antiquity, and bustling food streets. Each entry features authentic photographs, transit guidance via Zu BRT, and realistic pricing in PKR.
        </p>

        {/* Real-time Weather Telemetry */}
        <WeatherBadge mode="banner" />
      </div>

      {/* Search & Category Filter Bar */}
      <div className="space-y-4">
        {/* Search Input Bar */}
        <div className="relative">
          <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by landmark name, Urdu title, historical story, or dish (e.g. 'Sethi', 'Karahi', 'Bazaar')..."
            className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-white border border-gray-200 text-gray-900 placeholder:text-gray-400 text-sm shadow-xs focus:ring-2 focus:ring-[#1A73E8] focus:border-[#1A73E8] outline-none transition-all"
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
        <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs">
          {/* Cluster filter */}
          <div className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-xl px-3.5 py-2 shadow-2xs">
            <MapPin className="w-3.5 h-3.5 text-[#1A73E8]" />
            <select
              value={selectedCluster}
              onChange={(e) => setSelectedCluster(e.target.value)}
              className="bg-transparent text-gray-800 outline-none text-xs font-medium cursor-pointer"
            >
              <option value="all">All Sectors (6)</option>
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
                ? 'bg-[#0F9D58] text-white border-[#0F9D58] shadow-xs font-semibold'
                : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
            }`}
          >
            <Accessibility className="w-3.5 h-3.5" />
            <span>Step-Free Accessible</span>
          </button>

          {/* Promotional Offers Only */}
          <button
            onClick={() => setOffersOnly(!offersOnly)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl border transition-all cursor-pointer ${
              offersOnly
                ? 'bg-[#EA4335] text-white border-[#EA4335] shadow-xs font-semibold'
                : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
            }`}
          >
            <Tag className="w-3.5 h-3.5" />
            <span>Special Vouchers (17)</span>
          </button>

          {/* Reset button if filters active */}
          {hasActiveFilters && (
            <button
              onClick={handleResetFilters}
              className="text-[#1A73E8] hover:underline font-medium text-xs px-2 flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Grid of Experience Cards */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-8">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="rounded-2xl bg-white border border-gray-200 animate-pulse space-y-4 overflow-hidden shadow-xs">
              <div className="h-48 bg-gray-100" />
              <div className="p-5 space-y-3">
                <div className="h-5 bg-gray-200 rounded-md w-3/4" />
                <div className="h-4 bg-gray-100 rounded-md w-1/2" />
                <div className="h-12 bg-gray-100 rounded-md w-full" />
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
            <h3 className="text-lg font-bold text-gray-900">No Experiences Found</h3>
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {experiences.map((exp) => {
            const imgMeta = getExperienceImageMeta(exp);
            return (
              <div
                key={exp.id}
                className="group flex flex-col justify-between rounded-2xl bg-white border border-gray-200/90 hover:border-[#1A73E8]/60 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Visual Image Header */}
                <div
                  onClick={() => setActiveModalExp(exp)}
                  className="relative h-48 overflow-hidden bg-stone-900 cursor-pointer"
                >
                  <img
                    src={imgMeta.url}
                    alt={exp.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 flex-wrap max-w-[70%]">
                    <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-semibold tracking-wide border border-white/20 uppercase">
                      {exp.category}
                    </span>
                    {exp.accessibility.wheelchairAccessible && (
                      <span className="px-2 py-1 rounded-full bg-emerald-900/80 backdrop-blur-md text-emerald-200 text-[10px] font-medium border border-emerald-400/30">
                        Step-Free
                      </span>
                    )}
                    {imgMeta.isRepresentative && (
                      <span className="px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-amber-300 text-[10px] font-medium border border-amber-400/30">
                        Representative
                      </span>
                    )}
                  </div>

                  {/* Top Right Cluster Name */}
                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-gray-900 text-[11px] font-medium shadow-2xs">
                      {exp.location.area.split(' (')[0]}
                    </span>
                  </div>

                  {/* Bottom Title on Image */}
                  <div className="absolute bottom-3 inset-x-3 text-white flex items-baseline justify-between gap-2">
                    <h3 className="font-bold text-lg text-white group-hover:text-amber-200 transition-colors leading-tight line-clamp-1">
                      {exp.name}
                    </h3>
                    <span className="font-urdu text-sm text-amber-200/90 shrink-0">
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
                    <div className="p-2.5 rounded-xl bg-amber-50/80 border border-amber-200/80 text-amber-900 text-[11px] flex items-center gap-2">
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
                      className="w-full mt-1 py-2.5 rounded-xl bg-gray-50 hover:bg-[#1A73E8] text-gray-800 hover:text-white border border-gray-200 hover:border-[#1A73E8] font-semibold text-xs transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                    >
                      <span>View Details & Location Photo</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Disclaimers & Notes */}
      <div className="p-4 rounded-2xl bg-gray-50/80 border border-gray-200/80 flex items-start gap-3 text-xs text-gray-500">
        <Info className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-gray-700 font-semibold">Heritage Verification Notice:</strong> Venue photographs are authenticated historical images sourced under Creative Commons. Operating hours and pricing represent curated parameters modeled for day planning; timings may shift during public holidays, regional festivals, or Friday prayer periods.
        </p>
      </div>

      {/* Experience Inspection Modal */}
      {activeModalExp && (() => {
        const modalImg = getExperienceImageMeta(activeModalExp);
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
            <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl border border-gray-200 shadow-2xl overflow-hidden">
              {/* Modal Rainbow Track */}
              <DevFestRainbowTrack height="h-[3px]" />

              {/* Modal Photo Header */}
              <div className="relative h-60 sm:h-72 overflow-hidden bg-stone-900">
                <img
                  src={modalImg.url}
                  alt={activeModalExp.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                {/* Close button */}
                <button
                  onClick={() => setActiveModalExp(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 border border-white/20 shadow-xs cursor-pointer z-10"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Photo Attribution Pill */}
                <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-1.5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white/90 text-[10px] border border-white/20">
                    <Camera className="w-3 h-3 text-amber-300" />
                    <span>{modalImg.landmark} • {modalImg.author} ({modalImg.license})</span>
                  </span>
                  {modalImg.isRepresentative && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-amber-400/90 text-stone-950 text-[10px] font-bold shadow-xs">
                      Representative Setting
                    </span>
                  )}
                </div>

                {/* Modal Title & Urdu */}
                <div className="absolute bottom-5 inset-x-6 text-white space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#1A73E8] text-white">
                      {activeModalExp.category}
                    </span>
                    <span className="text-xs text-gray-300">• {activeModalExp.location.area}</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="text-2xl sm:text-3xl font-bold">{activeModalExp.name}</h2>
                    <span className="font-urdu text-xl text-amber-200 shrink-0">{activeModalExp.urduName}</span>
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
                      {activeModalExp.accessibility.wheelchairAccessible ? 'Step-Free Ramps' : 'Historic Steps'}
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
                      Available Promotional Vouchers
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

                {/* Verified Google Places Metadata */}
                {activeModalExp.googlePlaceMetadata && (
                  <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200/80 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1A73E8]">
                        <ShieldCheck className="w-4 h-4 text-[#1A73E8]" />
                        <span>Google Places Verified Registry</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {activeModalExp.googlePlaceMetadata.isLive && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-green-100 text-green-800 border border-green-200">
                            Live API
                          </span>
                        )}
                        {activeModalExp.googlePlaceMetadata.businessStatus && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#E6F4EA] text-[#0F9D58] border border-[#0F9D58]/20">
                            {activeModalExp.googlePlaceMetadata.businessStatus}
                          </span>
                        )}
                        {activeModalExp.googlePlaceMetadata.rating && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-200">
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
                    </div>

                    <div className="space-y-1 text-xs">
                      <p className="text-gray-900 font-semibold">
                        {activeModalExp.googlePlaceMetadata.verifiedName}
                      </p>
                      <p className="text-gray-600 flex items-start gap-1 leading-relaxed">
                        <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0 mt-0.5" />
                        <span>{activeModalExp.googlePlaceMetadata.formattedAddress}</span>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-blue-100 text-[11px]">
                      <span className="font-mono text-gray-500 truncate max-w-xs">
                        ID: {activeModalExp.googlePlaceMetadata.placeId}
                      </span>
                      <a
                        href={activeModalExp.googlePlaceMetadata.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-blue-200 text-[#1A73E8] hover:bg-blue-50 font-semibold shadow-2xs transition-colors"
                      >
                        <span>View on Google Maps</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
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
        );
      })()}
    </div>
  );
};
