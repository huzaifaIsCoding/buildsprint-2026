import React, { useState } from 'react';
import { Menu, X, Home as HomeIcon, Compass, Calendar, MapPin, ArrowRight } from 'lucide-react';
import { RawaanBrandmark } from './CulturalGraphics';
import { NavbarWeather } from './NavbarWeather';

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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[4.25rem] relative flex items-center justify-between">
        {/* Brandmark - Left Anchored */}
        <button
          className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] rounded-lg p-1 -ml-1 text-left z-10"
          onClick={() => handleNavClick('home')}
          aria-label="Rawaan Home"
        >
          <RawaanBrandmark size="md" />
        </button>

        {/* Desktop Navigation Links - Centered Relative to Entire Navbar */}
        <nav
          className="hidden md:flex items-center gap-1 lg:gap-2 absolute left-1/2 -translate-x-1/2 z-10"
          aria-label="Primary Navigation"
        >
          <button
            onClick={() => handleNavClick('home')}
            className={`relative px-4 py-2 text-sm font-semibold transition-colors cursor-pointer select-none group ${
              activeTab === 'home'
                ? 'text-gray-950 font-bold'
                : 'text-gray-600 hover:text-gray-950'
            }`}
          >
            <span>Home</span>
            <span
              className={`absolute bottom-0 left-2.5 right-2.5 h-[2.5px] rounded-full transition-all duration-200 ${
                activeTab === 'home'
                  ? 'bg-[#1A73E8] opacity-100 scale-x-100'
                  : 'bg-gray-300 opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100'
              }`}
            />
          </button>

          <button
            onClick={() => handleNavClick('explore')}
            className={`relative px-4 py-2 text-sm font-semibold transition-colors cursor-pointer select-none group ${
              activeTab === 'explore'
                ? 'text-gray-950 font-bold'
                : 'text-gray-600 hover:text-gray-950'
            }`}
          >
            <span>Explore</span>
            <span
              className={`absolute bottom-0 left-2.5 right-2.5 h-[2.5px] rounded-full transition-all duration-200 ${
                activeTab === 'explore'
                  ? 'bg-[#1A73E8] opacity-100 scale-x-100'
                  : 'bg-gray-300 opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100'
              }`}
            />
          </button>

          <button
            onClick={() => handleNavClick('plan')}
            className={`relative px-4 py-2 text-sm font-semibold transition-colors cursor-pointer select-none group ${
              activeTab === 'plan' || activeTab === 'results'
                ? 'text-gray-950 font-bold'
                : 'text-gray-600 hover:text-gray-950'
            }`}
          >
            <span>Plan a day</span>
            <span
              className={`absolute bottom-0 left-2.5 right-2.5 h-[2.5px] rounded-full transition-all duration-200 ${
                activeTab === 'plan' || activeTab === 'results'
                  ? 'bg-[#1A73E8] opacity-100 scale-x-100'
                  : 'bg-gray-300 opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100'
              }`}
            />
          </button>

          <button
            onClick={() => handleNavClick('journey')}
            className={`relative px-4 py-2 text-sm font-semibold transition-colors cursor-pointer select-none group ${
              activeTab === 'journey'
                ? 'text-gray-950 font-bold'
                : 'text-gray-600 hover:text-gray-950'
            }`}
          >
            <span>My journey</span>
            <span
              className={`absolute bottom-0 left-2.5 right-2.5 h-[2.5px] rounded-full transition-all duration-200 ${
                activeTab === 'journey'
                  ? 'bg-[#1A73E8] opacity-100 scale-x-100'
                  : 'bg-gray-300 opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100'
              }`}
            />
          </button>
        </nav>

        {/* Right CTA Button & Dynamic Weather - Right Anchored (CTA hidden on Plan and Results pages) */}
        <div className="hidden md:flex items-center gap-3 z-10 min-w-[140px] justify-end">
          <NavbarWeather />
          {activeTab !== 'plan' && activeTab !== 'results' && (
            <button
              onClick={() => handleNavClick('plan')}
              className="px-4.5 py-2 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white font-bold text-sm transition-all shadow-xs hover:shadow-sm cursor-pointer whitespace-nowrap active:scale-[0.98] inline-flex items-center gap-1.5 font-sans"
            >
              <span>Plan my day</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Mobile Header: Dynamic Weather + Hamburger Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <NavbarWeather />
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
              activeTab === 'plan' || activeTab === 'results'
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

          {activeTab !== 'plan' && activeTab !== 'results' && (
            <div className="pt-2 border-t border-gray-100">
              <button
                onClick={() => handleNavClick('plan')}
                className="w-full text-center px-4 py-3 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white font-bold text-base transition-colors flex items-center justify-center gap-2"
              >
                <span>Plan my day</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};