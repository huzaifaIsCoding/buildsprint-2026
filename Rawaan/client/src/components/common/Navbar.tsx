import React, { useState } from 'react';
import { Compass, MapPin, Sparkles, Route, Navigation, Menu, X, ArrowRight } from 'lucide-react';
import { RawaanLogo, DevFestRainbowTrack } from './CulturalGraphics';

interface NavbarProps {
  activeTab: 'home' | 'explore' | 'plan' | 'results' | 'journey';
  onSelectTab: (tab: 'home' | 'explore' | 'plan' | 'results' | 'journey') => void;
  serverStatusText?: string;
  hasActivePlan?: boolean;
}

interface NavItem {
  id: 'home' | 'explore' | 'plan' | 'results' | 'journey';
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  hasActivePlan = false
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: NavItem[] = [
    { id: 'home', label: 'Discover', icon: Compass },
    { id: 'explore', label: '32 Curated Spots', icon: MapPin },
    { id: 'plan', label: 'Plan a Day', icon: Sparkles },
    { id: 'results', label: 'Itineraries', icon: Route, badge: hasActivePlan ? 'Ready' : undefined },
    { id: 'journey', label: 'Live Day', icon: Navigation, badge: hasActivePlan ? 'Active' : undefined },
  ];

  const handleNavClick = (id: 'home' | 'explore' | 'plan' | 'results' | 'journey') => {
    onSelectTab(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 transition-colors">
      {/* DevFest Rainbow Speed Track */}
      <DevFestRainbowTrack height="h-[3px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brandmark */}
        <div
          className="cursor-pointer focus-visible:outline-none"
          onClick={() => handleNavClick('home')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && handleNavClick('home')}
        >
          <RawaanLogo size="md" />
        </div>

        {/* Desktop Modern Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Primary Navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`group relative flex items-center gap-2 px-3.5 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'text-[#1A73E8] font-semibold bg-[#E8F0FE] shadow-2xs'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-[#1A73E8]' : 'text-gray-500 group-hover:text-gray-800'}`} />
                <span>{item.label}</span>

                {/* Active Indicator Dot */}
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1A73E8] ml-0.5" />
                )}

                {/* Notification Badge */}
                {item.badge && (
                  <span
                    className={`ml-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      isActive ? 'bg-[#1A73E8] text-white' : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Header Right Actions */}
        <div className="flex items-center gap-3">
          {/* Authentic Local Indicator */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-50 border border-gray-200 text-xs font-medium text-gray-700">
            <span className="w-2 h-2 rounded-full bg-[#0F9D58] animate-pulse" />
            <span>Peshawar • 32 Authentic Venues</span>
          </div>

          {/* Primary Action CTA */}
          <button
            onClick={() => handleNavClick('plan')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white text-xs font-semibold tracking-wide transition-all shadow-xs hover:shadow-md cursor-pointer"
          >
            <span>Plan Your Day</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 px-4 py-4 space-y-2 animate-in slide-in-from-top duration-200 shadow-lg">
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-gray-100 text-xs text-gray-500">
            <span className="font-semibold text-gray-700">Peshawar Digital Gateway</span>
            <span className="text-[11px] font-urdu text-[#EA4335]">رواں پشاور</span>
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#E8F0FE] text-[#1A73E8] font-semibold'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#1A73E8]' : 'text-gray-500'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#1A73E8] text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          <div className="pt-3 border-t border-gray-100">
            <button
              onClick={() => handleNavClick('plan')}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#1A73E8] text-white text-sm font-semibold shadow-sm cursor-pointer"
            >
              <span>Start Planning Your Day</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
