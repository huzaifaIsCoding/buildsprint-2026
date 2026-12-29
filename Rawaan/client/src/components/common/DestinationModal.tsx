import React, { useEffect, useState } from 'react';
import {
  X,
  Camera,
  Coins,
  Clock,
  Bus,
  Accessibility,
  Tag,
  MapPin,
  Star,
  ExternalLink,
  Sparkles,
  Check
} from 'lucide-react';
import { Experience } from '../../types';
import { DevFestRainbowTrack } from './CulturalGraphics';
import { getExperienceImageMeta } from '../../utils/experienceImages';
import { getFriendlyStory } from '../../utils/friendlyCopy';
import { getExperienceById } from '../../utils/experiences';

export interface DestinationModalProps {
  experience?: Experience | null;
  experienceId?: string | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToMyDay?: (exp: Experience) => void;
  isAlreadyAdded?: boolean;
}

const DEFAULT_FALLBACK_IMAGE = '/assets/images/peshawar-general.jpg';

export const DestinationModal: React.FC<DestinationModalProps> = ({
  experience: initialExp,
  experienceId,
  isOpen,
  onClose,
  onAddToMyDay,
  isAlreadyAdded = false
}) => {
  const [activeExp, setActiveExp] = useState<Experience | null>(initialExp || null);
  const [loading, setLoading] = useState(false);

  // Sync or fetch experience
  useEffect(() => {
    if (initialExp) {
      setActiveExp(initialExp);
      setLoading(false);
      return;
    }

    if (experienceId) {
      setLoading(true);
      getExperienceById(experienceId).then((exp) => {
        setActiveExp(exp);
        setLoading(false);
      });
    } else {
      setActiveExp(null);
      setLoading(false);
    }
  }, [initialExp, experienceId]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-fadeIn font-sans">
      {/* Backdrop click to dismiss */}
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-2xl max-h-[92vh] flex flex-col bg-white rounded-3xl border border-stone-200 shadow-2xl overflow-hidden z-10">
        {/* DevFest Track */}
        <DevFestRainbowTrack height="h-[3px]" />

        {loading || !activeExp ? (
          <div className="p-12 text-center space-y-4">
            <div className="w-10 h-10 border-3 border-[#1A73E8] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-stone-500 text-sm font-medium">Loading destination details...</p>
          </div>
        ) : (() => {
          const modalImg = getExperienceImageMeta(activeExp);
          const modalName = activeExp.name;
          const modalStory = getFriendlyStory(activeExp);

          return (
            <>
              {/* Scrollable Content Body */}
              <div className="overflow-y-auto flex-1">
                {/* Photography Header with softer overlay */}
                <div className="relative h-60 sm:h-72 overflow-hidden bg-stone-900">
                  <img
                    src={modalImg.url}
                    alt={modalName}
                    onError={(e) => {
                      e.currentTarget.src = DEFAULT_FALLBACK_IMAGE;
                    }}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                  {/* Close button */}
                  <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2.5 rounded-full bg-black/50 text-white hover:bg-black/80 border border-white/20 shadow-xs cursor-pointer z-20 transition-colors"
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

                  {/* Modal Title Overlay */}
                  <div className="absolute bottom-5 inset-x-6 text-white space-y-1">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider bg-[#1A73E8] text-white">
                        {activeExp.category}
                      </span>
                      <span className="text-stone-300 font-medium">• {activeExp.location.area}</span>
                    </div>

                    <div className="flex flex-col items-start text-left">
                      <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight text-white font-sans">{modalName}</h2>
                      {activeExp.urduName && (
                        <span className="font-urdu text-base sm:text-lg text-amber-200/95 font-normal pt-0.5 text-left inline-block">
                          {activeExp.urduName}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Content Sections */}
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

                  {/* Essential Details Grid */}
                  <div className="space-y-2 pt-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider">
                        Estimated operational details
                      </h4>
                      <span className="text-[10px] font-semibold text-stone-400 bg-stone-100 px-2 py-0.5 rounded-md">
                        Modeled Estimates
                      </span>
                    </div>
                    <p className="text-[11px] text-stone-500">
                      Hours and entry fees are based on verified Peshawar heritage records. Please verify prayer timings locally.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                      {/* Visit Cost & Tickets */}
                      <div className="flex items-start gap-3 p-3.5 rounded-xl bg-stone-50 border border-stone-200/70">
                        <div className="w-8 h-8 rounded-lg bg-amber-100/70 text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
                          <Coins className="w-4 h-4" />
                        </div>
                        <div className="space-y-0.5">
                          <span className="text-[11px] text-stone-500 font-medium">
                            {activeExp.pricing.entryFeePerPerson > 0 ? 'Entry Ticket' : 'Estimated Budget'}
                          </span>
                          <p className="text-sm font-bold text-stone-900">
                            {activeExp.pricing.entryFeePerPerson > 0
                              ? `PKR ${activeExp.pricing.entryFeePerPerson}`
                              : `~PKR ${activeExp.pricing.averageCostPerPerson}`}
                            <span className="text-xs font-normal text-stone-500"> / person</span>
                          </p>
                          <p className="text-[11px] text-stone-500">
                            {activeExp.pricing.pricingNote || (activeExp.pricing.entryFeePerPerson === 0 ? 'Free public entry' : 'Admission fee')}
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
                            {activeExp.timing.openHour} – {activeExp.timing.closeHour}
                          </p>
                          <p className="text-[11px] text-stone-500">
                            {activeExp.timing.typicalDurationMinutes} min suggested visit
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
                            {activeExp.location.nearestBrtStation || 'Zu BRT Corridor'}
                          </p>
                          <p className="text-[11px] text-stone-500">
                            {activeExp.location.area.split(' (')[0]}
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
                            {activeExp.accessibility.wheelchairAccessible ? 'Step-Free Accessible' : 'Historic Steps & Stairs'}
                          </p>
                          <p className="text-[11px] text-stone-500 capitalize">
                            {activeExp.accessibility.physicalExertionLevel} exertion
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Offers Section */}
                  {activeExp.offers && activeExp.offers.length > 0 && (
                    <div className="space-y-2 pt-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-[#EA4335] uppercase tracking-wider">
                          Offers
                        </h4>
                        <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/80">
                          Simulated Partner Offer (Demo)
                        </span>
                      </div>
                      <div className="space-y-2">
                        {activeExp.offers.map((off) => (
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

                  {/* Google Maps & Location */}
                  {activeExp.googlePlaceMetadata && (
                    <div className="p-4 rounded-2xl bg-blue-50/40 border border-blue-200/70 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#1A73E8] uppercase tracking-wider">
                          <MapPin className="w-4 h-4 text-[#1A73E8]" />
                          <span>Location & Directions</span>
                        </div>
                        {activeExp.googlePlaceMetadata.rating && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-200">
                            <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                            <span>{activeExp.googlePlaceMetadata.rating}</span>
                            {activeExp.googlePlaceMetadata.userRatingCount && (
                              <span className="text-amber-700 font-normal">
                                ({activeExp.googlePlaceMetadata.userRatingCount.toLocaleString()} reviews)
                              </span>
                            )}
                          </span>
                        )}
                      </div>

                      <p className="text-stone-700 text-xs sm:text-sm leading-relaxed">
                        {activeExp.googlePlaceMetadata.formattedAddress}
                      </p>

                      <div className="pt-2 border-t border-blue-100 flex items-center justify-between">
                        <span className="text-[11px] text-stone-500">Peshawar, Khyber Pakhtunkhwa</span>
                        <a
                          href={activeExp.googlePlaceMetadata.googleMapsUrl}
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
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Close
                </button>

                {isAlreadyAdded ? (
                  <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                    <Check className="w-3.5 h-3.5 text-[#0F9D58]" />
                    <span>Included in day plan</span>
                  </div>
                ) : onAddToMyDay ? (
                  <button
                    onClick={() => {
                      onAddToMyDay(activeExp);
                      onClose();
                    }}
                    className="px-6 py-2.5 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white text-xs sm:text-sm font-semibold shadow-sm hover:shadow-md transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-amber-200" />
                    <span>Add to My Day</span>
                  </button>
                ) : null}
              </div>
            </>
          );
        })()}
      </div>
    </div>
  );
};
