import React, { useState } from 'react';
import { Sun, CloudRain } from 'lucide-react';
import { ExperienceCategory } from '../types';

interface HomeProps {
  onNavigate: (tab: 'home' | 'explore' | 'plan' | 'results' | 'journey', category?: ExperienceCategory) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  // Adaptive planning demonstration state: 'sunny' | 'rainy'
  const [weatherMode, setWeatherMode] = useState<'sunny' | 'rainy'>('rainy');

  return (
    <div className="space-y-24 sm:space-y-32 lg:space-y-36 pb-8 sm:pb-12">
      {/* =========================================================================
          SECTION 1: SIGNATURE HERO
          Collage integrated directly into the clean, light canvas.
          No enclosing card, border, or image frame.
          ========================================================================= */}
      <section className="relative pt-2 sm:pt-6 lg:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Left Column: Bold Headline, Supporting Copy, Primary Actions, Ribbon */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-7 z-10">
            <h1 className="font-sans text-4xl sm:text-5xl lg:text-[4rem] xl:text-[4.25rem] font-extrabold tracking-tight text-gray-950 leading-[1.08]">
              Discover <br />
              Peshawar. <br />
              <span className="text-[#1A73E8]">Make it your day.</span>
            </h1>

            <p className="font-sans text-base sm:text-lg lg:text-xl text-gray-600 max-w-md font-normal leading-relaxed">
              Find local experiences and plan a day that fits your interests and budget.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-1">
              <button
                onClick={() => onNavigate('plan')}
                className="px-7 py-3.5 rounded-lg bg-[#1A73E8] hover:bg-[#1557B0] text-white font-bold text-sm sm:text-base transition-all shadow-xs hover:shadow-sm cursor-pointer whitespace-nowrap font-sans"
              >
                Plan my day
              </button>

              <button
                onClick={() => onNavigate('explore')}
                className="px-1 py-3.5 text-[#1A73E8] hover:text-[#1557B0] font-bold text-sm sm:text-base underline underline-offset-4 decoration-[#1A73E8]/50 hover:decoration-[#1A73E8] transition-all cursor-pointer whitespace-nowrap font-sans"
              >
                Explore places
              </button>
            </div>

            {/* Cultural Truck Art Ribbon Ornament */}
            <div className="pt-2 max-w-xs sm:max-w-sm pointer-events-none select-none">
              <picture>
                <source srcSet="/assets/rawaan/decorations/truck-art-ribbon.webp" type="image/webp" />
                <img
                  src="/assets/rawaan/decorations/truck-art-ribbon.png"
                  alt=""
                  aria-hidden="true"
                  className="w-full h-auto object-contain opacity-95"
                  loading="lazy"
                  width={2172}
                  height={724}
                />
              </picture>
            </div>
          </div>

          {/* Right Column: Borderless Signature Cultural Collage Artwork */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="w-full max-w-md sm:max-w-lg lg:max-w-none">
              <picture>
                <source srcSet="/assets/rawaan/hero/peshawar-hero-collage.webp" type="image/webp" />
                <img
                  src="/assets/rawaan/hero/peshawar-hero-collage.png"
                  alt="Artistic collage inspired by Peshawar's heritage and tea culture"
                  className="w-full h-auto object-contain select-none transform lg:scale-105"
                  fetchPriority="high"
                  loading="eager"
                  width={1402}
                  height={1122}
                />
              </picture>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: MOOD CATEGORIES
          Four custom category artworks that directly prefill planner preferences.
          ========================================================================= */}
      <section className="space-y-8 sm:space-y-10">
        <h2 className="font-sans text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-gray-950">
          What are you in the mood for?
        </h2>

        {/* 4 Category Artworks Grid (4 on desktop, 2x2 on mobile) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {/* Category 1: Food */}
          <button
            onClick={() => onNavigate('plan', 'food')}
            className="group flex flex-col items-center text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] rounded-2xl p-2 transition-transform duration-200 hover:-translate-y-1"
            aria-label="Plan a Food journey"
          >
            <div className="w-full h-36 sm:h-44 md:h-52 flex items-center justify-center p-2">
              <picture>
                <source srcSet="/assets/rawaan/categories/food.webp" type="image/webp" />
                <img
                  src="/assets/rawaan/categories/food.png"
                  alt=""
                  aria-hidden="true"
                  className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                  width={1254}
                  height={1254}
                />
              </picture>
            </div>
            <span className="mt-2 font-sans font-bold text-lg sm:text-xl text-gray-950 group-hover:text-[#1A73E8] transition-colors inline-flex items-center gap-1.5">
              <span>Food</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </span>
          </button>

          {/* Category 2: Heritage */}
          <button
            onClick={() => onNavigate('plan', 'heritage')}
            className="group flex flex-col items-center text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] rounded-2xl p-2 transition-transform duration-200 hover:-translate-y-1"
            aria-label="Plan a Heritage journey"
          >
            <div className="w-full h-36 sm:h-44 md:h-52 flex items-center justify-center p-2">
              <picture>
                <source srcSet="/assets/rawaan/categories/heritage.webp" type="image/webp" />
                <img
                  src="/assets/rawaan/categories/heritage.png"
                  alt=""
                  aria-hidden="true"
                  className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                  width={1254}
                  height={1254}
                />
              </picture>
            </div>
            <span className="mt-2 font-sans font-bold text-lg sm:text-xl text-gray-950 group-hover:text-[#1A73E8] transition-colors inline-flex items-center gap-1.5">
              <span>Heritage</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </span>
          </button>

          {/* Category 3: Outdoors */}
          <button
            onClick={() => onNavigate('plan', 'nature')}
            className="group flex flex-col items-center text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] rounded-2xl p-2 transition-transform duration-200 hover:-translate-y-1"
            aria-label="Plan an Outdoors journey"
          >
            <div className="w-full h-36 sm:h-44 md:h-52 flex items-center justify-center p-2">
              <picture>
                <source srcSet="/assets/rawaan/categories/outdoors.webp" type="image/webp" />
                <img
                  src="/assets/rawaan/categories/outdoors.png"
                  alt=""
                  aria-hidden="true"
                  className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                  width={1254}
                  height={1254}
                />
              </picture>
            </div>
            <span className="mt-2 font-sans font-bold text-lg sm:text-xl text-gray-950 group-hover:text-[#1A73E8] transition-colors inline-flex items-center gap-1.5">
              <span>Outdoors</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </span>
          </button>

          {/* Category 4: Family */}
          <button
            onClick={() => onNavigate('plan', 'social')}
            className="group flex flex-col items-center text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] rounded-2xl p-2 transition-transform duration-200 hover:-translate-y-1"
            aria-label="Plan a Family journey"
          >
            <div className="w-full h-36 sm:h-44 md:h-52 flex items-center justify-center p-2">
              <picture>
                <source srcSet="/assets/rawaan/categories/family.webp" type="image/webp" />
                <img
                  src="/assets/rawaan/categories/family.png"
                  alt=""
                  aria-hidden="true"
                  className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                  width={1254}
                  height={1254}
                />
              </picture>
            </div>
            <span className="mt-2 font-sans font-bold text-lg sm:text-xl text-gray-950 group-hover:text-[#1A73E8] transition-colors inline-flex items-center gap-1.5">
              <span>Family</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </span>
          </button>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: PLACES WORTH DISCOVERING
          Three carefully selected local experiences with authentic photography.
          ========================================================================= */}
      <section className="space-y-8 sm:space-y-10">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-sans text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-gray-950">
            Places worth discovering
          </h2>

          <button
            onClick={() => onNavigate('explore')}
            className="font-sans text-sm sm:text-base font-bold text-[#1A73E8] hover:underline cursor-pointer flex items-center gap-1 whitespace-nowrap"
          >
            <span>Explore all</span>
            <span>→</span>
          </button>
        </div>

        {/* 3 Places Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-10">
          {/* Place 1: Sethi House */}
          <div
            onClick={() => onNavigate('explore')}
            className="group cursor-pointer select-none"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onNavigate('explore')}
          >
            <div className="overflow-hidden rounded-xl bg-gray-100 aspect-[16/10] relative shadow-2xs">
              <img
                src="/assets/images/sethi-house-haveli.jpg"
                alt="Sethi House Haveli timber architecture"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="pt-3.5 space-y-1 font-sans">
              <h3 className="text-lg sm:text-xl font-bold text-gray-950 group-hover:text-[#1A73E8] transition-colors">
                Sethi House
              </h3>
              <p className="text-sm text-gray-500 font-normal">
                Historic house
              </p>
            </div>
          </div>

          {/* Place 2: Islamia College */}
          <div
            onClick={() => onNavigate('explore')}
            className="group cursor-pointer select-none"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onNavigate('explore')}
          >
            <div className="overflow-hidden rounded-xl bg-gray-100 aspect-[16/10] relative shadow-2xs">
              <img
                src="/assets/images/islamia-college-peshawar.jpg"
                alt="Islamia College Peshawar iconic Victorian-Mughal brick arches"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="pt-3.5 space-y-1 font-sans">
              <h3 className="text-lg sm:text-xl font-bold text-gray-950 group-hover:text-[#1A73E8] transition-colors">
                Islamia College
              </h3>
              <p className="text-sm text-gray-500 font-normal">
                Architecture • Education
              </p>
            </div>
          </div>

          {/* Place 3: Qissa Khwani Bazaar */}
          <div
            onClick={() => onNavigate('explore')}
            className="group cursor-pointer select-none"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onNavigate('explore')}
          >
            <div className="overflow-hidden rounded-xl bg-gray-100 aspect-[16/10] relative shadow-2xs">
              <img
                src="/assets/peshawar-hero.png"
                alt="Morning green tea and carved wooden balconies in historic Qissa Khwani Bazaar"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="pt-3.5 space-y-1 font-sans">
              <h3 className="text-lg sm:text-xl font-bold text-gray-950 group-hover:text-[#1A73E8] transition-colors">
                Qissa Khwani Bazaar
              </h3>
              <p className="text-sm text-gray-500 font-normal">
                Historic market • Local culture
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: ADAPTIVE PLANNING DEMONSTRATION
          "Plans change. So do we."
          Interactive Sunny-day vs Rainy-day example.
          ========================================================================= */}
      <section className="pt-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Heading and Description */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-sans text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-gray-950 leading-[1.1]">
              Plans change. <br />
              <span className="text-[#1A73E8]">So do we.</span>
            </h2>

            <p className="font-sans text-base sm:text-lg text-gray-600 max-w-md font-normal leading-relaxed">
              Rawaan helps you adapt when your day doesn't go to plan.
            </p>

            <p className="font-sans text-xs text-gray-400 pt-2 font-normal">
              * Illustrative demonstration showing dynamic itinerary replanning. Not live weather information.
            </p>
          </div>

          {/* Right Column: Interactive Itinerary Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-gray-200/90 bg-white p-6 sm:p-8 shadow-2xs space-y-8 font-sans">
              {/* Card Header with Interactive Toggle */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-gray-100">
                <span className="text-base font-bold text-gray-950">
                  Example itinerary
                </span>

                {/* Sunny Day vs Rainy Day Toggle */}
                <div className="inline-flex p-1 rounded-xl bg-gray-100/90 border border-gray-200/70 select-none">
                  <button
                    onClick={() => setWeatherMode('sunny')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      weatherMode === 'sunny'
                        ? 'bg-[#1A73E8] text-white shadow-xs'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                    aria-pressed={weatherMode === 'sunny'}
                  >
                    <Sun className={`w-4 h-4 ${weatherMode === 'sunny' ? 'text-amber-200' : 'text-amber-500'}`} />
                    <span>Sunny day</span>
                  </button>

                  <button
                    onClick={() => setWeatherMode('rainy')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      weatherMode === 'rainy'
                        ? 'bg-[#1A73E8] text-white shadow-xs'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                    aria-pressed={weatherMode === 'rainy'}
                  >
                    <CloudRain className={`w-4 h-4 ${weatherMode === 'rainy' ? 'text-sky-200' : 'text-sky-500'}`} />
                    <span>Rainy day</span>
                  </button>
                </div>
              </div>

              {/* Timeline Stops */}
              <div className="space-y-6 sm:space-y-7 relative pl-2">
                {/* Connecting Line */}
                <div className="absolute top-3 bottom-3 left-[17px] w-[2px] bg-gray-200 pointer-events-none" />

                {/* Stop 1: Sethi House (Preserved) */}
                <div className="relative flex items-start gap-4 z-10">
                  <div className="w-5 h-5 rounded-full border-2 border-[#0F9D58] bg-white flex items-center justify-center shrink-0 mt-1">
                    <span className="w-2 h-2 rounded-full bg-[#0F9D58]" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="text-base sm:text-lg font-bold text-gray-950">
                      Sethi House
                    </h4>
                    <p className="text-sm text-gray-600 font-normal">
                      Start with Peshawar's iconic wooden home.
                    </p>
                  </div>
                </div>

                {/* Stop 2: Adapted based on Sunny vs Rainy */}
                <div className="relative flex items-start gap-4 z-10 transition-all duration-300">
                  {weatherMode === 'sunny' ? (
                    <>
                      <div className="w-5 h-5 rounded-full border-2 border-[#0F9D58] bg-white flex items-center justify-center shrink-0 mt-1">
                        <span className="w-2 h-2 rounded-full bg-[#0F9D58]" />
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-base sm:text-lg font-bold text-gray-950">
                          Gor Khatri Courtyard
                        </h4>
                        <p className="text-sm text-gray-600 font-normal">
                          Open-air caravanserai gardens and Mughal brick architecture.
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="w-5 h-5 rounded-full border-2 border-[#EA4335] bg-white flex items-center justify-center shrink-0 mt-1">
                        <span className="w-2 h-2 rounded-full bg-[#EA4335]" />
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <h4 className="text-base sm:text-lg font-bold text-gray-950">
                            Peshawar Museum
                          </h4>
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FCE8E6] text-[#EA4335]">
                            Changed
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 font-normal">
                          A great indoor stop when it's raining.
                        </p>
                      </div>
                    </>
                  )}
                </div>

                {/* Stop 3: Qissa Khwani Bazaar (Preserved) */}
                <div className="relative flex items-start gap-4 z-10">
                  <div className="w-5 h-5 rounded-full border-2 border-[#0F9D58] bg-white flex items-center justify-center shrink-0 mt-1">
                    <span className="w-2 h-2 rounded-full bg-[#0F9D58]" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="text-base sm:text-lg font-bold text-gray-950">
                      Qissa Khwani Bazaar
                    </h4>
                    <p className="text-sm text-gray-600 font-normal">
                      End with a stroll and local food.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: FINAL CALL TO ACTION
          "Your next day out starts here."
          Supplied floral artwork integrated smoothly into the bottom-right.
          ========================================================================= */}
      <section className="relative pt-10 pb-16 sm:pb-24 overflow-visible">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Left Column: Headline and Primary CTA Button */}
          <div className="lg:col-span-7 space-y-6 z-10">
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold tracking-tight text-gray-950 leading-[1.12]">
              Your next day out starts here.
            </h2>

            <div>
              <button
                onClick={() => onNavigate('plan')}
                className="px-7 py-3.5 rounded-lg bg-[#1A73E8] hover:bg-[#1557B0] text-white font-bold text-base transition-all shadow-xs hover:shadow-sm cursor-pointer whitespace-nowrap font-sans"
              >
                Plan my day
              </button>
            </div>
          </div>

          {/* Right Column: Floral Cultural Artwork sweeping along bottom-right */}
          <div className="lg:col-span-5 relative flex justify-end">
            <div className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg pointer-events-none select-none">
              <picture>
                <source srcSet="/assets/rawaan/decorations/cultural-floral-cta.webp" type="image/webp" />
                <img
                  src="/assets/rawaan/decorations/cultural-floral-cta.png"
                  alt=""
                  aria-hidden="true"
                  className="w-full h-auto object-contain"
                  loading="lazy"
                  width={1774}
                  height={887}
                />
              </picture>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
