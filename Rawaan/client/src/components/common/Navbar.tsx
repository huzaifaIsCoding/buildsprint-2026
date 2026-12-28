import React, { useState } from 'react';
import { Compass, MapPin, Sparkles, Route, Navigation, Menu, X, ArrowRight } from 'lucide-react';
import { RawaanLogo } from './CulturalGraphics';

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
    <header className="sticky top-0 z-50 bg-[#FBF8F3]/95 backdrop-blur-md border-b border-[#E8E0D2] transition-colors">
      {/* Cultural Accent Ribbon */}
      <div className="truck-art-ribbon w-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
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

        {/* Desktop Editorial Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Primary Navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`group relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'text-[#231712] font-semibold bg-[#F1E9DC] shadow-2xs'
                    : 'text-[#5C4538] hover:text-[#231712] hover:bg-[#F6EFE5]'
                }`}
              >
                <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-[#C25E38]' : 'text-[#8C3A1D] group-hover:text-[#C25E38]'}`} />
                <span>{item.label}</span>

                {/* Subtle Active Indicator Dot */}
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C25E38] ml-0.5" />
                )}

                {/* Notification Badge */}
                {item.badge && (
                  <span
                    className={`ml-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      isActive ? 'bg-[#C25E38] text-white' : 'bg-emerald-100 text-emerald-800'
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
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FAF5EB] border border-[#E8E0D2] text-xs font-medium text-[#5C4538]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Peshawar • 32 Authentic Venues</span>
          </div>

          {/* Primary Action CTA */}
          <button
            onClick={() => handleNavClick('plan')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C25E38] hover:bg-[#9F4522] text-white text-xs font-semibold tracking-wide transition-all shadow-xs hover:shadow-md cursor-pointer"
          >
            <span>Plan Your Day</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-xl text-[#231712] hover:bg-[#F1E9DC] transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#E8E0D2] bg-[#FAF5EB] px-4 pt-3 pb-6 space-y-2 shadow-md animate-fadeIn">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-all ${
                  isActive
                    ? 'bg-[#C25E38] text-white shadow-sm font-semibold'
                    : 'text-[#231712] hover:bg-[#F1E9DC]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-[#8C3A1D]'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold uppercase ${isActive ? 'bg-white/25 text-white' : 'bg-emerald-100 text-emerald-800'}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          <div className="pt-3 border-t border-[#E8E0D2]">
            <button
              onClick={() => handleNavClick('plan')}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#231712] text-white text-sm font-semibold shadow-sm"
            >
              <span>Build Personalized Day</span>
              <ArrowRight className="w-4 h-4 text-[#C25E38]" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
