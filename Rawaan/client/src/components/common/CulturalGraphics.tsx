import React from 'react';

/**
 * Approved DevFest Multi-Color Brandmark for Rawaan (رواں)
 * Features bold typography and the iconic DevFest blue-red-yellow-green curved wave underline.
 */
export const RawaanBrandmark: React.FC<{ className?: string; size?: 'sm' | 'md' | 'lg' }> = ({
  className = '',
  size = 'md'
}) => {
  const isSm = size === 'sm';
  const isLg = size === 'lg';

  return (
    <div className={`flex flex-col items-start select-none ${className}`}>
      <div className="flex items-baseline gap-2 leading-none">
        <span
          className={`font-extrabold tracking-tight text-gray-950 ${
            isSm ? 'text-xl' : isLg ? 'text-3xl' : 'text-2xl sm:text-[1.75rem]'
          }`}
        >
          Rawaan
        </span>
        <span
          className={`font-urdu font-semibold text-gray-950 ${
            isSm ? 'text-lg' : isLg ? 'text-2xl' : 'text-xl sm:text-2xl'
          }`}
        >
          رواں
        </span>
      </div>
      {/* DevFest Curved Spectrum Wave */}
      <svg
        className={`mt-1.5 ${isSm ? 'w-16 h-1.5' : isLg ? 'w-24 h-2' : 'w-20 h-2'}`}
        viewBox="0 0 80 8"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M2 4C11 1.5 20 1.5 29 4C38 6.5 47 6.5 56 4C65 1.5 72 2.5 78 4"
          stroke="url(#rawaan_devfest_wave)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="rawaan_devfest_wave" x1="2" y1="4" x2="78" y2="4" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1A73E8" />
            <stop offset="34%" stopColor="#EA4335" />
            <stop offset="68%" stopColor="#FBBC04" />
            <stop offset="100%" stopColor="#0F9D58" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

/**
 * DevFest Peshawar Inspired Brand Logo for Rawaan (رواں)
 * Merges Google's clean four-color developer identity with vibrant Peshawari Truck Art motifs.
 */
export const RawaanLogo: React.FC<{ className?: string; size?: 'sm' | 'md' | 'lg' }> = ({
  className = '',
  size = 'md'
}) => {
  const isSm = size === 'sm';
  const isLg = size === 'lg';

  return (
    <div className={`group flex items-center gap-3 select-none ${className}`}>
      {/* DevFest Peshawar Multi-Color Cultural Seal */}
      <div
        className={`relative ${
          isSm ? 'w-8 h-8 text-base rounded-xl' : isLg ? 'w-12 h-12 text-2xl rounded-2xl' : 'w-10 h-10 text-xl rounded-xl'
        } bg-gradient-to-tr from-[#EA4335] via-[#FBBC04] via-[#0F9D58] to-[#1A73E8] p-[2px] shadow-sm transition-transform duration-300 group-hover:scale-105`}
      >
        <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center relative overflow-hidden">
          {/* Subtle truck art reflective corner accent */}
          <div className="absolute top-0 right-0 w-3 h-3 bg-[#FBBC04]/20 rounded-bl-md" />
          <span className="font-urdu leading-none transform -translate-y-0.5 font-bold text-gray-900 group-hover:text-[#1A73E8] transition-colors">
            ر
          </span>
        </div>
      </div>

      {/* Typographic Brandmark */}
      <div className="flex flex-col">
        <div className="flex items-baseline gap-2">
          <span className={`font-bold tracking-tight text-gray-900 ${isSm ? 'text-lg' : isLg ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'}`}>
            Rawaan
          </span>
          <span className={`font-urdu font-medium text-[#EA4335] ${isSm ? 'text-base' : isLg ? 'text-2xl' : 'text-lg sm:text-xl'}`}>
            رواں
          </span>
        </div>
        <div className="flex items-center gap-1.5 -mt-0.5">
          <span className="text-[10px] tracking-wider uppercase font-semibold text-gray-500 font-sans">
            Peshawar
          </span>
          <span className="w-1 h-1 rounded-full bg-[#1A73E8]" />
          <span className="text-[10px] font-urdu text-gray-400">پشاور</span>
        </div>
      </div>
    </div>
  );
};

/**
 * DevFest Multi-Color Rainbow Track Accent Ribbon
 */
export const DevFestRainbowTrack: React.FC<{ className?: string; height?: string }> = ({
  className = '',
  height = 'h-1'
}) => {
  return (
    <div
      className={`w-full ${height} ${className}`}
      style={{
        background: 'linear-gradient(90deg, #EA4335 0%, #FF6D00 20%, #FBBC04 40%, #0F9D58 60%, #1A73E8 80%, #9C27B0 100%)'
      }}
    />
  );
};

/**
 * Modern Geometric Divider with DevFest Dots
 */
export const JaliDivider: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`w-full flex items-center justify-center gap-3 py-3 select-none ${className}`}>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-[#EA4335]" />
        <span className="w-2 h-2 rounded-full bg-[#FBBC04]" />
        <span className="w-2 h-2 rounded-full bg-[#0F9D58]" />
        <span className="w-2 h-2 rounded-full bg-[#1A73E8]" />
      </div>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
    </div>
  );
};

/**
 * Cluster Visual Icons / Badges in DevFest Colors
 */
export const ClusterIcon: React.FC<{
  cluster: string;
  className?: string;
}> = ({ cluster, className = 'w-10 h-10' }) => {
  if (cluster.includes('Old City')) {
    return (
      <div className={`${className} rounded-xl bg-[#FEF7E0] text-[#B06000] border border-[#FBBC04]/30 flex items-center justify-center`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
          <path d="M3 21h18M5 21V7l7-4 7 4v14" />
          <path d="M9 10a3 3 0 0 1 6 0v4H9v-4z" />
          <path d="M8 18h8" />
        </svg>
      </div>
    );
  }
  if (cluster.includes('Saddar')) {
    return (
      <div className={`${className} rounded-xl bg-[#E8F0FE] text-[#1A73E8] border border-[#1A73E8]/30 flex items-center justify-center`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
          <path d="M4 21V10a8 8 0 0 1 16 0v11M2 21h20M9 21v-7a3 3 0 0 1 6 0v7" />
        </svg>
      </div>
    );
  }
  if (cluster.includes('University')) {
    return (
      <div className={`${className} rounded-xl bg-[#E8F0FE] text-[#1557B0] border border-[#1A73E8]/30 flex items-center justify-center`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
          <path d="M12 2v4M8 6h8l-4-4-4 4zM6 10h12v11H6zM10 14h4v7h-4z" />
        </svg>
      </div>
    );
  }
  if (cluster.includes('Hayatabad')) {
    return (
      <div className={`${className} rounded-xl bg-[#E6F4EA] text-[#0F9D58] border border-[#0F9D58]/30 flex items-center justify-center`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
          <path d="M12 22v-9M12 8a5 5 0 0 0-5-5c-2 0-3 1.5-3 3.5a5.5 5.5 0 0 0 8 4.5 5.5 5.5 0 0 0 8-4.5c0-2-1-3.5-3-3.5a5 5 0 0 0-5 5z" />
        </svg>
      </div>
    );
  }
  if (cluster.includes('Khyber')) {
    return (
      <div className={`${className} rounded-xl bg-[#F3E8FD] text-[#8E24AA] border border-[#8E24AA]/30 flex items-center justify-center`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
          <path d="M4 21V6h3v15M17 21V6h3v15M7 8h10M9 8a3 3 0 0 1 6 0" />
          <path d="M2 21h20M7 5l5-3 5 3" />
        </svg>
      </div>
    );
  }
  // Ring Road & Namak Mandi (Food / Gastronomy)
  return (
    <div className={`${className} rounded-xl bg-[#FCE8E6] text-[#EA4335] border border-[#EA4335]/30 flex items-center justify-center`}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4l3 3M4 12H2M22 12h-2M12 4V2M12 22v-2" />
      </svg>
    </div>
  );
};
