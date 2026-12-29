import React from 'react';
import { ShieldCheck, Bus } from 'lucide-react';
import { RawaanBrandmark } from './CulturalGraphics';

interface FooterProps {
  onNavigate: (tab: 'home' | 'explore' | 'plan' | 'results' | 'journey') => void;
  variant?: 'full' | 'compact';
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, variant = 'full' }) => {
  if (variant === 'compact') {
    return (
      <footer className="mt-12 sm:mt-16 border-t border-gray-200/80 bg-white text-gray-700 transition-colors">
        {/* DevFest Cultural Spectrum Line */}
        <div className="h-[2px] w-full bg-gradient-to-r from-[#1A73E8] via-[#EA4335] via-[#FBBC04] to-[#0F9D58]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-3">
              <button
                onClick={() => onNavigate('home')}
                className="cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] rounded-md"
                aria-label="Rawaan Home"
              >
                <RawaanBrandmark size="sm" />
              </button>
              <span className="hidden md:inline text-gray-300">|</span>
              <span className="hidden md:inline text-gray-500 font-normal">
                Authentic cultural travel companion for Peshawar
              </span>
            </div>

            <nav className="flex items-center gap-4 sm:gap-6 text-gray-600 font-medium" aria-label="Quick links">
              <button
                onClick={() => onNavigate('home')}
                className="hover:text-[#1A73E8] transition-colors cursor-pointer"
              >
                Home
              </button>
              <button
                onClick={() => onNavigate('explore')}
                className="text-[#1A73E8] font-semibold cursor-pointer"
              >
                Explore
              </button>
              <button
                onClick={() => onNavigate('plan')}
                className="hover:text-[#1A73E8] transition-colors cursor-pointer"
              >
                Plan a Day
              </button>
              <button
                onClick={() => onNavigate('journey')}
                className="hover:text-[#1A73E8] transition-colors cursor-pointer"
              >
                Live Guide
              </button>
            </nav>

            <div className="text-gray-400 text-[11px] text-center sm:text-right">
              <span>DevFest BuildSprint 2026 • CC BY-SA 4.0</span>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="mt-12 sm:mt-16 border-t border-gray-200/80 bg-white text-gray-700 transition-colors">
      {/* DevFest Cultural Spectrum Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#1A73E8] via-[#EA4335] via-[#FBBC04] to-[#0F9D58]" />

      {/* Cultural Skyline Banner with Bab-e-Khyber Architectural Anchor */}
      <div className="border-b border-gray-100 bg-gradient-to-b from-[#FAF8F5]/80 to-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <h3 className="text-base sm:text-lg font-bold text-gray-950 flex flex-wrap items-center justify-center md:justify-start gap-2">
              <span>Peshawar in Motion</span>
              <span className="text-gray-300">•</span>
              <span className="font-urdu text-lg sm:text-xl font-normal text-gray-800">پېښور په حرکت کې</span>
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 max-w-xl font-normal leading-relaxed">
              Discovering living heritage, authentic local dastarkhwan, and accessible Zu BRT transit across the City of Flowers. Built for DevFest BuildSprint 2026.
            </p>
          </div>
          <div className="shrink-0 flex items-center justify-center">
            <picture>
              <source srcSet="/assets/rawaan/footer/khyber-skyline.webp" type="image/webp" />
              <img
                src="/assets/rawaan/footer/khyber-skyline.png"
                alt="Bab-e-Khyber gateway skyline illustration"
                className="h-16 sm:h-20 md:h-22 w-auto max-w-[280px] sm:max-w-[340px] md:max-w-[380px] object-contain select-none pointer-events-none drop-shadow-2xs"
                width={2172}
                height={724}
              />
            </picture>
          </div>
        </div>
      </div>

      {/* Main Multi-Column Links Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Column 1: Brand & Cultural Mission (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <button
              onClick={() => onNavigate('home')}
              className="cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] rounded-md"
              aria-label="Rawaan Home"
            >
              <RawaanBrandmark size="md" />
            </button>

            <p className="text-sm text-gray-600 leading-relaxed max-w-sm font-normal">
              Rawaan (رواں) is an authentic cultural travel companion for Peshawar. We help you explore centuries of living heritage, navigate via Zu BRT, and plan memorable days with realistic local budgets.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-gray-600 font-medium">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-50 border border-gray-200/80">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0F9D58]" />
                <span>32 Verified Landmarks</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-50 border border-gray-200/80">
                <Bus className="w-3.5 h-3.5 text-[#1A73E8]" />
                <span>Zu BRT Transit Guide</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-50 border border-gray-200/80">
                <ShieldCheck className="w-3.5 h-3.5 text-[#EA4335]" />
                <span>Authentic Local Timings</span>
              </span>
            </div>
          </div>

          {/* Column 2: Discover Peshawar (2 cols) */}
          <div className="lg:col-span-2 space-y-3 font-sans">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900">
              Discover
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-600">
              <li>
                <button
                  onClick={() => onNavigate('explore')}
                  className="hover:text-[#1A73E8] transition-colors cursor-pointer text-left"
                >
                  All 32 Spots
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('explore')}
                  className="hover:text-[#1A73E8] transition-colors cursor-pointer text-left"
                >
                  Old City Havelis
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('explore')}
                  className="hover:text-[#1A73E8] transition-colors cursor-pointer text-left"
                >
                  Qissa Khwani Bazaar
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('explore')}
                  className="hover:text-[#1A73E8] transition-colors cursor-pointer text-left"
                >
                  Namak Mandi Food
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('explore')}
                  className="hover:text-[#1A73E8] transition-colors cursor-pointer text-left"
                >
                  Islamia College
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Plan Your Day (3 cols) */}
          <div className="lg:col-span-3 space-y-3 font-sans">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900">
              Plan Your Day
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-600">
              <li>
                <button
                  onClick={() => onNavigate('plan')}
                  className="hover:text-[#1A73E8] transition-colors cursor-pointer text-left"
                >
                  Personalized Day Planner
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('plan')}
                  className="hover:text-[#1A73E8] transition-colors cursor-pointer text-left"
                >
                  Family & Accessible Trips
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('plan')}
                  className="hover:text-[#1A73E8] transition-colors cursor-pointer text-left"
                >
                  Weather & Schedule Shifts
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('journey')}
                  className="hover:text-[#1A73E8] transition-colors cursor-pointer text-left"
                >
                  Live Journey Guide
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('plan')}
                  className="hover:text-[#1A73E8] transition-colors cursor-pointer text-left"
                >
                  Friday Prayer Timings
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Platform & Attribution (2 cols) */}
          <div className="lg:col-span-2 space-y-3 font-sans">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900">
              DevFest 2026
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-500 font-normal">
              <li>
                <span>Google BuildSprint</span>
              </li>
              <li>
                <span>Gemini GenAI</span>
              </li>
              <li>
                <span>Cloud Run Host</span>
              </li>
              <li>
                <span>Creative Commons</span>
              </li>
              <li>
                <span>Peshawar Edition</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Small Attribution Line */}
        <div className="mt-10 pt-6 border-t border-gray-200/70 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500 font-sans">
          <p>
            © 2026 Rawaan (رواں) • A cultural companion for Peshawar. Built for DevFest BuildSprint 2026.
          </p>
          <p className="text-[11px] text-gray-400">
            Authentic landmarks, direct transit connections, and transparent budgets.
          </p>
        </div>
      </div>
    </footer>
  );
};