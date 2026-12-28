import React, { useState } from 'react';
import { Menu, X, Home as HomeIcon, Compass, Calendar, MapPin, ArrowRight } from 'lucide-react';
import { RawaanBrandmark } from './CulturalGraphics';

interface NavbarProps {
  activeTab: 'home' | 'explore' | 'plan' | 'results' | 'journey';
  onSelectTab: (tab: 'home' | 'explore' | 'plan' | 'results' | 'journey') => void;
  serverStatusText?: string;
  hasActivePlan?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: 'home' | 'explore' | 'plan' | 'results' | 'journey') => {
    onSelectTab(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FAFAFA]/95 backdrop-blur-md border-b border-gray-200/80 transition-colors">
      {/* DevFest Cultural Spectrum Top Line */}
      <div className="h-[2.5px] w-full bg-gradient-to-r from-[#1A73E8] via-[#EA4335] via-[#FBBC04] to-[#0F9D58]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[4.25rem] flex items-center justify-between gap-4">
        {/* Brandmark and Cultural Subtitle */}
        <div className="flex items-center gap-3">
          <button
            className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] rounded-lg p-1 -ml-1 text-left"
            onClick={() => handleNavClick('home')}
            aria-label="Rawaan Home"
          >
            <RawaanBrandmark size="md" />
          </button>

          <div className="hidden lg:flex items-center gap-2 pl-3 border-l border-gray-200/90 text-xs font-semibold text-gray-500 font-sans">
            <span>Peshawar Cultural Navigator</span>
            <span className="text-gray-300">•</span>
            <span className="font-urdu text-sm text-gray-600 font-normal">پېښور</span>
          </div>
        </div>

        {/* Desktop Navigation Links - Modern Segmented Control */}
        <nav
          className="hidden md:flex items-center p-1 bg-gray-100/80 border border-gray-200/70 rounded-xl text-sm font-medium backdrop-blur-xs shadow-2xs"
          aria-label="Primary Navigation"
        >
          <button
            onClick={() => handleNavClick('home')}
            className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer select-none ${
              activeTab === 'home'
                ? 'text-gray-950 font-bold bg-white shadow-xs border border-gray-200/60'
                : 'text-gray-600 hover:text-gray-950 hover:bg-white/40'
            }`}
          >
            Home
          </button>

          <button
            onClick={() => handleNavClick('explore')}
            className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer select-none ${
              activeTab === 'explore'
                ? 'text-gray-950 font-bold bg-white shadow-xs border border-gray-200/60'
                : 'text-gray-600 hover:text-gray-950 hover:bg-white/40'
            }`}
          >
            Explore
          </button>

          <button
            onClick={() => handleNavClick('plan')}
            className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer select-none ${
              activeTab === 'plan'
                ? 'text-gray-950 font-bold bg-white shadow-xs border border-gray-200/60'
                : 'text-gray-600 hover:text-gray-950 hover:bg-white/40'
            }`}
          >
            Plan a day
          </button>

          <button
            onClick={() => handleNavClick('journey')}
            className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer select-none ${
              activeTab === 'journey'
                ? 'text-gray-950 font-bold bg-white shadow-xs border border-gray-200/60'
                : 'text-gray-600 hover:text-gray-950 hover:bg-white/40'
            }`}
          >
            My journey
          </button>
        </nav>

        {/* Right CTA Button */}
        <div className="hidden md:flex items-center">
          <button
            onClick={() => handleNavClick('plan')}
            className="px-4.5 py-2 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white font-bold text-sm transition-all shadow-xs hover:shadow-sm cursor-pointer whitespace-nowrap active:scale-[0.98] inline-flex items-center gap-1.5 font-sans"
          >
            <span>Plan my day</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-gray-700 hover:bg-gray-200/60 transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Collapsible Navigation Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white/98 backdrop-blur-md px-4 pt-3 pb-5 space-y-1.5 shadow-lg animate-fadeIn">
          <button
            onClick={() => handleNavClick('home')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-base font-medium transition-colors flex items-center gap-3 ${
              activeTab === 'home'
                ? 'bg-gray-100 text-gray-950 font-bold'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <HomeIcon className="w-4.5 h-4.5 text-gray-500" />
            <span>Home</span>
          </button>

          <button
            onClick={() => handleNavClick('explore')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-base font-medium transition-colors flex items-center gap-3 ${
              activeTab === 'explore'
                ? 'bg-gray-100 text-gray-950 font-bold'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Compass className="w-4.5 h-4.5 text-gray-500" />
            <span>Explore</span>
          </button>

          <button
            onClick={() => handleNavClick('plan')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-base font-medium transition-colors flex items-center gap-3 ${
              activeTab === 'plan'
                ? 'bg-gray-100 text-gray-950 font-bold'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Calendar className="w-4.5 h-4.5 text-gray-500" />
            <span>Plan a day</span>
          </button>

          <button
            onClick={() => handleNavClick('journey')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-base font-medium transition-colors flex items-center gap-3 ${
              activeTab === 'journey'
                ? 'bg-gray-100 text-gray-950 font-bold'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <MapPin className="w-4.5 h-4.5 text-gray-500" />
            <span>My journey</span>
          </button>

          <div className="pt-2 border-t border-gray-100">
            <button
              onClick={() => handleNavClick('plan')}
              className="w-full text-center px-4 py-3 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white font-bold text-base transition-colors flex items-center justify-center gap-2"
            >
              <span>Plan my day</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};