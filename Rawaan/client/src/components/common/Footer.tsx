import React from 'react';
import { RawaanBrandmark } from './CulturalGraphics';

interface FooterProps {
  onNavigate: (tab: 'home' | 'explore' | 'plan' | 'results' | 'journey') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="mt-16 sm:mt-24 border-t border-gray-200/80 bg-[#FAFAFA] text-gray-700 py-10 sm:py-14 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 sm:gap-8">
          {/* Left Brandmark & Navigation Links */}
          <div className="flex flex-wrap items-center gap-5 sm:gap-8">
            <button
              onClick={() => onNavigate('home')}
              className="cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] rounded-md"
              aria-label="Rawaan Home"
            >
              <RawaanBrandmark size="sm" />
            </button>

            <span className="hidden sm:inline text-gray-300 font-light text-xl select-none">|</span>

            <nav className="flex flex-wrap items-center gap-5 sm:gap-7 text-sm font-medium text-gray-600 font-sans" aria-label="Footer Navigation">
              <button
                onClick={() => onNavigate('explore')}
                className="hover:text-gray-950 transition-colors cursor-pointer select-none"
              >
                Explore
              </button>
              <button
                onClick={() => onNavigate('plan')}
                className="hover:text-gray-950 transition-colors cursor-pointer select-none"
              >
                Plan a day
              </button>
              <button
                onClick={() => onNavigate('journey')}
                className="hover:text-gray-950 transition-colors cursor-pointer select-none"
              >
                My journey
              </button>
            </nav>
          </div>

          {/* Right Bab-e-Khyber Skyline Artwork */}
          <div className="shrink-0 w-full md:w-auto flex justify-center md:justify-end">
            <picture>
              <source srcSet="/assets/rawaan/footer/khyber-skyline.webp" type="image/webp" />
              <img
                src="/assets/rawaan/footer/khyber-skyline.png"
                alt="Bab-e-Khyber gateway skyline illustration"
                className="h-16 sm:h-20 md:h-22 w-auto max-w-[280px] sm:max-w-[360px] md:max-w-[420px] object-contain opacity-90 select-none pointer-events-none"
                loading="lazy"
                width={2172}
                height={724}
              />
            </picture>
          </div>
        </div>

        {/* Bottom Small Attribution Line */}
        <div className="pt-6 border-t border-gray-200/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400 font-sans">
          <p>
            © 2026 Rawaan (رواں) • Intelligent Local Experience Ecosystem for Peshawar. BuildSprint 2026.
          </p>
          <p className="text-[11px]">
            DevFest Peshawar Edition • Verified coordinates, Zu BRT connections & realistic PKR budgeting.
          </p>
        </div>
      </div>
    </footer>
  );
};
