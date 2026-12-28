import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-22 flex items-center justify-between gap-6">
        {/* Brandmark */}
        <button
          className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] rounded-lg p-1 -ml-1 text-left"
          onClick={() => handleNavClick('home')}
          aria-label="Rawaan Home"
        >
          <RawaanBrandmark size="md" />
        </button>

        {/* Desktop Navigation Links - Spacious & Clean */}
        <nav
          className="hidden md:flex items-center gap-8 lg:gap-10 text-base font-medium"
          aria-label="Primary Navigation"
        >
          <button
            onClick={() => handleNavClick('explore')}
            className={`transition-colors cursor-pointer select-none py-1 hover:text-gray-950 ${
              activeTab === 'explore'
                ? 'text-gray-950 font-bold'
                : 'text-gray-600'
            }`}
          >
            Explore
          </button>

          <button
            onClick={() => handleNavClick('plan')}
            className={`transition-colors cursor-pointer select-none py-1 hover:text-gray-950 ${
              activeTab === 'plan'
                ? 'text-gray-950 font-bold'
                : 'text-gray-600'
            }`}
          >
            Plan a day
          </button>

          <button
            onClick={() => handleNavClick('journey')}
            className={`transition-colors cursor-pointer select-none py-1 hover:text-gray-950 ${
              activeTab === 'journey'
                ? 'text-gray-950 font-bold'
                : 'text-gray-600'
            }`}
          >
            My journey
          </button>
        </nav>

        {/* Right CTA Button */}
        <div className="hidden md:flex items-center">
          <button
            onClick={() => handleNavClick('plan')}
            className="px-5 py-2.5 rounded-lg bg-[#1A73E8] hover:bg-[#1557B0] text-white font-semibold text-sm transition-all shadow-xs hover:shadow-sm cursor-pointer whitespace-nowrap"
          >
            Plan my day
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
        <div className="md:hidden border-t border-gray-200 bg-white/98 backdrop-blur-md px-4 pt-3 pb-5 space-y-2 shadow-lg animate-fadeIn">
          <button
            onClick={() => handleNavClick('explore')}
            className={`w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-colors ${
              activeTab === 'explore'
                ? 'bg-gray-100 text-gray-950 font-bold'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            Explore
          </button>

          <button
            onClick={() => handleNavClick('plan')}
            className={`w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-colors ${
              activeTab === 'plan'
                ? 'bg-gray-100 text-gray-950 font-bold'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            Plan a day
          </button>

          <button
            onClick={() => handleNavClick('journey')}
            className={`w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-colors ${
              activeTab === 'journey'
                ? 'bg-gray-100 text-gray-950 font-bold'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            My journey
          </button>

          <div className="pt-2">
            <button
              onClick={() => handleNavClick('plan')}
              className="w-full py-3 rounded-lg bg-[#1A73E8] hover:bg-[#1557B0] text-white font-semibold text-center text-sm shadow-xs transition-colors cursor-pointer"
            >
              Plan my day
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
