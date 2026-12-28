import React from 'react';
import { DevFestRainbowTrack } from './CulturalGraphics';
import { Bus, ShieldCheck, Heart, Compass, MapPin, Sparkles, Route, Navigation } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: 'home' | 'explore' | 'plan' | 'results' | 'journey') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="mt-24 border-t border-gray-200 bg-[#0F172A] text-white pt-16 pb-12 transition-colors relative overflow-hidden">
      {/* DevFest Multi-Color Rainbow Track */}
      <div className="absolute top-0 inset-x-0">
        <DevFestRainbowTrack height="h-[3px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Masthead Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand & Cultural Mission */}
          <div className="md:col-span-6 lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#EA4335] via-[#FBBC04] via-[#0F9D58] to-[#1A73E8] p-[2px] shadow-sm">
                <div className="w-full h-full bg-[#111827] rounded-[10px] flex items-center justify-center">
                  <span className="font-urdu text-xl font-bold text-white transform -translate-y-0.5">ر</span>
                </div>
              </div>
              <div>
                <span className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                  Rawaan <span className="font-urdu font-normal text-[#FBBC04]">رواں</span>
                </span>
                <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold font-sans">
                  Peshawar’s Living Experience Ecosystem
                </p>
              </div>
            </div>

            <p className="text-gray-300 text-sm leading-relaxed max-w-md">
              At the historic gateway of the Khyber Pass, Peshawar has welcomed travelers, merchants, and storytellers for three thousand years. Rawaan honors this living heritage through honest local intelligence, transparent Pakistani Rupee budgeting, and effortless journey guidance.
            </p>

            <div className="flex items-center gap-2 text-xs text-emerald-400 pt-1">
              <Bus className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Full transit coordination with Zu Peshawar BRT (Chamkani — Karkhano corridor)</span>
            </div>
          </div>

          {/* Quick Experience Navigation */}
          <div className="md:col-span-3 lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold tracking-wider uppercase text-gray-300 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#1A73E8]" />
              <span>Navigation</span>
            </h4>
            <ul className="space-y-2 text-xs text-gray-300">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer text-left"
                >
                  <Compass className="w-3.5 h-3.5 text-[#1A73E8]" />
                  <span>Overview & City Vision</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('explore')}
                  className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer text-left"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#EA4335]" />
                  <span>32 Curated Experiences & Offers</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('plan')}
                  className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer text-left"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#FBBC04]" />
                  <span>Curate Your Personalized Day</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('results')}
                  className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer text-left"
                >
                  <Route className="w-3.5 h-3.5 text-[#0F9D58]" />
                  <span>Compare Dual Itineraries</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('journey')}
                  className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer text-left"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#00ACC1]" />
                  <span>Live Journey & Replanning</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Cultural Heritage & City Anchors */}
          <div className="md:col-span-3 lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold tracking-wider uppercase text-gray-300 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#FBBC04]" />
              <span>The 6 Living Sectors</span>
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-gray-300">
              <span className="hover:text-white transition-colors cursor-default flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FBBC04]" />
                Old City (Andar Shehr)
              </span>
              <span className="hover:text-white transition-colors cursor-default flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1A73E8]" />
                Saddar Cantonment
              </span>
              <span className="hover:text-white transition-colors cursor-default flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00ACC1]" />
                University Road
              </span>
              <span className="hover:text-white transition-colors cursor-default flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#9C27B0]" />
                Khyber Pass Corridor
              </span>
              <span className="hover:text-white transition-colors cursor-default flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EA4335]" />
                Ring Road & Namak Mandi
              </span>
              <span className="hover:text-white transition-colors cursor-default flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0F9D58]" />
                Hayatabad & Karkhano
              </span>
            </div>

            <div className="pt-2 text-[11px] text-gray-400">
              Verified ground-truth coordinates, opening hours, Friday prayer adjustments, and exact Pakistani Rupee rates.
            </div>
          </div>
        </div>

        {/* Bottom DevFest & Google BuildSprint Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-300">Rawaan (رواں)</span>
            <span>•</span>
            <span>BuildSprint 2026</span>
            <span>•</span>
            <span className="text-[#0F9D58] flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              100% Deterministic Verification
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px] text-gray-400">
            <span>Crafted with pride for Peshawar</span>
            <Heart className="w-3 h-3 text-[#EA4335] fill-current" />
            <span className="font-urdu text-sm text-gray-300">پشاور زندہ باد</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
