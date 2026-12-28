# Rawaan (رواں) — Finalized Design Language Guide

This document defines the frozen design language established and approved during Stage 3. Use this specification to ensure absolute visual, cultural, and functional consistency when refining the remaining screens (Explore, Plan, Results, Journey).

---

## 1. Color System: Luminous Light Canvas with DevFest Spectrum

Rawaan employs a **luminous, clean canvas** paired with thoughtful, authentic DevFest-inspired cultural accents. The interface avoids cold sterile blues, heavy SaaS gradients, dark mode defaults, and chaotic rainbow clashes.

### Canvas & Neutral Palette
- **Primary Canvas**: `#FAFAFA` (Soft warm white — luminous and gentle on eyes).
- **Card Surfaces**: `#FFFFFF` with subtle border `#E5E7EB` (`border-gray-200/80`).
- **Warm Architectural Tints**: `#FAF8F5` / `#FAF5EB` (Parchment & warm sand).
- **Primary Ink**: `#030712` / `#111827` (`text-gray-950` — high contrast, editorial clarity).
- **Secondary Ink**: `#4B5563` (`text-gray-600` — comfortable body text).
- **Subtle Metadata**: `#6B7280` (`text-gray-500`) / `#9CA3AF` (`text-gray-400`).

### DevFest-Inspired Cultural Accent Spectrum
| Color Name | Hex Code | Purpose & Cultural Association | Accent Tint Background |
|---|---|---|---|
| **Peshawar Azure** | `#1A73E8` | Primary actions, links, Zu BRT transit guidance, active states | `#E8F0FE` |
| **Peshawar Saffron / Ochre** | `#FBBC04` / `#D97706` / `#B45309` | Heritage havelis, antique woodwork, golden sunset hours | `#FEF7E0` |
| **Charsadda Crimson / Terracotta** | `#EA4335` | Dastarkhwan, spicy chapli kebabs, living bazaar hubs | `#FCE8E6` |
| **Khyber Emerald / Jade** | `#0F9D58` / `#34A853` | Gardens, hill panoramas, green cardamom tea, completed stops | `#E6F4EA` |

### The DevFest Top Spectrum Line
A continuous signature 2px or 2.5px gradient line anchors both the sticky navigation header and the footer:
```css
bg-gradient-to-r from-[#1A73E8] via-[#EA4335] via-[#FBBC04] to-[#0F9D58]
```

---

## 2. Typography Rules

### Display & Headlines
- **Font Family**: `Plus Jakarta Sans` (`font-sans`).
- **Headlines (H1, H2)**: Bold or Extra Bold with tight letter tracking (`tracking-tight text-gray-950 leading-[1.08]`).
- **Display Serif (`DM Serif Display`)**: Reserved strictly for high-impact editorial moments (32px+) where explicitly approved. Never applied globally to compact cards or standard headings.

### Card Headings & Interactive Elements
- **Card Titles (H3, H4)**: `font-sans text-xl font-bold tracking-tight text-gray-950`.
- **Subtitles & Badges**: Medium or Semibold `font-sans text-xs` or `text-sm`.

### Bilingual Cultural Script (Urdu & Pashto)
- **Font Family**: `Noto Nastaliq Urdu`, `Gulzar`, serif.
- **Styling**: Rendered in a quiet secondary gray (`text-gray-400` or `text-gray-500`), sitting harmoniously alongside English headings without overwhelming visual hierarchy.

---

## 3. Iconography & Visual Assets

### Vector Badges vs. OS Emojis
- **Strict Rule**: **Never use raw OS emojis** in production UI strips or badges. OS emojis (e.g. `🫖`, `🏛️`) render unpredictably across platforms and often display as broken glyph boxes on Windows.
- **Approved Pattern**: Curated Lucide vector icons enclosed inside DevFest-palette tint squares:
  - `Landmark` in `#FEF7E0` (2,500+ Years Heritage)
  - `Bus` in `#E8F0FE` (Zu BRT Connected)
  - `Coffee` in `#E6F4EA` (Qahwa & Teahouse Culture)
  - `MapPin` in `#FCE8E6` (Walled City Gates)

### Photography vs. Artwork Provenance
- **Authentic Landmark Photography**: Used for real Peshawar spots (Sethi House, Islamia College, Qissa Khwani Bazaar, Peshawar Museum, Mahabat Khan Mosque). Sourced from verified heritage archives with Creative Commons CC BY licensing.
- **Custom Cultural Illustrations**: Used for thematic mood representations and decorative compositions. Always rendered in WebP with genuine alpha transparency, labeled truthfully as original cultural interpretations rather than documentary photos.

---

## 4. Spacing, Layout & Micro-Interactions

### Layout Containers
- **Max Width**: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`.
- **Vertical Rhythm**: `space-y-16 sm:space-y-20 lg:space-y-24`.
- **Card Padding**: `p-4 sm:p-5` for category cards; `p-5 sm:p-6` for rich destination and itinerary cards.

### Micro-Interactions
- **Nav Links**: Active links display `#1A73E8` bottom indicator (`h-[2.5px] rounded-full`). Hovering animates smoothly via `scale-x-0` to `scale-x-100`.
- **Card Lifts**: Interactive cards lift gently on hover (`hover:-translate-y-1 hover:shadow-md`) with transition duration `300ms`.
- **Focus Rings**: Keyboard focus states use clear accessible rings (`focus-visible:ring-2 focus-visible:ring-[#1A73E8] focus-visible:outline-none`).

---

## 5. Copywriting & Tone of Voice

### Core Principles
1. **Warm, Welcoming & Human**: Write as an authentic, knowledgeable local companion rather than an AI chatbot or a corporate software dashboard.
2. **Zero Internal Engineering Jargon**:
   - **Forbidden**: *"Adaptive Replanning Engine"*, *"Deterministic constraint validation"*, *"Zero hallucinations"*, *"GDG Category 4"*, *"Vector Scale Retina"*.
   - **Approved**: *"Live Day Adaptation"*, *"Checks venue timings so you never arrive at closed gates"*, *"Authentic Local Timings"*, *"Transparent PKR Budgets"*.
3. **Peshawar Authenticity**: Accurately ground all transit (Zu BRT Stations, Malik Saad Shaheed, Saddar, University Road), heritage (Pinjrakari, Sethi Mohallah, Gor Khatri), and food (Shinwari karahi, Namak Mandi, cardamom qahwa, tandoor bread).
4. **Honest Operational Disclaimers**: Transparently state that prices and timings represent verified realistic models rather than claiming live satellite telemetry.
