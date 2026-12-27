import React from 'react';

/**
 * Editorial Logo for Rawaan (رواں)
 */
export const RawaanLogo: React.FC<{ className?: string; size?: 'sm' | 'md' | 'lg' }> = ({
  className = '',
  size = 'md'
}) => {
  const dims = size === 'sm' ? 'w-8 h-8 text-base' : size === 'lg' ? 'w-14 h-14 text-2xl' : 'w-10 h-10 text-xl';
  return (
    <div className={`relative flex items-center gap-3 ${className}`}>
      <div
        className={`${dims} rounded-xl bg-gradient-to-br from-[#9F4522] via-[#C25E38] to-[#78350F] flex items-center justify-center text-[#FBF8F3] font-serif font-bold shadow-md ring-1 ring-[#E7DECE]/40 select-none`}
      >
        <span className="font-urdu transform -translate-y-0.5">ر</span>
      </div>
      <div>
        <div className="flex items-center gap-1.5">
          <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#231712]">
            Rawaan
          </span>
          <span className="font-urdu text-lg sm:text-xl font-bold text-[#C25E38]">
            رواں
          </span>
        </div>
        <p className="text-[10px] tracking-widest uppercase font-semibold text-[#89381C]/90 -mt-1 font-sans">
          Peshawar in Motion
        </p>
      </div>
    </div>
  );
};

/**
 * Architectural Jali Geometric Pattern Divider
 */
export const JaliDivider: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`w-full flex items-center justify-center gap-3 py-4 select-none ${className}`}>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#E7DECE] to-transparent" />
      <svg width="48" height="18" viewBox="0 0 48 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 0L30 9L24 18L18 9L24 0Z" fill="#C25E38" fillOpacity="0.85" />
        <path d="M10 4L15 9L10 14L5 9L10 4Z" stroke="#B45309" strokeWidth="1" fill="none" strokeOpacity="0.6" />
        <path d="M38 4L43 9L38 14L33 9L38 4Z" stroke="#B45309" strokeWidth="1" fill="none" strokeOpacity="0.6" />
        <circle cx="24" cy="9" r="1.5" fill="#FBF8F3" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#E7DECE] to-transparent" />
    </div>
  );
};

/**
 * Bespoke Peshawar Skyline & Cultural Hero Illustration
 * Capturing:
 * 1. Sethi House intricate carved timber Jharoka (balcony)
 * 2. Cunningham Clock Tower (Ghanta Ghar)
 * 3. Bala Hissar Fort silhouette
 * 4. Qissa Khwani steam rising from authentic brass tea samovar
 * 5. Modern Zu Peshawar BRT transit line
 * 6. Warm terracotta, saffron, deodar wood, and lapis palette
 */
export const PeshawarSkylineHero: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`relative w-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#1C130E] via-[#2A1811] to-[#3B1F16] text-[#FBF8F3] shadow-xl border border-[#492215]/50 ${className}`}>
      {/* Background Atmosphere & Stars/Glow */}
      <div className="absolute inset-0 bg-radial from-[#C25E38]/20 via-transparent to-black/60 pointer-events-none" />

      {/* SVG Canvas */}
      <svg
        viewBox="0 0 1200 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto object-cover transform translate-y-2"
        preserveAspectRatio="xMidYMax meet"
      >
        <defs>
          <linearGradient id="skyGrad" x1="600" y1="0" x2="600" y2="480" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#170E0A" />
            <stop offset="40%" stopColor="#2D1711" />
            <stop offset="75%" stopColor="#6C2E19" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>

          <linearGradient id="sunGlow" x1="600" y1="120" x2="600" y2="340" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#D97706" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#78350F" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="fortGrad" x1="600" y1="160" x2="600" y2="440" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3F1D14" />
            <stop offset="100%" stopColor="#1C0D08" />
          </linearGradient>

          <linearGradient id="brtGrad" x1="0" y1="430" x2="1200" y2="430" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#059669" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#047857" stopOpacity="0.8" />
          </linearGradient>

          <pattern id="jharokaWood" width="16" height="16" patternUnits="userSpaceOnUse">
            <rect width="16" height="16" fill="#1C110C" />
            <path d="M0 8H16M8 0V16" stroke="#4A2A1E" strokeWidth="1" />
            <circle cx="8" cy="8" r="2" fill="#B45309" fillOpacity="0.7" />
          </pattern>
        </defs>

        {/* Sky gradient background */}
        <rect width="1200" height="480" fill="url(#skyGrad)" />

        {/* Subtle Dawn / Dusk Sun Horizon */}
        <circle cx="680" cy="240" r="140" fill="url(#sunGlow)" />

        {/* Distant Hindu Kush & Khyber Hills Silhouette */}
        <path
          d="M0 310L90 270L190 295L310 240L420 280L540 220L680 260L820 210L960 270L1080 245L1200 300V480H0V310Z"
          fill="#25120C"
          fillOpacity="0.8"
        />

        {/* Bala Hissar Fortress Ramparts Silhouette */}
        <path
          d="M20 320H140V290H170V320H260V280H310V320H380V270H420V320H510V300H550V320H620V260H680V320H780V290H820V320H930V275H970V320H1180V480H20V320Z"
          fill="url(#fortGrad)"
        />

        {/* Cunningham Clock Tower (Ghanta Ghar) - Central Historic Monument */}
        <g id="ghantaGhar" transform="translate(680, 140)">
          {/* Spire & Finial */}
          <line x1="40" y1="0" x2="40" y2="40" stroke="#F59E0B" strokeWidth="2.5" />
          <polygon points="40,2 45,18 35,18" fill="#F59E0B" />
          {/* Cupola Dome */}
          <path d="M22 55C22 35 58 35 58 55H22Z" fill="#A74926" stroke="#D97706" strokeWidth="1.5" />
          {/* Upper Gallery Arches */}
          <rect x="24" y="55" width="32" height="25" fill="#4A1E13" stroke="#D97706" strokeWidth="1" />
          <path d="M28 75V62C28 59 34 59 34 62V75M46 75V62C46 59 52 59 52 62V75" stroke="#F59E0B" strokeWidth="1" />
          {/* Clock Stage */}
          <rect x="18" y="80" width="44" height="48" fill="#78350F" stroke="#231712" strokeWidth="2" />
          {/* Glowing Clock Face */}
          <circle cx="40" cy="104" r="14" fill="#FEF3C7" stroke="#92400e" strokeWidth="2" />
          {/* Clock Hands showing 10:10 */}
          <line x1="40" y1="104" x2="40" y2="94" stroke="#1C130E" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="40" y1="104" x2="48" y2="108" stroke="#1C130E" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="40" cy="104" r="2" fill="#C25E38" />
          {/* Tower Body & Mughal Brickwork */}
          <rect x="20" y="128" width="40" height="150" fill="#9F4522" stroke="#4A1E13" strokeWidth="1.5" />
          {/* Multi-tier arched lancet windows */}
          <path d="M34 165C34 150 46 150 46 165V180H34V165Z" fill="#1C110C" stroke="#D97706" strokeWidth="1" />
          <path d="M34 210C34 195 46 195 46 210V225H34V210Z" fill="#1C110C" stroke="#D97706" strokeWidth="1" />
          <path d="M34 255C34 240 46 240 46 255V270H34V255Z" fill="#1C110C" stroke="#D97706" strokeWidth="1" />
        </g>

        {/* Islamia College Brickwork Tower Silhouette on Right */}
        <g id="islamiaMinaret" transform="translate(940, 160)">
          <polygon points="25,5 30,30 20,30" fill="#F59E0B" />
          <path d="M12 45C12 28 38 28 38 45H12Z" fill="#C25E38" stroke="#D97706" strokeWidth="1" />
          <rect x="14" y="45" width="22" height="18" fill="#582414" />
          <rect x="10" y="63" width="30" height="200" fill="#89381C" stroke="#3D180C" strokeWidth="1" />
          <line x1="25" y1="63" x2="25" y2="263" stroke="#B45309" strokeWidth="0.75" strokeDasharray="3 3" />
        </g>

        {/* Sethi House Haveli with Carved Deodar Jharoka (Left Foreground) */}
        <g id="sethiHaveli" transform="translate(80, 130)">
          {/* Haveli Brick Structure */}
          <rect x="0" y="60" width="240" height="270" fill="#381910" stroke="#5C2D1F" strokeWidth="2" />
          {/* Decorative Cornice */}
          <rect x="-8" y="52" width="256" height="10" fill="#B45309" />
          <line x1="-8" y1="62" x2="248" y2="62" stroke="#F59E0B" strokeWidth="1" />

          {/* Master Wood-Carved Jharoka (Projecting Balcony) */}
          <g transform="translate(45, 90)">
            {/* Jharoka Overhang Roof */}
            <path d="M-6 0L156 0L144 -16L6 -16L-6 0Z" fill="#5C2D1F" stroke="#92400E" strokeWidth="1.5" />
            {/* Triple Arched Wooden Screen Frame */}
            <rect x="0" y="0" width="150" height="120" fill="url(#jharokaWood)" stroke="#92400E" strokeWidth="2" />
            {/* 3 Cusped Mughal / Central Asian Arches */}
            <path d="M12 95V35C12 20 48 20 48 35V95" stroke="#F59E0B" strokeWidth="2" fill="#1C110C" fillOpacity="0.8" />
            <path d="M57 95V35C57 20 93 20 93 35V95" stroke="#F59E0B" strokeWidth="2" fill="#1C110C" fillOpacity="0.8" />
            <path d="M102 95V35C102 20 138 20 138 35V95" stroke="#F59E0B" strokeWidth="2" fill="#1C110C" fillOpacity="0.8" />
            {/* Balcony Wooden Railing (Pinjrakari Latticework) */}
            <rect x="-2" y="95" width="154" height="25" fill="#492415" stroke="#B45309" strokeWidth="1.5" />
            <line x1="0" y1="107" x2="150" y2="107" stroke="#D97706" strokeWidth="1" />
            {/* Wooden Support Brackets (Todal) underneath */}
            <polygon points="10,120 25,120 10,145" fill="#2E140B" />
            <polygon points="50,120 65,120 50,145" fill="#2E140B" />
            <polygon points="90,120 105,120 90,145" fill="#2E140B" />
            <polygon points="130,120 145,120 130,145" fill="#2E140B" />
          </g>
        </g>

        {/* Qissa Khwani Chai Khana Brass Samovar & Teacup (Foreground Right) */}
        <g id="samovar" transform="translate(1010, 260)">
          {/* Subtle Rising Steam Paths */}
          <path
            d="M30 40C20 20 40 10 32 -10C24 -30 42 -50 35 -70"
            stroke="#FEF3C7"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeOpacity="0.4"
            fill="none"
          />
          <path
            d="M45 40C55 20 35 10 48 -15C58 -35 40 -55 52 -75"
            stroke="#FEF3C7"
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.3"
            fill="none"
          />
          <path
            d="M15 45C22 28 8 15 18 -5"
            stroke="#FEF3C7"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeOpacity="0.25"
            fill="none"
          />

          {/* Brass Samovar Body */}
          {/* Top Knob */}
          <circle cx="35" cy="50" r="5" fill="#F59E0B" />
          {/* Samovar Dome Lid */}
          <path d="M18 68C18 55 52 55 52 68H18Z" fill="#D97706" stroke="#FEF3C7" strokeWidth="0.8" />
          {/* Bulbous Belly (Ornate beaten brass) */}
          <path
            d="M12 75C2 95 10 130 35 130C60 130 68 95 58 75H12Z"
            fill="#B45309"
            stroke="#F59E0B"
            strokeWidth="1.5"
          />
          {/* Brass Highlights */}
          <path d="M22 82C17 96 20 118 35 118" stroke="#FEF3C7" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          {/* Samovar Spigot Tap */}
          <rect x="58" y="105" width="12" height="4" fill="#F59E0B" />
          <polygon points="68,103 72,103 70,114" fill="#D97706" />
          {/* Samovar Base & Feet */}
          <rect x="25" y="130" width="20" height="15" fill="#78350F" />
          <polygon points="18,145 52,145 45,155 25,155" fill="#92400E" />

          {/* Small Peshawari Qahwa (Green Tea) Glass & Cardamom Pod */}
          <g transform="translate(75, 120)">
            <polygon points="0,0 18,0 15,28 3,28" fill="#F59E0B" fillOpacity="0.4" stroke="#FEF3C7" strokeWidth="1" />
            <polygon points="2,8 16,8 14,26 4,26" fill="#10B981" fillOpacity="0.75" />
            <ellipse cx="24" cy="26" rx="4" ry="2" fill="#047857" />
          </g>
        </g>

        {/* Lower Ground & Zu Peshawar BRT Corridor */}
        <g id="groundAndTransit" transform="translate(0, 410)">
          {/* Ground Base / Street Pavement */}
          <rect x="0" y="0" width="1200" height="70" fill="#140A07" />
          {/* Zu Peshawar BRT Dedicated Busway Strip */}
          <rect x="0" y="10" width="1200" height="4" fill="url(#brtGrad)" />
          <text x="36" y="26" fill="#34D399" fontSize="9" fontWeight="700" letterSpacing="2" fontFamily="sans-serif">
            ZU PESHAWAR BRT CORRIDOR (CHAMKANI — KARKHANO)
          </text>

          {/* Sleek Modern Hybrid BRT Bus in Motion */}
          <g id="brtBus" transform="translate(480, 2)">
            {/* Bus Body */}
            <rect x="0" y="0" width="140" height="26" rx="4" fill="#059669" stroke="#34D399" strokeWidth="1" />
            {/* Front windshield & Side windows */}
            <rect x="10" y="4" width="22" height="14" rx="2" fill="#A7F3D0" fillOpacity="0.9" />
            <rect x="36" y="4" width="22" height="14" rx="2" fill="#A7F3D0" fillOpacity="0.9" />
            <rect x="62" y="4" width="22" height="14" rx="2" fill="#A7F3D0" fillOpacity="0.9" />
            <rect x="88" y="4" width="22" height="14" rx="2" fill="#A7F3D0" fillOpacity="0.9" />
            <rect x="114" y="4" width="20" height="14" rx="2" fill="#A7F3D0" fillOpacity="0.9" />
            {/* Wheels */}
            <circle cx="28" cy="26" r="6" fill="#1F2937" stroke="#9CA3AF" strokeWidth="2" />
            <circle cx="112" cy="26" r="6" fill="#1F2937" stroke="#9CA3AF" strokeWidth="2" />
            {/* Headlights beam */}
            <polygon points="140,8 190,0 190,26 140,18" fill="#FDE047" fillOpacity="0.25" />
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
    // Sethi Haveli & Jharoka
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
    // Peshawar Museum Arches
    return (
      <div className={`${className} rounded-lg bg-[#B45309]/10 text-[#B45309] flex items-center justify-center`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
          <path d="M4 21V10a8 8 0 0 1 16 0v11M2 21h20M9 21v-7a3 3 0 0 1 6 0v7" />
        </svg>
      </div>
    );
  }
  if (cluster.includes('University')) {
    // Islamia College Dome & Tower
    return (
      <div className={`${className} rounded-lg bg-[#78350F]/10 text-[#78350F] flex items-center justify-center`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
          <path d="M12 2v4M8 6h8l-4-4-4 4zM6 10h12v11H6zM10 14h4v7h-4z" />
        </svg>
      </div>
    );
  }
  if (cluster.includes('Hayatabad')) {
    // Tatara Park & Garden
    return (
      <div className={`${className} rounded-lg bg-[#059669]/10 text-[#059669] flex items-center justify-center`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
          <path d="M12 22v-9M12 8a5 5 0 0 0-5-5c-2 0-3 1.5-3 3.5a5.5 5.5 0 0 0 8 4.5 5.5 5.5 0 0 0 8-4.5c0-2-1-3.5-3-3.5a5 5 0 0 0-5 5z" />
        </svg>
      </div>
    );
  }
  if (cluster.includes('Khyber')) {
    // Bab-e-Khyber Stone Gate
    return (
      <div className={`${className} rounded-lg bg-[#4B5563]/10 text-[#374151] flex items-center justify-center`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
          <path d="M4 21V6h3v15M17 21V6h3v15M7 8h10M9 8a3 3 0 0 1 6 0" />
          <path d="M2 21h20M7 5l5-3 5 3" />
        </svg>
      </div>
    );
  }
  // Ring Road / Food Street (Karahi / Charcoal)
  return (
    <div className={`${className} rounded-lg bg-[#DC2626]/10 text-[#DC2626] flex items-center justify-center`}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4l3 3M4 12H2M22 12h-2M12 4V2M12 22v-2" />
      </svg>
    </div>
  );
};
