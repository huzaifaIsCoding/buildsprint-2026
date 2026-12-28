import React from 'react';
import { ShieldCheck, Bus } from 'lucide-react';
import { RawaanBrandmark } from './CulturalGraphics';

interface FooterProps {
  onNavigate: (tab: 'home' | 'explore' | 'plan' | 'results' | 'journey') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="mt-20 sm:mt-28 border-t border-gray-200/90 bg-white text-gray-700 transition-colors">
      {/* Top Banner with Bab-e-Khyber Skyline Architectural Anchor */}
      <div className="border-b border-gray-100 bg-[#FAFAFA]/90 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-base sm:text-lg font-bold text-gray-950">
              Peshawar in Motion • <span className="font-urdu text-lg font-normal text-gray-700">پېښور په حرکت کې</span>
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 max-w-xl">
              Connecting travelers with authentic heritage havelis, verified Zu BRT transit stops, and realistic PKR budgets. Built for DevFest BuildSprint 2026.
            </p>
          </div>
          <div className="shrink-0">
            <picture>
              <source srcSet="/assets/rawaan/footer/khyber-skyline.webp" type="image/webp" />
              <img
                src="/assets/rawaan/footer/khyber-skyline.png"
                alt="Bab-e-Khyber gateway skyline illustration"
                className="h-14 sm:h-16 md:h-18 w-auto max-w-[260px] sm:max-w-[320px] md:max-w-[360px] object-contain opacity-85 select-none pointer-events-none"
                width={2172}
                height={724}
              />
            </picture>
          </div>
        </div>
      </div>

      {/* Main Multi-Column Links Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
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

            <p className="text-sm text-gray-600 leading-relaxed max-w-sm">
              Rawaan (رواں) is an intelligent cultural experience ecosystem for Peshawar. We eliminate travel guesswork through deterministic constraint validation, transparent PKR budgeting, and live Zu BRT transit guidance.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-gray-500 font-medium">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-50 border border-gray-200/80">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0F9D58]" />
                <span>32 Verified Venues</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-50 border border-gray-200/80">
                <Bus className="w-3.5 h-3.5 text-[#1A73E8]" />
                <span>Zu BRT Integrated</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-50 border border-gray-200/80">
                <ShieldCheck className="w-3.5 h-3.5 text-[#EA4335]" />
                <span>Zero Hallucinations</span>
              </span>
            </div>
          </div>

          {/* Column 2: Experience & Explore (2 cols) */}
          <div className="lg:col-span-2 space-y-3 font-sans">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-600">
              <li>
                <button
                  onClick={() => onNavigate('explore')}
                  className="hover:text-gray-950 transition-colors cursor-pointer text-left"
                >
                  All 32 Spots
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('explore')}
                  className="hover:text-gray-950 transition-colors cursor-pointer text-left"
                >
                  Old City Havelis
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('explore')}
                  className="hover:text-gray-950 transition-colors cursor-pointer text-left"
                >
                  Qissa Khwani Bazaar
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('explore')}
                  className="hover:text-gray-950 transition-colors cursor-pointer text-left"
                >
                  Namak Mandi Food
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('explore')}
                  className="hover:text-gray-950 transition-colors cursor-pointer text-left"
                >
                  Islamia College
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Planning & Features (3 cols) */}
          <div className="lg:col-span-3 space-y-3 font-sans">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900">
              Planning Engine
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-600">
              <li>
                <button
                  onClick={() => onNavigate('plan')}
                  className="hover:text-gray-950 transition-colors cursor-pointer text-left"
                >
                  Personalized Day Planner
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('plan')}
                  className="hover:text-gray-950 transition-colors cursor-pointer text-left"
                >
                  Adaptive Weather Rerouting
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('journey')}
                  className="hover:text-gray-950 transition-colors cursor-pointer text-left"
                >
                  Live Journey Tracker
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('plan')}
                  className="hover:text-gray-950 transition-colors cursor-pointer text-left"
                >
                  Friday Prayer Operating Hours
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('plan')}
                  className="hover:text-gray-950 transition-colors cursor-pointer text-left"
                >
                  Accessibility Guardrails
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Platform & Hackathon (2 cols) */}
          <div className="lg:col-span-2 space-y-3 font-sans">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900">
              DevFest 2026
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-500">
              <li>
                <span>Google BuildSprint</span>
              </li>
              <li>
                <span>Gemini GenAI SDK</span>
              </li>
              <li>
                <span>Stateless Cloud Run</span>
              </li>
              <li>
                <span>Creative Commons CC BY</span>
              </li>
              <li>
                <span>Peshawar Edition</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Small Attribution Line */}
        <div className="mt-12 pt-6 border-t border-gray-200/70 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500 font-sans">
          <p>
            © 2026 Rawaan (رواں) • Intelligent Local Experience Ecosystem for Peshawar. BuildSprint 2026.
          </p>
          <p className="text-[11px] text-gray-400">
            Verified coordinates, Zu BRT connections & realistic PKR budgeting.
          </p>
        </div>
      </div>
    </footer>
  );
};