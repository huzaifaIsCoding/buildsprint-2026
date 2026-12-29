import React, { useState } from 'react';
import { Sun, CloudRain, ArrowRight, MapPin, CheckCircle2, Sparkles, Compass, ShieldCheck, Landmark, Bus, Coffee } from 'lucide-react';
import { ExperienceCategory } from '../types';

interface HomeProps {
  onNavigate: (tab: 'home' | 'explore' | 'plan' | 'results' | 'journey', category?: ExperienceCategory, query?: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  // Adaptive planning demonstration state: 'sunny' | 'rainy'
  const [weatherMode, setWeatherMode] = useState<'sunny' | 'rainy'>('rainy');

  return (
    <div className="space-y-16 sm:space-y-20 lg:space-y-24 pb-4 sm:pb-6">
      {/* =========================================================================
          SECTION 1: SIGNATURE HERO
          Collage integrated directly into the clean, light canvas.
          DevFest-inspired palette balance, bold typography, authentic Peshawari spirit.
          ========================================================================= */}
      <section className="relative pt-1 sm:pt-2 lg:pt-3">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Headline, Supporting Copy, Primary Actions */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-7 z-10">
            {/* Main Headline */}
            <h1 className="font-sans text-4xl sm:text-5xl lg:text-[4rem] xl:text-[4.25rem] font-extrabold tracking-tight text-gray-950 leading-[1.08]">
              Discover <br />
              Peshawar. <br />
              <span className="text-[#1A73E8]">Make it your day.</span>
            </h1>

            {/* Supporting Subtitle */}
            <p className="font-sans text-base sm:text-lg lg:text-xl text-gray-600 max-w-md font-normal leading-relaxed">
              Find local experiences and plan a day that fits your interests, pace, and budget.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
              <button
                onClick={() => onNavigate('plan')}
                className="px-7 py-3.5 rounded-lg bg-[#1A73E8] hover:bg-[#1557B0] text-white font-bold text-sm sm:text-base transition-all shadow-xs hover:shadow-sm cursor-pointer whitespace-nowrap font-sans inline-flex items-center gap-2 active:scale-[0.98]"
              >
                <span>Plan my day</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('explore')}
                className="px-6 py-3.5 rounded-lg border border-gray-200/90 bg-white hover:bg-gray-50 text-gray-800 hover:text-gray-950 font-bold text-sm sm:text-base transition-all shadow-2xs hover:shadow-xs cursor-pointer whitespace-nowrap font-sans inline-flex items-center gap-2 active:scale-[0.98]"
              >
                <Compass className="w-4 h-4 text-[#1A73E8]" />
                <span>Explore places</span>
              </button>
            </div>
          </div>

          {/* Right Column: Borderless Signature Cultural Collage Artwork */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            {/* Soft Ambient Warm Glow backing the collage */}
            <div className="absolute -inset-6 bg-radial from-amber-200/25 via-rose-100/15 to-transparent -z-10 rounded-full blur-3xl pointer-events-none" />
            <div className="w-full max-w-md sm:max-w-lg lg:max-w-none">
              <picture>
                <source srcSet="/assets/rawaan/hero/peshawar-hero-collage.webp" type="image/webp" />
                <img
                  src="/assets/rawaan/hero/peshawar-hero-collage.png"
                  alt="Artistic collage inspired by Peshawar's heritage, Islamia College clock tower, and green cardamom tea culture"
                  className="w-full h-auto object-contain select-none transform lg:scale-105"
                  fetchPriority="high"
                  loading="eager"
                  width={1402}
                  height={1122}
                />
              </picture>
              <p className="text-center text-xs text-gray-500 pt-2.5 font-sans font-normal">
                Bab-e-Khyber, Islamia College, Sethi Haveli & Qahwa Traditions • <span className="font-urdu text-sm text-gray-600">پېښور د کلتور په رڼا کې</span>
              </p>
            </div>
          </div>
        </div>

        {/* Cultural Highlights & Living Legacy Strip */}
        <div className="mt-8 sm:mt-12 rounded-2xl border border-gray-200/80 bg-white p-4 sm:p-5 shadow-2xs">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 divide-y md:divide-y-0 md:divide-x divide-gray-100">
            <div className="flex items-center gap-3.5 pt-2 md:pt-0 md:px-3">
              <div className="w-10 h-10 rounded-xl bg-[#FEF7E0] border border-[#FBBC04]/40 flex items-center justify-center shrink-0 shadow-2xs">
                <Landmark className="w-5 h-5 text-[#B45309]" />
              </div>
              <div>
                <span className="block text-xs sm:text-sm font-bold text-gray-950 font-sans">2,500+ Years</span>
                <span className="block text-[11px] text-gray-500 font-medium leading-tight font-sans">Living heritage havelis</span>
              </div>
            </div>

            <div className="flex items-center gap-3.5 pt-2 md:pt-0 md:px-3">
              <div className="w-10 h-10 rounded-xl bg-[#E8F0FE] border border-[#1A73E8]/30 flex items-center justify-center shrink-0 shadow-2xs">
                <Bus className="w-5 h-5 text-[#1A73E8]" />
              </div>
              <div>
                <span className="block text-xs sm:text-sm font-bold text-gray-950 font-sans">Zu BRT Connected</span>
                <span className="block text-[11px] text-gray-500 font-medium leading-tight font-sans">Zero-emission direct transit</span>
              </div>
            </div>

            <div className="flex items-center gap-3.5 pt-2 md:pt-0 md:px-3">
              <div className="w-10 h-10 rounded-xl bg-[#E6F4EA] border border-[#0F9D58]/40 flex items-center justify-center shrink-0 shadow-2xs">
                <Coffee className="w-5 h-5 text-[#0F9D58]" />
              </div>
              <div>
                <span className="block text-xs sm:text-sm font-bold text-gray-950 font-sans">Qahwa Guilds</span>
                <span className="block text-[11px] text-gray-500 font-medium leading-tight font-sans">Cardamom green tea culture</span>
              </div>
            </div>

            <div className="flex items-center gap-3.5 pt-2 md:pt-0 md:px-3">
              <div className="w-10 h-10 rounded-xl bg-[#FCE8E6] border border-[#EA4335]/30 flex items-center justify-center shrink-0 shadow-2xs">
                <MapPin className="w-5 h-5 text-[#EA4335]" />
              </div>
              <div>
                <span className="block text-xs sm:text-sm font-bold text-gray-950 font-sans">16 Walled Gates</span>
                <span className="block text-[11px] text-gray-500 font-medium leading-tight font-sans">Carved Pinjrakari balconies</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: MOOD CATEGORIES
          Four custom category artworks housed in tactile, DevFest-palette accented cards.
          Each category directly prefills planner preferences and navigates to Plan.
          ========================================================================= */}
      <section className="space-y-6 sm:space-y-8">
        <div>
          <h2 className="font-sans text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-gray-950">
            What are you in the mood for?
          </h2>
          <p className="text-gray-600 text-sm sm:text-base font-normal mt-1">
            Select a cultural theme to prefill your personalized itinerary.
          </p>
        </div>

        {/* 4 Category Artworks Grid (4 on desktop, 2x2 on mobile) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-7">
          {/* Category 1: Food - Crimson Red DevFest Accent */}
          <button
            onClick={() => onNavigate('plan', 'food')}
            className="group flex flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA4335] rounded-2xl border border-gray-200/80 bg-white p-4 sm:p-5 transition-all duration-300 hover:border-[#EA4335]/60 hover:shadow-md hover:shadow-[#EA4335]/10 hover:-translate-y-1"
            aria-label="Plan a Food journey with chapli kebabs and Shinwari karahi"
          >
            <div className="w-full h-36 sm:h-44 md:h-52 flex items-center justify-center my-1">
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

            <div className="mt-auto pt-2 border-t border-gray-100 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-sans font-bold text-lg sm:text-xl text-gray-950 group-hover:text-[#EA4335] transition-colors">
                    Food
                  </span>
                  <span className="font-urdu text-sm text-gray-400 font-normal">
                    دسترخوان
                  </span>
                </div>
                <span className="text-xs text-gray-500 font-normal block font-sans">
                  Chapli kebabs & Shinwari karahi
                </span>
              </div>
              <span className="w-8 h-8 rounded-full bg-[#FCE8E6]/80 text-[#EA4335] group-hover:bg-[#EA4335] group-hover:text-white flex items-center justify-center transition-all duration-200 group-hover:translate-x-0.5 shrink-0 shadow-2xs">
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </span>
            </div>
          </button>

          {/* Category 2: Heritage - Peshawari Amber / Ochre DevFest Accent */}
          <button
            onClick={() => onNavigate('plan', 'heritage')}
            className="group flex flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBC04] rounded-2xl border border-gray-200/80 bg-white p-4 sm:p-5 transition-all duration-300 hover:border-[#FBBC04]/80 hover:shadow-md hover:shadow-[#FBBC04]/15 hover:-translate-y-1"
            aria-label="Plan a Heritage journey with historic havelis and Old City gates"
          >
            <div className="w-full h-36 sm:h-44 md:h-52 flex items-center justify-center my-1">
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

            <div className="mt-auto pt-2 border-t border-gray-100 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-sans font-bold text-lg sm:text-xl text-gray-950 group-hover:text-[#D97706] transition-colors">
                    Heritage
                  </span>
                  <span className="font-urdu text-sm text-gray-400 font-normal">
                    اندر ښار
                  </span>
                </div>
                <span className="text-xs text-gray-500 font-normal block font-sans">
                  1884 Pinjrakari havelis
                </span>
              </div>
              <span className="w-8 h-8 rounded-full bg-[#FEF7E0] text-[#B45309] group-hover:bg-[#FBBC04] group-hover:text-gray-950 flex items-center justify-center transition-all duration-200 group-hover:translate-x-0.5 shrink-0 shadow-2xs">
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </span>
            </div>
          </button>

          {/* Category 3: Outdoors - Garden Emerald DevFest Accent */}
          <button
            onClick={() => onNavigate('plan', 'nature')}
            className="group flex flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D58] rounded-2xl border border-gray-200/80 bg-white p-4 sm:p-5 transition-all duration-300 hover:border-[#0F9D58]/60 hover:shadow-md hover:shadow-[#0F9D58]/10 hover:-translate-y-1"
            aria-label="Plan an Outdoors journey with Khyber hills and historic gardens"
          >
            <div className="w-full h-36 sm:h-44 md:h-52 flex items-center justify-center my-1">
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

            <div className="mt-auto pt-2 border-t border-gray-100 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-sans font-bold text-lg sm:text-xl text-gray-950 group-hover:text-[#0F9D58] transition-colors">
                    Outdoors
                  </span>
                  <span className="font-urdu text-sm text-gray-400 font-normal">
                    خیبر لید
                  </span>
                </div>
                <span className="text-xs text-gray-500 font-normal block font-sans">
                  Gardens & hill panoramas
                </span>
              </div>
              <span className="w-8 h-8 rounded-full bg-[#E6F4EA] text-[#0F9D58] group-hover:bg-[#0F9D58] group-hover:text-white flex items-center justify-center transition-all duration-200 group-hover:translate-x-0.5 shrink-0 shadow-2xs">
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </span>
            </div>
          </button>

          {/* Category 4: Family - Azure Blue DevFest Accent */}
          <button
            onClick={() => onNavigate('plan', 'recreation')}
            className="group flex flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] rounded-2xl border border-gray-200/80 bg-white p-4 sm:p-5 transition-all duration-300 hover:border-[#1A73E8]/60 hover:shadow-md hover:shadow-[#1A73E8]/10 hover:-translate-y-1"
            aria-label="Plan a Family journey with green tea teahouses and shaded parks"
          >
            <div className="w-full h-36 sm:h-44 md:h-52 flex items-center justify-center my-1">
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

            <div className="mt-auto pt-2 border-t border-gray-100 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-sans font-bold text-lg sm:text-xl text-gray-950 group-hover:text-[#1A73E8] transition-colors">
                    Family
                  </span>
                  <span className="font-urdu text-sm text-gray-400 font-normal">
                    چای خانه
                  </span>
                </div>
                <span className="text-xs text-gray-500 font-normal block font-sans">
                  Teahouses & shaded parks
                </span>
              </div>
              <span className="w-8 h-8 rounded-full bg-[#E8F0FE] text-[#1A73E8] group-hover:bg-[#1A73E8] group-hover:text-white flex items-center justify-center transition-all duration-200 group-hover:translate-x-0.5 shrink-0 shadow-2xs">
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: PLACES WORTH DISCOVERING
          Three carefully selected local experiences with authentic, verified photography.
          Clear provenance badges, cluster tags, and direct navigation to venue details in Explore.
          ========================================================================= */}
      <section className="space-y-6 sm:space-y-8">
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-gray-950">
              Places worth discovering
            </h2>
            <p className="text-gray-600 text-sm sm:text-base font-normal mt-1">
              Verified landmarks curated with authentic local photography.
            </p>
          </div>

          <button
            onClick={() => onNavigate('explore')}
            className="font-sans text-sm sm:text-base font-bold text-[#1A73E8] hover:text-[#1557B0] hover:underline cursor-pointer flex items-center gap-1.5 whitespace-nowrap group shrink-0"
          >
            <span>Explore all 32 spots</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>

        {/* 3 Places Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
          {/* Place 1: Sethi House */}
          <div
            onClick={() => onNavigate('explore', undefined, 'Sethi House')}
            className="group cursor-pointer select-none flex flex-col rounded-2xl border border-gray-200/80 bg-white overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8]"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onNavigate('explore', undefined, 'Sethi House')}
            aria-label="View Sethi House details in Explore"
          >
            {/* Image with Provenance Badges */}
            <div className="overflow-hidden bg-gray-100 aspect-[16/10] relative">
              <img
                src="/assets/images/sethi-house-haveli.jpg"
                alt="Sethi House Haveli timber architecture"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

              {/* Provenance Badge */}
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md text-white text-[11px] font-medium tracking-wide flex items-center gap-1.5 shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Verified Landmark</span>
              </div>

              {/* Cluster Tag */}
              <div className="absolute bottom-2.5 left-3 text-white text-xs font-medium flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-amber-300" />
                <span>Old City • Zu BRT Stn 14</span>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-3 font-sans">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#D97706] bg-[#FEF7E0] px-2 py-0.5 rounded-md">
                    Heritage Haveli
                  </span>
                  <span className="text-xs text-gray-400 font-medium">1884 AD</span>
                </div>
                <h3 className="font-sans text-xl font-bold tracking-tight text-gray-950 group-hover:text-[#1A73E8] transition-colors flex items-baseline justify-between gap-2">
                  <span>Sethi House</span>
                  <span className="font-urdu text-base font-normal text-gray-400 group-hover:text-gray-600 transition-colors">سیٹھی ہاؤس</span>
                </h3>
                <p className="text-sm text-gray-600 font-normal leading-relaxed line-clamp-2">
                  Merchant havelis with carved Pinjrakari deodar woodwork and Central Asian stained glass.
                </p>
              </div>

              <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                <span>Underground cool chambers</span>
                <span className="font-bold text-[#1A73E8] group-hover:underline inline-flex items-center gap-1">
                  <span>View details</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </div>

          {/* Place 2: Islamia College */}
          <div
            onClick={() => onNavigate('explore', undefined, 'Islamia College')}
            className="group cursor-pointer select-none flex flex-col rounded-2xl border border-gray-200/80 bg-white overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8]"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onNavigate('explore', undefined, 'Islamia College')}
            aria-label="View Islamia College details in Explore"
          >
            {/* Image with Provenance Badges */}
            <div className="overflow-hidden bg-gray-100 aspect-[16/10] relative">
              <img
                src="/assets/images/islamia-college-peshawar.jpg"
                alt="Islamia College Peshawar iconic Victorian-Mughal brick arches"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

              {/* Provenance Badge */}
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md text-white text-[11px] font-medium tracking-wide flex items-center gap-1.5 shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Verified Landmark</span>
              </div>

              {/* Cluster Tag */}
              <div className="absolute bottom-2.5 left-3 text-white text-xs font-medium flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-sky-300" />
                <span>University Road • Zu BRT Stn 04</span>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-3 font-sans">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0F9D58] bg-[#E6F4EA] px-2 py-0.5 rounded-md">
                    Campus & Gardens
                  </span>
                  <span className="text-xs text-gray-400 font-medium">1913 AD</span>
                </div>
                <h3 className="font-sans text-xl font-bold tracking-tight text-gray-950 group-hover:text-[#1A73E8] transition-colors flex items-baseline justify-between gap-2">
                  <span>Islamia College</span>
                  <span className="font-urdu text-base font-normal text-gray-400 group-hover:text-gray-600 transition-colors">اسلامیہ کالج</span>
                </h3>
                <p className="text-sm text-gray-600 font-normal leading-relaxed line-clamp-2">
                  Iconic Victorian-Mughal red brick arches, domed clock tower, and wide historic manicured lawns.
                </p>
              </div>

              <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                <span>Scenic sunset spot</span>
                <span className="font-bold text-[#1A73E8] group-hover:underline inline-flex items-center gap-1">
                  <span>View details</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </div>

          {/* Place 3: Qissa Khwani Bazaar */}
          <div
            onClick={() => onNavigate('explore', undefined, 'Qissa Khwani')}
            className="group cursor-pointer select-none flex flex-col rounded-2xl border border-gray-200/80 bg-white overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8]"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onNavigate('explore', undefined, 'Qissa Khwani')}
            aria-label="View Qissa Khwani Bazaar details in Explore"
          >
            {/* Image with Provenance Badges */}
            <div className="overflow-hidden bg-gray-100 aspect-[16/10] relative">
              <img
                src="/assets/images/qissa-khwani-street.jpg"
                alt="Historic Qissa Khwani Bazaar street corridor with heritage shops and storytelling tradition"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

              {/* Provenance Badge */}
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md text-white text-[11px] font-medium tracking-wide flex items-center gap-1.5 shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Verified Landmark</span>
              </div>

              {/* Cluster Tag */}
              <div className="absolute bottom-2.5 left-3 text-white text-xs font-medium flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-rose-300" />
                <span>Andar Shehr • Heritage Trail</span>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-3 font-sans">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#EA4335] bg-[#FCE8E6] px-2 py-0.5 rounded-md">
                    Living Bazaar
                  </span>
                  <span className="text-xs text-gray-400 font-medium">Silk Road Guild</span>
                </div>
                <h3 className="font-sans text-xl font-bold tracking-tight text-gray-950 group-hover:text-[#1A73E8] transition-colors flex items-baseline justify-between gap-2">
                  <span>Qissa Khwani Bazaar</span>
                  <span className="font-urdu text-base font-normal text-gray-400 group-hover:text-gray-600 transition-colors">قصہ خوانی بازار</span>
                </h3>
                <p className="text-sm text-gray-600 font-normal leading-relaxed line-clamp-2">
                  The Bazaar of Storytellers, alive with steaming cardamom green qahwa and copper samovars.
                </p>
              </div>

              <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                <span>Traditional green tea stalls</span>
                <span className="font-bold text-[#1A73E8] group-hover:underline inline-flex items-center gap-1">
                  <span>View details</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Photographic Provenance & Transparency Note */}
        <div className="pt-1 flex items-center gap-2 text-xs text-gray-500 font-sans">
          <ShieldCheck className="w-4 h-4 text-[#0F9D58] shrink-0" />
          <span>
            Landmark photographs are sourced from heritage archives under Creative Commons licensing. Cultural illustrations are original artistic interpretations created for Rawaan.
          </span>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: ADAPTIVE PLANNING DEMONSTRATION
          "Plans change. So do we."
          Interactive Sunny-day vs Rainy-day example demonstrating itinerary adaptation.
          ========================================================================= */}
      <section className="pt-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Heading, Supporting Narrative & Feature Highlights */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-amber-800 text-xs font-bold uppercase tracking-wider shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Live Day Adaptation</span>
            </div>

            <h2 className="font-sans text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-gray-950 leading-[1.1]">
              Plans change. <br />
              <span className="text-[#1A73E8]">So do we.</span>
            </h2>

            <p className="font-sans text-base sm:text-lg text-gray-600 font-normal leading-relaxed">
              Unexpected afternoon rain or lingering over a second pot of green qahwa? Rawaan preserves your completed morning stops and recalibrates the rest of your day toward sheltered havelis and covered bazaars.
            </p>

            {/* Key Day Planning Principles */}
            <ul className="space-y-2.5 pt-1 text-sm text-gray-700 font-medium">
              <li className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#0F9D58] shrink-0" />
                <span>Keeps your visited morning stops and adjusts your remaining budget</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#FBBC04] shrink-0" />
                <span>Checks typical operating hours to help avoid closed gates</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#1A73E8] shrink-0" />
                <span>Estimates travel times and connections along the Zu BRT transit route</span>
              </li>
            </ul>

            <p className="font-sans text-xs text-gray-400 pt-2 font-normal">
              * Illustrative preview of how Rawaan re-plans when your schedule or weather shifts.
            </p>
          </div>

          {/* Right Column: Interactive Itinerary Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-gray-200/90 bg-white p-6 sm:p-8 shadow-xs space-y-7 font-sans">
              {/* Card Header with Interactive Weather Toggle */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
                <div className="space-y-0.5">
                  <span className="text-base font-bold text-gray-950 block">
                    Sample Itinerary
                  </span>
                  <span className="text-xs text-gray-500 font-normal block">
                    Switch weather to see how your afternoon adapts
                  </span>
                </div>

                {/* Sunny Day vs Rainy Day Toggle */}
                <div className="inline-flex p-1 rounded-xl bg-gray-100/90 border border-gray-200/70 select-none shrink-0">
                  <button
                    onClick={() => setWeatherMode('sunny')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      weatherMode === 'sunny'
                        ? 'bg-amber-500 text-white shadow-xs'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                    aria-pressed={weatherMode === 'sunny'}
                  >
                    <Sun className={`w-4 h-4 ${weatherMode === 'sunny' ? 'text-amber-100' : 'text-amber-500'}`} />
                    <span>Sunny afternoon</span>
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
                    <CloudRain className={`w-4 h-4 ${weatherMode === 'rainy' ? 'text-sky-100' : 'text-sky-500'}`} />
                    <span>Sudden rain</span>
                  </button>
                </div>
              </div>

              {/* Timeline Stops */}
              <div className="space-y-6 sm:space-y-7 relative pl-2">
                {/* Connecting Line */}
                <div className="absolute top-4 bottom-4 left-[17px] w-[2px] bg-gray-200 pointer-events-none" />

                {/* Stop 1: Sethi House (Morning - Always Preserved) */}
                <div className="relative flex items-start gap-4 z-10">
                  <div className="w-5 h-5 rounded-full border-2 border-[#0F9D58] bg-white flex items-center justify-center shrink-0 mt-1 shadow-2xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0F9D58]" />
                  </div>
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-base sm:text-lg font-bold text-gray-950">
                        Sethi House
                      </h4>
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#E6F4EA] text-[#0F9D58]">
                        10:00 AM • Completed
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 font-normal">
                      Morning visit to 12 carved Pinjrakari rooms and basement cool chambers.
                    </p>
                  </div>
                </div>

                {/* Stop 2: Adapted based on Sunny vs Rainy */}
                <div className="relative flex items-start gap-4 z-10 transition-all duration-300">
                  {weatherMode === 'sunny' ? (
                    <>
                      <div className="w-5 h-5 rounded-full border-2 border-amber-500 bg-white flex items-center justify-center shrink-0 mt-1 shadow-2xs">
                        <span className="w-2 h-2 rounded-full bg-amber-500" />
                      </div>
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="text-base sm:text-lg font-bold text-gray-950">
                            Gor Khatri Caravanserai Courtyard
                          </h4>
                          <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#FEF7E0] text-[#B45309]">
                            01:30 PM • Sunny Choice
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 font-normal">
                          Open-air caravanserai gardens, Mughal brick gateway, and artisan studios.
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="w-5 h-5 rounded-full border-2 border-[#EA4335] bg-white flex items-center justify-center shrink-0 mt-1 shadow-2xs">
                        <span className="w-2 h-2 rounded-full bg-[#EA4335]" />
                      </div>
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="text-base sm:text-lg font-bold text-gray-950">
                            Peshawar Museum
                          </h4>
                          <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#FCE8E6] text-[#EA4335]">
                            01:30 PM • Rerouted for Rain
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 font-normal">
                          Recalibrated to sheltered Victoria Hall & Gandhara Buddhist gallery. Sheltered indoor alternative.
                        </p>
                      </div>
                    </>
                  )}
                </div>

                {/* Stop 3: Qissa Khwani Bazaar (Evening - Always Preserved) */}
                <div className="relative flex items-start gap-4 z-10">
                  <div className="w-5 h-5 rounded-full border-2 border-[#1A73E8] bg-white flex items-center justify-center shrink-0 mt-1 shadow-2xs">
                    <span className="w-2 h-2 rounded-full bg-[#1A73E8]" />
                  </div>
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-base sm:text-lg font-bold text-gray-950">
                        Qissa Khwani Bazaar Tea Guild
                      </h4>
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#E8F0FE] text-[#1A73E8]">
                        04:30 PM • Covered Arcade
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 font-normal">
                      Conclude with steaming cardamom green qahwa and walnut halwa under sheltered bazaar stalls.
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Dynamic Recalibration Banner */}
              <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200/80 text-xs sm:text-sm text-gray-700 flex items-center gap-2.5">
                {weatherMode === 'sunny' ? (
                  <>
                    <span className="text-amber-600 font-bold shrink-0">☀️ Standard Plan:</span>
                    <span>Balanced indoor-outdoor flow with open courtyard views and gentle walking distance.</span>
                  </>
                ) : (
                  <>
                    <span className="text-[#EA4335] font-bold shrink-0">🌧️ Rain Adjustment:</span>
                    <span>Outdoor courtyard swapped for the sheltered museum with easy covered transit via BRT Stn 13.</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: FINAL CALL TO ACTION
          "Your next day out starts here."
          Warm cultural backdrop with DevFest accents and seamless truck-art floral illustration.
          ========================================================================= */}
      <section className="relative pt-2 sm:pt-4 overflow-visible">
        <div className="relative overflow-hidden rounded-3xl border border-amber-200/80 bg-gradient-to-br from-[#FEF7E0]/60 via-white to-[#FCE8E6]/40 p-8 sm:p-12 lg:p-14 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            {/* Left Column: Headline, Supporting Copy, and Primary Action Buttons */}
            <div className="lg:col-span-7 space-y-6 z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/95 border border-amber-200/90 text-amber-900 text-xs font-bold uppercase tracking-wider shadow-2xs">
                <span>Personalized Planning</span>
              </div>

              <h2 className="font-sans text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold tracking-tight text-gray-950 leading-[1.12]">
                Your next day out starts here.
              </h2>

              <p className="font-sans text-base sm:text-lg text-gray-600 max-w-md font-normal leading-relaxed">
                Create a customized day plan in under a minute with realistic PKR budgets and authentic Peshawar stops.
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
                <button
                  onClick={() => onNavigate('plan')}
                  className="px-7 py-3.5 rounded-lg bg-[#1A73E8] hover:bg-[#1557B0] text-white font-bold text-base transition-all shadow-xs hover:shadow-sm cursor-pointer whitespace-nowrap font-sans inline-flex items-center gap-2 active:scale-[0.98]"
                >
                  <span>Plan my day</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onNavigate('explore')}
                  className="px-6 py-3.5 rounded-lg border border-gray-200/90 bg-white hover:bg-gray-50 text-gray-800 hover:text-gray-950 font-bold text-base transition-all shadow-2xs hover:shadow-xs cursor-pointer whitespace-nowrap font-sans"
                >
                  Browse all 32 spots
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
                    className="w-full h-auto object-contain drop-shadow-xs"
                    width={1774}
                    height={887}
                  />
                </picture>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};