import React, { useState } from 'react';
import { Compass, MapPin, Sparkles, Route, Clock, Menu, X, ShieldCheck } from 'lucide-react';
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
  serverStatusText,
  hasActivePlan = false
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: NavItem[] = [
    { id: 'home', label: 'Home', icon: Compass },
    { id: 'explore', label: 'Explore Spots', icon: MapPin },
    { id: 'plan', label: 'Build Experience', icon: Sparkles },
    { id: 'results', label: 'Compare Itineraries', icon: Route, badge: hasActivePlan ? 'Ready' : undefined },
    { id: 'journey', label: 'Active Journey', icon: Clock, badge: hasActivePlan ? 'Live' : undefined },
  ];

  const handleNavClick = (id: 'home' | 'explore' | 'plan' | 'results' | 'journey') => {
    onSelectTab(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FBF8F3]/95 backdrop-blur-md border-b border-[#E7DECE] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand */}
        <div className="cursor-pointer" onClick={() => handleNavClick('home')}>
          <RawaanLogo size="md" />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1.5 lg:gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#C25E38] text-white shadow-sm shadow-[#C25E38]/20'
                    : 'text-[#231712]/80 hover:text-[#C25E38] hover:bg-[#F3ECE1]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#89381C]'}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      isActive ? 'bg-white/25 text-white' : 'bg-[#10B981]/15 text-[#047857]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Status Pill & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F3ECE1] border border-[#E7DECE] text-[#78350F] text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="max-w-[210px] truncate">{serverStatusText || 'Peshawar • 32 Authentic Venues'}</span>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-xl text-[#231712] hover:bg-[#F3ECE1] transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#E7DECE] bg-[#FBF8F3] px-4 pt-2 pb-6 space-y-2 shadow-lg animate-fadeIn">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-all ${
                  isActive
                    ? 'bg-[#C25E38] text-white shadow-sm'
                    : 'text-[#231712] hover:bg-[#F3ECE1]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold uppercase bg-emerald-100 text-emerald-800">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
          {serverStatusText && (
            <div className="pt-2 border-t border-[#E7DECE] flex items-center gap-2 text-xs text-[#78350F] px-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>{serverStatusText}</span>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
