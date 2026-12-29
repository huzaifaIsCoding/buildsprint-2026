import React from 'react';

/**
 * Official Rawaan (رواں) Brandmark Logo
 * Features the signature architectural gateway arch symbol, contemporary "Rawaan" typography,
 * Google/DevFest color spectrum pills (blue, green, yellow, red), and Urdu calligraphy "رواں" with golden calligraphic swoosh.
 * Renders with a transparent background, crisp SVG/WebP/PNG fidelity, and responsive scaling.
 */
export const RawaanBrandmark: React.FC<{ className?: string; size?: 'sm' | 'md' | 'lg' }> = ({
  className = '',
  size = 'md'
}) => {
  const heightClass =
    size === 'sm'
      ? 'h-6 sm:h-7'
      : size === 'lg'
      ? 'h-11 sm:h-13'
      : 'h-8 sm:h-9 lg:h-10';

  return (
    <div className={`flex items-center select-none ${className}`}>
      <picture className="inline-block">
        <source srcSet="/assets/rawaan/logo/rawaan-logo.webp" type="image/webp" />
        <img
          src="/assets/rawaan/logo/rawaan-logo.png"
          alt="Rawaan (رواں) — Cultural Companion for Peshawar"
          className={`${heightClass} w-auto max-w-none object-contain drop-shadow-2xs transition-transform duration-200 hover:scale-[1.02]`}
          width={872}
          height={246}
          loading="eager"
          decoding="async"
        />
      </picture>
    </div>
  );
};

/**
 * Official Rawaan (رواں) Standalone Architectural Gateway Symbol
 * Used for standalone app icon, favicons, and compact visual emblems.
 */
export const RawaanSymbol: React.FC<{ className?: string; size?: 'sm' | 'md' | 'lg' }> = ({
  className = '',
  size = 'md'
}) => {
  const sizeClass =
    size === 'sm' ? 'w-6 h-6' : size === 'lg' ? 'w-12 h-12' : 'w-8 h-8 sm:w-9 sm:h-9';

  return (
    <div className={`flex items-center justify-center select-none ${className}`}>
      <picture className="inline-block">
        <source srcSet="/assets/rawaan/logo/rawaan-symbol.webp" type="image/webp" />
        <img
          src="/assets/rawaan/logo/rawaan-symbol.png"
          alt="Rawaan Gateway Symbol"
          className={`${sizeClass} object-contain drop-shadow-2xs`}
          width={512}
          height={512}
          loading="eager"
          decoding="async"
        />
      </picture>
    </div>
  );
};

/**
 * Alias for RawaanBrandmark for backward compatibility
 */
export const RawaanLogo: React.FC<{ className?: string; size?: 'sm' | 'md' | 'lg' }> = RawaanBrandmark;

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
