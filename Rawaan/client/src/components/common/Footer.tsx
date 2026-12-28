import React from 'react';
import { JaliDivider } from './CulturalGraphics';
import { Bus, ShieldCheck, Heart, Compass, MapPin, Sparkles, Route, Navigation } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: 'home' | 'explore' | 'plan' | 'results' | 'journey') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="mt-24 border-t border-[#3D281E] bg-[#1A120D] text-[#FAF5EB] pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Masthead Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand & Cultural Mission */}
          <div className="md:col-span-6 lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#9F4522] to-[#C25E38] flex items-center justify-center text-[#FAF5EB] font-serif text-xl font-bold shadow-sm">
                <span className="font-urdu transform -translate-y-0.5">ر</span>
              </div>
              <div>
                <span className="font-serif text-2xl font-bold tracking-tight text-white">
                  Rawaan <span className="font-urdu font-normal text-[#C25E38] ml-1">رواں</span>
                </span>
                <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold font-sans">
                  Peshawar’s Living Experience Ecosystem
                </p>
              </div>
            </div>

            <p className="text-stone-300 text-sm leading-relaxed max-w-md">
              At the historic gateway of the Khyber Pass, Peshawar has welcomed travelers, merchants, and storytellers for three thousand years. Rawaan honors this living heritage through honest local intelligence, transparent Pakistani Rupee budgeting, and effortless journey guidance.
            </p>

            <div className="flex items-center gap-2 text-xs text-emerald-400 pt-1">
              <Bus className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Full transit coordination with Zu Peshawar BRT (Chamkani — Karkhano corridor)</span>
            </div>
          </div>

          {/* Quick Experience Navigation */}
          <div className="md:col-span-3 lg:col-span-3 space-y-3">
            <h4 className="font-serif text-sm font-bold tracking-wide uppercase text-amber-200">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-stone-300">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="flex items-center gap-2 hover:text-[#C25E38] transition-colors cursor-pointer text-left"
                >
                  <Compass className="w-3.5 h-3.5 text-[#C25E38]" />
                  <span>Overview & City Vision</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('explore')}
                  className="flex items-center gap-2 hover:text-[#C25E38] transition-colors cursor-pointer text-left"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#C25E38]" />
                  <span>32 Curated Experiences & Offers</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('plan')}
                  className="flex items-center gap-2 hover:text-[#C25E38] transition-colors cursor-pointer text-left"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#C25E38]" />
                  <span>Curate Your Personalized Day</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('results')}
                  className="flex items-center gap-2 hover:text-[#C25E38] transition-colors cursor-pointer text-left"
                >
                  <Route className="w-3.5 h-3.5 text-[#C25E38]" />
                  <span>Compare Dual Itineraries</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('journey')}
                  className="flex items-center gap-2 hover:text-[#C25E38] transition-colors cursor-pointer text-left"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#C25E38]" />
                  <span>Live Journey & Replanning</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Cultural Heritage & City Anchors */}
          <div className="md:col-span-3 lg:col-span-4 space-y-3">
            <h4 className="font-serif text-sm font-bold tracking-wide uppercase text-amber-200">
              The 6 Living Clusters
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-stone-300">
              <span className="text-stone-300">• Old City (Andar Shehr)</span>
              <span className="text-stone-300">• Saddar Cantonment</span>
              <span className="text-stone-300">• University Road</span>
              <span className="text-stone-300">• Hayatabad Bazaars</span>
              <span className="text-stone-300">• Khyber Pass Corridor</span>
              <span className="text-stone-300">• Ring Road Feasting</span>
            </div>
            <p className="text-[11px] text-stone-400 leading-relaxed pt-2">
              From the Pinjrakari balconies of Sethi Mohallah to sizzling charcoal karahis of Namak Mandi, each sector has its own cadence.
            </p>
          </div>
        </div>

        {/* Jali Ornament */}
        <JaliDivider className="opacity-30" />

        {/* Transparent Operational Note */}
        <div className="rounded-xl border border-stone-800 bg-[#241711] p-4 text-xs text-stone-400 space-y-1.5">
          <div className="flex items-center gap-2 text-amber-300 font-semibold text-xs">
            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Cultural Authenticity & Operational Note</span>
          </div>
          <p className="text-[11px] leading-relaxed text-stone-400">
            Every landmark, haveli, teahouse, and bazaar documented in Rawaan is a genuine Peshawar heritage site. Operating hours, group fare calculations, and promotional vouchers reflect realistic simulated parameters designed for transparent itinerary verification.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4 pt-4 border-t border-stone-800/80">
          <p>© 2026 Rawaan (رواں) • Crafting Peshawar’s Digital Heritage Ecosystem</p>
          <p className="flex items-center gap-1.5 text-stone-400">
            <span>Rooted with pride in Peshawar</span>
            <Heart className="w-3.5 h-3.5 text-[#C25E38] fill-[#C25E38]" />
            <span>for BuildSprint 2026</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
