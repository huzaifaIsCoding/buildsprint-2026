import React from 'react';

/**
 * Distinguished Editorial Logo for Rawaan (رواں)
 */
export const RawaanLogo: React.FC<{ className?: string; size?: 'sm' | 'md' | 'lg' }> = ({
  className = '',
  size = 'md'
}) => {
  const isSm = size === 'sm';
  const isLg = size === 'lg';

  return (
    <div className={`group flex items-center gap-3 select-none ${className}`}>
      {/* Cultural Seal with Handcrafted Terracotta & Wood Inlay Effect */}
      <div
        className={`relative ${
          isSm ? 'w-8 h-8 text-base rounded-lg' : isLg ? 'w-13 h-13 text-2xl rounded-2xl' : 'w-10 h-10 text-xl rounded-xl'
        } bg-gradient-to-br from-[#9F4522] via-[#C25E38] to-[#231712] flex items-center justify-center text-[#FAF5EB] font-serif shadow-sm border border-[#E8E0D2]/30 transition-transform duration-300 group-hover:scale-105`}
      >
        <span className="font-urdu leading-none transform -translate-y-0.5 font-bold">ر</span>
        <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
      </div>

      {/* Typographic Brandmark */}
      <div className="flex flex-col">
        <div className="flex items-baseline gap-1.5">
          <span className={`font-serif font-bold tracking-tight text-[#231712] ${isSm ? 'text-lg' : isLg ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'}`}>
            Rawaan
          </span>
          <span className={`font-urdu font-normal text-[#C25E38] ${isSm ? 'text-base' : isLg ? 'text-2xl' : 'text-lg sm:text-xl'}`}>
            رواں
          </span>
        </div>
        <span className="text-[10px] tracking-wider uppercase font-semibold text-[#8C3A1D] -mt-0.5 font-sans">
          Peshawar’s Living Guide
        </span>
      </div>
    </div>
  );
};

/**
 * Architectural Jali Geometric Pattern Divider
 */
export const JaliDivider: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`w-full flex items-center justify-center gap-3 py-3 select-none ${className}`}>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#E8E0D2] to-transparent" />
      <svg width="40" height="16" viewBox="0 0 40 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M20 0L26 8L20 16L14 8L20 0Z" fill="#C25E38" fillOpacity="0.8" />
        <path d="M7 3L12 8L7 13L2 8L7 3Z" stroke="#B45309" strokeWidth="1" fill="none" strokeOpacity="0.5" />
        <path d="M33 3L38 8L33 13L28 8L33 3Z" stroke="#B45309" strokeWidth="1" fill="none" strokeOpacity="0.5" />
        <circle cx="20" cy="8" r="1.5" fill="#FAF5EB" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#E8E0D2] to-transparent" />
    </div>
  );
};

/**
 * Bespoke Contemporary Cultural Editorial Hero Artwork
 * An architectural and cultural landscape of Peshawar:
 * - Carved Pinjrakari timber Jharokas of Sethi House
 * - Cunningham Clock Tower (Ghanta Ghar) of the Old City
 * - Red-brick domes of Islamia College
 * - Qissa Khwani beaten-brass samovar with rising cardamom tea steam
 * - Zu Peshawar BRT modern transit spine
 */
export const PeshawarSkylineHero: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`relative w-full overflow-hidden rounded-2xl md:rounded-3xl bg-gradient-to-b from-[#18110D] via-[#24150F] to-[#2E1810] text-[#FAF5EB] shadow-lg border border-[#3D251A]/60 ${className}`}>
      {/* Warm Ambient Dawn Glow */}
      <div className="absolute inset-0 bg-radial from-[#C25E38]/25 via-transparent to-black/70 pointer-events-none" />

      {/* Decorative Traditional Paper Header Border */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#C25E38]/80 to-transparent" />

      {/* SVG Art Canvas */}
      <svg
        viewBox="0 0 1200 460"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto object-cover transform translate-y-1"
        preserveAspectRatio="xMidYMax meet"
      >
        <defs>
          <linearGradient id="skyGrad" x1="600" y1="0" x2="600" y2="460" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#140D09" />
            <stop offset="35%" stopColor="#22130D" />
            <stop offset="70%" stopColor="#5A2414" />
            <stop offset="100%" stopColor="#9F4522" />
          </linearGradient>

          <linearGradient id="sunGlow" x1="680" y1="120" x2="680" y2="340" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.35" />
            <stop offset="60%" stopColor="#D97706" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#78350F" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="fortGrad" x1="600" y1="160" x2="600" y2="420" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3A1A11" />
            <stop offset="100%" stopColor="#180B07" />
          </linearGradient>

          <linearGradient id="brtGrad" x1="0" y1="410" x2="1200" y2="410" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#059669" stopOpacity="0.7" />
            <stop offset="50%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#047857" stopOpacity="0.7" />
          </linearGradient>

          <pattern id="jharokaWood" width="16" height="16" patternUnits="userSpaceOnUse">
            <rect width="16" height="16" fill="#1C110C" />
            <path d="M0 8H16M8 0V16" stroke="#4A2A1E" strokeWidth="1" />
            <circle cx="8" cy="8" r="1.8" fill="#B45309" fillOpacity="0.7" />
          </pattern>
        </defs>

        {/* Sky gradient background */}
        <rect width="1200" height="460" fill="url(#skyGrad)" />

        {/* Dawn Sun Aura behind Old City Towers */}
        <circle cx="680" cy="220" r="130" fill="url(#sunGlow)" />

        {/* Distant Hindu Kush & Khyber Hills Silhouette */}
        <path
          d="M0 290L100 250L200 280L320 220L440 260L560 200L700 240L840 190L980 250L1100 225L1200 280V460H0V290Z"
          fill="#1F0E08"
          fillOpacity="0.85"
        />

        {/* Bala Hissar Fortress Ramparts Silhouette */}
        <path
          d="M20 300H140V270H170V300H260V260H310V300H380V250H420V300H510V280H550V300H620V240H680V300H780V270H820V300H930V255H970V300H1180V460H20V300Z"
          fill="url(#fortGrad)"
        />

        {/* Cunningham Clock Tower (Ghanta Ghar) - Central Historic Monument */}
        <g id="ghantaGhar" transform="translate(680, 115)">
          {/* Spire & Finial */}
          <line x1="40" y1="0" x2="40" y2="40" stroke="#F59E0B" strokeWidth="2" />
          <polygon points="40,2 44,18 36,18" fill="#F59E0B" />
          {/* Cupola Dome */}
          <path d="M22 55C22 35 58 35 58 55H22Z" fill="#A74926" stroke="#D97706" strokeWidth="1.2" />
          {/* Upper Gallery Arches */}
          <rect x="24" y="55" width="32" height="25" fill="#4A1E13" stroke="#D97706" strokeWidth="1" />
          <path d="M28 75V62C28 59 34 59 34 62V75M46 75V62C46 59 52 59 52 62V75" stroke="#F59E0B" strokeWidth="1" />
          {/* Clock Stage */}
          <rect x="18" y="80" width="44" height="48" fill="#78350F" stroke="#231712" strokeWidth="1.5" />
          {/* Glowing Clock Face */}
          <circle cx="40" cy="104" r="14" fill="#FEF3C7" stroke="#92400e" strokeWidth="1.8" />
          {/* Clock Hands showing 10:10 */}
          <line x1="40" y1="104" x2="40" y2="94" stroke="#1C130E" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="40" y1="104" x2="48" y2="108" stroke="#1C130E" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="40" cy="104" r="2" fill="#C25E38" />
          {/* Tower Body & Mughal Brickwork */}
          <rect x="20" y="128" width="40" height="170" fill="#9F4522" stroke="#4A1E13" strokeWidth="1.5" />
          {/* Multi-tier arched lancet windows */}
          <path d="M34 165C34 150 46 150 46 165V180H34V165Z" fill="#1C110C" stroke="#D97706" strokeWidth="1" />
          <path d="M34 210C34 195 46 195 46 210V225H34V210Z" fill="#1C110C" stroke="#D97706" strokeWidth="1" />
          <path d="M34 255C34 240 46 240 46 255V270H34V255Z" fill="#1C110C" stroke="#D97706" strokeWidth="1" />
        </g>

        {/* Islamia College Brickwork Tower Silhouette on Right */}
        <g id="islamiaMinaret" transform="translate(940, 135)">
          <polygon points="25,5 30,30 20,30" fill="#F59E0B" />
          <path d="M12 45C12 28 38 28 38 45H12Z" fill="#C25E38" stroke="#D97706" strokeWidth="1" />
          <rect x="14" y="45" width="22" height="18" fill="#582414" />
          <rect x="10" y="63" width="30" height="220" fill="#89381C" stroke="#3D180C" strokeWidth="1" />
          <line x1="25" y1="63" x2="25" y2="283" stroke="#B45309" strokeWidth="0.75" strokeDasharray="3 3" />
        </g>

        {/* Sethi House Haveli with Carved Deodar Jharoka (Left Foreground) */}
        <g id="sethiHaveli" transform="translate(70, 110)">
          {/* Haveli Brick Structure */}
          <rect x="0" y="60" width="240" height="290" fill="#381910" stroke="#5C2D1F" strokeWidth="1.5" />
          {/* Decorative Cornice */}
          <rect x="-8" y="52" width="256" height="10" fill="#B45309" />
          <line x1="-8" y1="62" x2="248" y2="62" stroke="#F59E0B" strokeWidth="1" />

          {/* Master Wood-Carved Jharoka (Projecting Balcony) */}
          <g transform="translate(45, 90)">
            {/* Jharoka Overhang Roof */}
            <path d="M-6 0L156 0L144 -16L6 -16L-6 0Z" fill="#5C2D1F" stroke="#92400E" strokeWidth="1.5" />
            {/* Triple Arched Wooden Screen Frame */}
            <rect x="0" y="0" width="150" height="120" fill="url(#jharokaWood)" stroke="#92400E" strokeWidth="1.5" />
            {/* 3 Cusped Mughal / Central Asian Arches */}
            <path d="M12 95V35C12 20 48 20 48 35V95" stroke="#F59E0B" strokeWidth="1.8" fill="#1C110C" fillOpacity="0.8" />
            <path d="M57 95V35C57 20 93 20 93 35V95" stroke="#F59E0B" strokeWidth="1.8" fill="#1C110C" fillOpacity="0.8" />
            <path d="M102 95V35C102 20 138 20 138 35V95" stroke="#F59E0B" strokeWidth="1.8" fill="#1C110C" fillOpacity="0.8" />
            {/* Balcony Wooden Railing (Pinjrakari Latticework) */}
            <rect x="-2" y="95" width="154" height="25" fill="#492415" stroke="#B45309" strokeWidth="1.2" />
            <line x1="0" y1="107" x2="150" y2="107" stroke="#D97706" strokeWidth="1" />
            {/* Wooden Support Brackets underneath */}
            <polygon points="10,120 25,120 10,145" fill="#2E140B" />
            <polygon points="50,120 65,120 50,145" fill="#2E140B" />
            <polygon points="90,120 105,120 90,145" fill="#2E140B" />
            <polygon points="130,120 145,120 130,145" fill="#2E140B" />
          </g>
        </g>

        {/* Qissa Khwani Chai Khana Brass Samovar & Teacup (Foreground Right) */}
        <g id="samovar" transform="translate(1010, 240)">
          {/* Rising Steam Paths */}
          <path
            d="M30 40C20 20 40 10 32 -10C24 -30 42 -50 35 -70"
            stroke="#FEF3C7"
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.4"
            fill="none"
          />
          <path
            d="M45 40C55 20 35 10 48 -15C58 -35 40 -55 52 -75"
            stroke="#FEF3C7"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeOpacity="0.3"
            fill="none"
          />

          {/* Brass Samovar Body */}
          <circle cx="35" cy="50" r="5" fill="#F59E0B" />
          <path d="M18 68C18 55 52 55 52 68H18Z" fill="#D97706" stroke="#FEF3C7" strokeWidth="0.8" />
          <path
            d="M12 75C2 95 10 130 35 130C60 130 68 95 58 75H12Z"
            fill="#B45309"
            stroke="#F59E0B"
            strokeWidth="1.5"
          />
          <path d="M22 82C17 96 20 118 35 118" stroke="#FEF3C7" strokeWidth="1.2" strokeLinecap="round" fill="none" />
          <rect x="58" y="105" width="12" height="4" fill="#F59E0B" />
          <rect x="25" y="130" width="20" height="15" fill="#78350F" />
          <polygon points="18,145 52,145 45,155 25,155" fill="#92400E" />

          {/* Peshawari Qahwa (Green Tea) Glass & Cardamom */}
          <g transform="translate(75, 120)">
            <polygon points="0,0 18,0 15,28 3,28" fill="#F59E0B" fillOpacity="0.4" stroke="#FEF3C7" strokeWidth="1" />
            <polygon points="2,8 16,8 14,26 4,26" fill="#10B981" fillOpacity="0.75" />
            <ellipse cx="24" cy="26" rx="4" ry="2" fill="#047857" />
          </g>
        </g>

        {/* Lower Ground & Zu Peshawar BRT Corridor */}
        <g id="groundAndTransit" transform="translate(0, 395)">
          <rect x="0" y="0" width="1200" height="65" fill="#120805" />
          {/* Emerald Dedicated Transit Line */}
          <rect x="0" y="8" width="1200" height="3" fill="url(#brtGrad)" />

          {/* Modern Hybrid BRT Bus in Motion */}
          <g id="brtBus" transform="translate(490, 2)">
            <rect x="0" y="0" width="140" height="25" rx="3" fill="#059669" stroke="#34D399" strokeWidth="1" />
            <rect x="10" y="4" width="22" height="13" rx="2" fill="#A7F3D0" fillOpacity="0.9" />
            <rect x="36" y="4" width="22" height="13" rx="2" fill="#A7F3D0" fillOpacity="0.9" />
            <rect x="62" y="4" width="22" height="13" rx="2" fill="#A7F3D0" fillOpacity="0.9" />
            <rect x="88" y="4" width="22" height="13" rx="2" fill="#A7F3D0" fillOpacity="0.9" />
            <rect x="114" y="4" width="20" height="13" rx="2" fill="#A7F3D0" fillOpacity="0.9" />
            <circle cx="28" cy="25" r="5" fill="#1F2937" stroke="#9CA3AF" strokeWidth="1.5" />
            <circle cx="112" cy="25" r="5" fill="#1F2937" stroke="#9CA3AF" strokeWidth="1.5" />
            <polygon points="140,8 185,0 185,25 140,17" fill="#FDE047" fillOpacity="0.2" />
          </g>
        </g>
      </svg>
    </div>
  );
};

/**
 * Cluster Visual Icons / Badges
 */
export const ClusterIcon: React.FC<{
  cluster: string;
  className?: string;
}> = ({ cluster, className = 'w-10 h-10' }) => {
  if (cluster.includes('Old City')) {
    return (
      <div className={`${className} rounded-lg bg-[#C25E38]/10 text-[#C25E38] flex items-center justify-center`}>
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
      <div className={`${className} rounded-lg bg-[#B45309]/10 text-[#B45309] flex items-center justify-center`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
          <path d="M4 21V10a8 8 0 0 1 16 0v11M2 21h20M9 21v-7a3 3 0 0 1 6 0v7" />
        </svg>
      </div>
    );
  }
  if (cluster.includes('University')) {
    return (
      <div className={`${className} rounded-lg bg-[#78350F]/10 text-[#78350F] flex items-center justify-center`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
          <path d="M12 2v4M8 6h8l-4-4-4 4zM6 10h12v11H6zM10 14h4v7h-4z" />
        </svg>
      </div>
    );
  }
  if (cluster.includes('Hayatabad')) {
    return (
      <div className={`${className} rounded-lg bg-[#059669]/10 text-[#059669] flex items-center justify-center`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
          <path d="M12 22v-9M12 8a5 5 0 0 0-5-5c-2 0-3 1.5-3 3.5a5.5 5.5 0 0 0 8 4.5 5.5 5.5 0 0 0 8-4.5c0-2-1-3.5-3-3.5a5 5 0 0 0-5 5z" />
        </svg>
      </div>
    );
  }
  if (cluster.includes('Khyber')) {
    return (
      <div className={`${className} rounded-lg bg-[#4B5563]/10 text-[#374151] flex items-center justify-center`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
          <path d="M4 21V6h3v15M17 21V6h3v15M7 8h10M9 8a3 3 0 0 1 6 0" />
          <path d="M2 21h20M7 5l5-3 5 3" />
        </svg>
      </div>
    );
  }
  return (
    <div className={`${className} rounded-lg bg-[#C25E38]/10 text-[#C25E38] flex items-center justify-center`}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4l3 3M4 12H2M22 12h-2M12 4V2M12 22v-2" />
      </svg>
    </div>
  );
};
