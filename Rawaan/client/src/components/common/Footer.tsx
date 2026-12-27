import React from 'react';
import { JaliDivider } from './CulturalGraphics';
import { Bus, ShieldAlert, Sparkles, Heart } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: 'home' | 'explore' | 'plan' | 'results' | 'journey') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="mt-20 border-t border-[#E7DECE] bg-[#1C130E] text-[#FBF8F3] pt-14 pb-10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand & Cultural Mission */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#9F4522] to-[#C25E38] flex items-center justify-center text-white font-serif font-bold text-xl">
                <span className="font-urdu">ر</span>
              </div>
              <div>
                <span className="font-serif text-2xl font-bold tracking-tight text-white">
                  Rawaan <span className="font-urdu font-normal text-[#C25E38] ml-1">رواں</span>
                </span>
                <p className="text-[11px] uppercase tracking-widest text-stone-400 font-semibold font-sans">
                  Contemporary Cultural Editorial • Peshawar in Motion
                </p>
              </div>
            </div>

            <p className="text-stone-300 text-sm leading-relaxed max-w-md">
              At the historic gateway of the Khyber Pass, Peshawar has pulsed with merchants, storytellers, and culinary artisans for millennia. Rawaan orchestrates this living heritage through authentic local intelligence, deterministic PKR budget constraints, and adaptive AI replanning.
            </p>

            <div className="flex items-center gap-2 text-xs text-emerald-400">
              <Bus className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Full corridor integration with Zu Peshawar BRT (Chamkani — Karkhano)</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-3">
            <h4 className="font-serif text-base font-bold text-amber-200">Experience Directory</h4>
            <ul className="space-y-2 text-xs text-stone-300">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-amber-400 transition-colors">
                  Overview & Vision
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('explore')} className="hover:text-amber-400 transition-colors">
                  32 Curated Experiences & Offers
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('plan')} className="hover:text-amber-400 transition-colors">
                  Personalized Journey Builder
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('results')} className="hover:text-amber-400 transition-colors">
                  Dual Itinerary Comparison
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('journey')} className="hover:text-amber-400 transition-colors">
                  Active Journey & Disruption Lab
                </button>
              </li>
            </ul>
          </div>

          {/* Hackathon Alignment & Disclaimers */}
          <div className="space-y-3">
            <h4 className="font-serif text-base font-bold text-amber-200">GDG BuildSprint 2026</h4>
            <div className="space-y-2 text-xs text-stone-300">
              <p className="flex items-center gap-1.5 text-stone-200">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Category 4: Local Experiences</span>
              </p>
              <p className="text-stone-400 text-[11px] leading-relaxed">
                Architected with Google Cloud Vertex AI & Google GenAI SDK with zero hallucination deterministic validation.
              </p>
            </div>
          </div>
        </div>

        {/* Jali Divider */}
        <JaliDivider className="opacity-40" />

        {/* Transparent Operational Data Disclaimer */}
        <div className="rounded-xl border border-stone-800 bg-[#251711] p-4 text-xs text-stone-400 space-y-2">
          <div className="flex items-start gap-2 text-amber-300 font-semibold">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
            <span>Peshawar Authenticity & Simulated Operational Parameters</span>
          </div>
          <p className="text-[11px] leading-relaxed text-stone-400">
            All 32 landmarks, havelis, dastarkhwans, and bazaars represent authentic Peshawar heritage. To evaluate dynamic constraint modeling, travel durations, and promotional vouchers, operating hours, ticket prices, and discounts reflect realistic simulated parameters for hackathon evaluation.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4 pt-4 border-t border-stone-800">
          <p>© 2026 Rawaan (رواں) • Crafting Peshawar’s Digital Heritage Experience</p>
          <p className="flex items-center gap-1 text-stone-400">
            <span>Built with passion in Peshawar</span>
            <Heart className="w-3.5 h-3.5 text-[#C25E38] fill-[#C25E38]" />
            <span>for BuildSprint 2026</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
