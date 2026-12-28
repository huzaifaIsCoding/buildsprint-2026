# Technical Architecture: Rawaan

## 1. Architecture Overview

Rawaan is architected as a lightweight, performant TypeScript monorepo designed for rapid local development and stateless Google Cloud Run deployment.

```
┌────────────────────────────────────────────────────────┐
│                   React 19 Frontend                    │
│      (Vite, Tailwind CSS, Lucide Icons, Canvas)        │
│                                                        │
│   Routes:                                              │
│   /           -> Home (Cultural Storytelling & Value)  │
│   /explore    -> Experience Discovery & Filters        │
│   /plan       -> Intent & Constraint Questionnaire     │
│   /results    -> Side-by-side Itinerary Comparison     │
│   /journey    -> Active Timeline, Tracker & Replanning │
└──────────────────────────┬─────────────────────────────┘
                           │ REST / JSON
┌──────────────────────────▼─────────────────────────────┐
│                  Express Node.js API                   │
│   Routes:                                              │
│   GET  /api/health                                     │
│   GET  /api/experiences (filter, tags, search)         │
│   GET  /api/places/registry & /api/places/:id          │
│   GET  /api/weather (Open-Meteo live Peshawar forecast)│
│   GET  /api/transit/stations & /api/transit/calculate  │
│   POST /api/plan (generate dual itineraries)           │
│   POST /api/replan (adaptive journey disruption)       │
│   POST /api/test/primary-scenario (verification suite) │
├────────────────────────────────────────────────────────┤
│             Deterministic Validation Engine            │
│   - Budget ceiling verification (exact group PKR math) │
│   - Opening hours & Friday Jummah break collision check│
│   - Route sequencing & calculated transit duration     │
│   - Accessibility constraint enforcement               │
│   - Promotional offer eligibility on planned visit date│
├────────────────────────────────────────────────────────┤
│     Gemini Agent Platform Layer (@google/genai)        │
│   - Model: gemini-2.5-flash                            │
│   - Auth: Application Default Credentials (ADC) /      │
│           Vertex AI on Google Cloud (Location: global) │
│   - Structured Tool Declarations:                      │
│       * discoverExperiences(category, area, cost, etc.)│
│       * checkVenueAvailability(id, time, day, duration)│
│       * validateOfferSavings(id, grossCost, time, day) │
│       * calculateTransitRoute(originId, destId, etc.)  │
└──────────────────────────┬─────────────────────────────┘
                           │
┌──────────────────────────▼─────────────────────────────┐
│          Curated Local Dataset (Peshawar)              │
│   32 authentic venues across 6 geographic clusters:    │
│   Old City / Saddar / University / Hayatabad /         │
│   Khyber Pass Corridor / Ring Road                     │
│   10 Zu Peshawar BRT stations with accessibility       │
└────────────────────────────────────────────────────────┘
```

## 2. API Contract & Core Data Models

### Planning Request (`POST /api/plan`)
```typescript
export interface PlanRequest {
  groupProfile: {
    adults: number;
    children: number;
    seniors: number;
    mobilityConstraint: boolean;
    interests: ('heritage' | 'food' | 'craft' | 'nature' | 'social' | 'recreation' | 'business')[];
    budgetLimitPKR: number;
    startTime: string; // "10:00"
    endTime: string;   // "18:00"
    dayOfWeek: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
    plannedVisitDate?: string; // ISO format e.g. "2026-12-28"
  };
  preferredTheme?: 'heritage' | 'food' | 'balanced';
  allowBrt?: boolean;
  mustIncludeExperienceId?: string; // Anchors itinerary around a specific landmark chosen from Explore ("Add to My Day")
}
```

### Planning Response (`PlanResponse`)
```typescript
export type AiEngineType = 'gemini-vertex' | 'mixed-gemini-deterministic' | 'deterministic-fallback';

export interface AiAttribution {
  engine: AiEngineType;
  model: string;
  liveIntegration: boolean;
  credentialsDetected: boolean;
  statusMessage: string;
  geminiCallSucceeded?: boolean;
  geminiSuggestionsUsed?: boolean;
}

export interface PlanResponse {
  success: boolean;
  options: Itinerary[];
  toolActivitySummary: string[];
  aiAttribution: AiAttribution;
  validationReport: {
    allStopsVerified: boolean;
    budgetAdhered: boolean;
    openingHoursChecked: boolean;
    accessibilityPassed: boolean;
  };
  message?: string;
}
```

### Active Journey Session (`JourneySession`)
```typescript
export interface JourneySession {
  sessionId: string;           // Unique immutable identifier per journey instance (session_${itineraryId}_${timestamp}_${random})
  itinerary: Itinerary;         // Active curated or adaptively revised itinerary
  currentStopIndex: number;     // Active stop index (0-indexed)
  actualSpentSoFar: number;     // Accumulated PKR spend from completed stops (immutable across replans)
  startedAt: number;            // Timestamp when journey was initiated
}
```

### Adaptive Replanning Request (`POST /api/replan`)
```typescript
export interface ReplanRequest {
  originalItinerary: Itinerary;
  groupProfile: GroupProfile;
  disruption: {
    type: 'rain' | 'venue_closure' | 'expired_offer' | 'traffic_congestion' | 'combined_rain_and_closure';
    description: string;
    affectedStopNumber?: number;
    affectedExperienceId?: string;
    affectedStopNumbers?: number[];
    affectedExperienceIds?: string[];
    currentStopNumber: number;
    actualSpentSoFarPKR: number;
    currentTime: string;
  };
}
```

### Adaptive Replanning Response (`ReplanResponse`)
```typescript
export interface ReplanResponse {
  success: boolean;
  originalItineraryId: string;
  revisedItinerary?: Itinerary;
  disruptionSummary: {
    disruptionType: DisruptionType;
    trigger: string;
    whyChanged: string;
    changesSummary: string[];
    costImpactPKR: number;
    timeImpactMinutes: number;
  };
  requiresUserApproval: boolean;
  userPrompt: string;
  toolActivitySummary: string[];
  aiAttribution: AiAttribution;
  message?: string;
}
```

## 3. Revised Budget Calculation Formula in Adaptive Replanning
When disruptions occur, actual spent money is immutable:
$$\text{Revised Total Cost} = \text{Actual Completed Spending} + \sum_{\text{upcoming stops}} \text{Net Activity Cost} + \sum_{\text{upcoming stops}} \text{Transit Fare}$$

If $\text{Revised Total Cost} > \text{Budget Limit}$, the replanner strictly rejects the proposal (`success: false`) and alerts the traveler rather than returning a plan that violates constraints.

## 4. Calculated Transit Timelines
Transit is dynamically estimated between stops using the Zu Peshawar BRT model or door-to-door ride-hailing:
$$\text{Arrival Time}_{\text{Stop } i} = \text{Departure Time}_{\text{Stop } i-1} + \text{Transit Duration}(\text{Stop } i-1 \rightarrow \text{Stop } i)$$

## 5. Google Cloud Server-Side Agent Platform Authentication
- Authenticates with official `@google/genai` SDK using `vertexai: true`.
- Project resolved from `GOOGLE_CLOUD_PROJECT`.
- Location configured to `global` (`GOOGLE_CLOUD_LOCATION=global`).
- Credentials provided ambiently via Google Cloud Application Default Credentials (ADC) or `GOOGLE_APPLICATION_CREDENTIALS`.
- No client-side or developer API-key fallback.

## 6. Independent Development-Time Image Generation Architecture (Stage 3A)
To establish an autonomous creative direction workflow without dependency on rate-limited chat subagents:
- **Model Migration & Lifecycle Corrections:**
  - Legacy Imagen 3 endpoints (`imagen-3.0-generate-002` and `imagen-3.0-fast-generate-001`) were retired on June 30, 2026.
  - `gemini-2.5-flash` is a text/multimodal input model that supports image input, **not image output**, and was retired on October 20, 2026.
  - `gemini-2.5-flash-image` (*Nano Banana*) is a valid image-generation model supporting both global and `us-central1` locations.
  - **Active GA Image Generation Model:** `gemini-3.1-flash-image` (*Nano Banana 2*), generally available on Vertex AI (`global`, `us`, `eu`).
  - **Pricing Architecture:** Output pricing scales by target resolution: 1K resolution (~1 MP, default) consumes 1,120 tokens (~$0.067/image), adhering strictly to the <$0.10 per image ceiling.
- **SDK Method & Structure:**
  - Invoked via `ai.models.generateContent({ model: 'gemini-3.1-flash-image', contents: prompt, config: { responseModalities: [Modality.TEXT, Modality.IMAGE], imageConfig: { aspectRatio: '16:9' } } })`.
  - Image data extracted from `candidate.content.parts[].inlineData.data` as base64 bytes.
  - Strict pre-write validation: validates `image/*` MIME type and verifies binary file signature (PNG `\x89PNG\r\n\x1a\n`, JPEG `FF D8 FF`, or WebP `RIFF....WEBP`).
- **Region & Endpoint:** `global` (`https://global-aiplatform.googleapis.com/`).
- **Decoupled Execution:** Standalone utility ([`scripts/generate-artwork.ts`](file:///d:/Projects/BuildSprint-2026/Rawaan/scripts/generate-artwork.ts)) invoked via `npx tsx` / `npm run art:preview` / `npm run art:generate`.
- **Target Assets:** High-resolution 16:9 editorial assets written directly to `client/public/assets/`:
  - `namak-mandi.png` (Culinary heritage)
  - `sethi-house.png` (Architectural timber craft)
  - `bazaar-craft.png` (Ancient copper & brass artisanship)
  - `zu-transit.png` (Contemporary Peshawar in motion)
- **Zero Production Footprint:** The script is strictly a development-time tool; no generation logic or credentials are ever included in the production client bundle or Express server.
- **Dual ADC Utility:** The Application Default Credentials (ADC) established for image generation automatically empower the Stage 4 live Gemini Agent Platform integration.

## 7. Contemporary Cultural Editorial Visual System (Stage 3 Redesign)
- **Aesthetic Philosophy:** Inspired by award-winning editorial publications and traditional Pakistani craftsmanship, the visual identity rejects generic SaaS card templates and sterile dashboards in favor of warm, paper-textured cultural storytelling.
- **Color Architecture:**
  - Terracotta (`#C25E38`): Primary cultural action and highlight accent.
  - Aged Copper / Amber (`#B45309`, `#F59E0B`): Secondary crafts and price emphasis.
  - Deep Walnut (`#231712`): High-contrast editorial typography.
  - Warm Cream & Parchment (`#FBF8F3`, `#FAF5EB`): Tactile paper deckle background with subtle noise grain overlay.
- **Typography Matrix:**
  - Headlines: *DM Serif Display* — stately editorial elegance.
  - Body & Metadata: *Plus Jakarta Sans* — clean modern readability.
  - Cultural Branding & Urdu Subtitles: *Amiri* — authentic Nastaliq/Naskh calligraphy for bilingual grounding.
- **Authentic Photographic Assets:**
  - Curated 11 high-resolution photography assets stored in `client/public/assets/images/`.
  - Full licenses (Wikimedia Commons CC BY-SA 4.0 / 3.0 and Unsplash Commercial License), author attributions, and historical provenance documented in `docs/ASSETS_CREDITS.md`.
- **Navigation & Deep Linking Architecture:**
  - Client utilizes HTML5 native `history.pushState` and `popstate` synchronization without bulky third-party router overhead.
  - Full deep linking and browser refresh support for `/`, `/explore`, `/plan`, `/results`, `/journey`.

## 8. Refined Homepage Architecture (Stage 3B)
The homepage (`client/src/pages/Home.tsx`) has been streamlined around five purposeful, lightweight sections emphasizing ease of use, simplicity, and cultural authenticity:
1. **Artistic Hero (Concept A: Archival Editorial Folio):** An asymmetrical layout pairing a high-impact editorial headline and subhead with an arched cultural frame holding authentic Qissa Khwani teahouse photography, an authentic postal stamp overlay, and direct CTAs. Eliminates complex dashboard widgets from the entry viewport.
2. **Interactive Mood Selector ("What's your mood?"):** Four tactile cards representing distinct cultural intents (Heritage, Gastronomy, Nature, Family). Clicking any card triggers `onNavigate('plan', category)` in `App.tsx`, which propagates as `preselectedCategory` to `Plan.tsx` and dynamically checks the matching interest tag via React `useEffect`.
3. **Curated Visual Discovery ("Discover Peshawar"):** A gallery of authentic landmark photography (Sethi House, Islamia College, Peshawar Museum, Mahabat Khan Mosque) with brief cultural notes, offloading granular directory searches and filters to `/explore` via progressive disclosure.
4. **Interactive Replanning Demonstration ("Plans change. So do we."):** An interactive preview showcasing how Rawaan's deterministic validation engine recovers from real-world disruptions (rain, closures, traffic congestion) while preserving completed stops and enforcing budget ceilings.
5. **Final Call to Action:** A warm editorial invitation guiding visitors to start planning or browse the catalog.

## 9. Approved Homepage Implementation & Cultural Artwork Kit (Stage 3C)
In accordance with the approved visual reference (`rawaan-artwork/references/homepage-mockup.png`) and asset kit:
- **Design Principles:**
  - Luminous light canvas (`#FAFAFA`) with generous whitespace, eliminating visual clutter and heavy card borders.
  - Bold sans-serif typography (*Plus Jakarta Sans*, font-extrabold) with DevFest action blue (`#1A73E8`) highlights.
  - DevFest-inspired 4-color spectrum wave identity (Blue `#1A73E8`, Red `#EA4335`, Yellow `#FBBC04`, Green `#0F9D58`).
  - Seamless cultural artwork integration without enclosing frames or artificial borders.
- **Artwork Asset Pipeline:**
  - 8 custom AI-generated branding illustrations processed via Sharp into transparent WebP files with 90% quality and 95% alpha quality (`scripts/optimize-artwork.mjs`).
  - Sits in production directory `client/public/assets/rawaan/` (`hero/`, `categories/`, `decorations/`, `footer/`).
  - Original PNGs retained in `rawaan-artwork/` as permanent source files.
- **Section Layout Structure:**
  1. **Clean Responsive Navbar:** Compact and spacious with `RawaanBrandmark` (bold title, Urdu calligraphy, DevFest wave), straightforward navigation (`Explore`, `Plan a day`, `My journey`), and primary action (`Plan my day`). Stripped of all fake pulsing statuses, badges, and icon clutter.
  2. **Signature Cultural Hero:** Sits directly on the canvas without card borders. Left column features the approved headline ("Discover Peshawar. Make it your day."), subcopy, primary and secondary actions, and sweeping truck art ribbon decoration. Right column holds the borderless signature cultural collage (`peshawar-hero-collage.webp`).
  3. **Mood Categories:** 4 equal interactive choices (Food, Heritage, Outdoors, Family) with custom artwork cutouts and subtle hover lifts. Each choice dynamically prefills the planner preferences when clicked.
  4. **Places Worth Discovering:** 3 authentic cultural experiences (Sethi House Haveli, Islamia College, Qissa Khwani Bazaar) with verified photography, clean card subtitles, and direct links to explore.
  5. **Adaptive Planning Demonstration:** "Plans change. So do we." headline with explicit illustrative disclaimer. Interactive Sunny day vs. Rainy day toggle demonstrating itinerary adaptation with completed stops preserved and rainy-day indoor substitutions clearly marked.
  6. **Final CTA & Light Footer:** Clean CTA ("Your next day out starts here.") with cultural floral artwork anchored to the bottom right. Light footer with brandmark, navigation links, and understated Bab-e-Khyber monochrome skyline.

## 10. Client-Side State Persistence & Pinned Landmark Architecture (Stage 4)
- **Local Storage Synchronization:**
  - Active journey tracking (`rawaan_journey_itinerary`), completed stop index (`rawaan_journey_stop_index`), and actual spending (`rawaan_journey_spent`) are persisted to browser `localStorage`.
  - Planning state, including `rawaan_plan_response`, `rawaan_plan_request`, `rawaan_selected_itinerary`, and `rawaan_pinned_experience`, survives accidental or intentional page reloads.
  - An explicit `onItineraryUpdate` callback keeps `App.tsx` and `Journey.tsx` synchronized when adaptive replanning accepts a revised route.
  - A clean "Reset Tracker" action is provided in `Journey.tsx` allowing travelers to discard active progress and plan afresh.
- **Pinned Landmark ("Add to My Day") Grounding:**
  - Exploring travelers can click "Curate Itinerary Around This Spot" on any experience card or detail modal.
  - The experience is set as `pinnedExperience` and passed to `Plan.tsx` as a prominent banner with name, sector, and Urdu calligraphy.
  - The identifier is forwarded as `mustIncludeExperienceId` in `PlanRequest`.
  - The deterministic planner engine (`curatePersonalizedSequence` and `selectFallbackSequence`) and live Gemini agent mandate its inclusion in Option A, prepending/injecting it seamlessly and updating the itinerary title to explicitly reflect the anchor landmark (e.g. *"Peshawar Heritage & Living Traditions Trail (Anchored at Sethi House Complex)"*).
- **Representative Photo Integrity & Guardrails:**
  - Direct physical landmark matches retain documentary photographs with author/license pills (`isRepresentative: false`).
  - Experiences without exact documentary photos (e.g. Deans Trade Center, Meena Bazaar, Dabgari pottery, Charsadda sweetshops) are paired with culturally authentic setting photography marked `isRepresentative: true` and rendered with high-contrast amber "Representative Setting" badges, ensuring zero landmark misrepresentation.

## 11. Real Data Integration Architecture (Stage 4)
- **Open-Meteo Live Weather Service (`server/src/services/weather.ts`):**
  - Connects to Open-Meteo's non-commercial forecast endpoint for Peshawar (`latitude=34.0151&longitude=71.5249`).
  - Extracts temperature, apparent temperature, humidity, precipitation, and WMO weather codes.
  - Implements 15-minute in-memory caching (`CACHE_TTL_MS = 15 * 60 * 1000`) for zero-cost operation and low latency.
  - WMO code interpreter maps conditions and flags precipitation. Generates contextual Peshawar cultural advisories.
  - Graceful fallback to seasonal model if network calls fail.
- **Google Places API (New) & Ground Truth Registry (`server/src/services/places.ts`):**
  - Curated `VERIFIED_PESHAWAR_PLACE_REGISTRY` mapping all 32 destinations to official Google Place IDs, verified business names, real street addresses, business operational status, ratings, and direct Google Maps query URLs.
  - Google Places API (New) client with field masks (`id,displayName,formattedAddress,businessStatus,rating,userRatingCount,googleMapsUri`) and 24-hour caching (`CACHE_TTL_MS = 24 * 60 * 60 * 1000`).
  - Seamless fallback to verified registry when Places API is disabled or unconfigured on Google Cloud.
  - Enriches `/api/experiences` and `/api/places/:id` responses with `GooglePlaceMetadata`.
- **Google Routes API & Transit Telemetry (`server/src/services/routes.ts`, `server/src/data/transit.ts`):**
  - Targets Google Routes API (`https://routes.googleapis.com/directions/v2:computeRoutes`) with 1-hour caching and field mask `routes.duration,routes.distanceMeters`.
  - Urban Peshawar calibrated road model fallback: 1.3x haversine road multiplier, 22 km/h drive speed (accounting for Old City and GT Road congestion), and 4.2 km/h walking speed.
  - TransPeshawar Zu BRT: 10 verified stations, 100% step-free wheelchair accessibility, TransPeshawar fare calculation.
  - Strict telemetry source tagging (`routingSource: 'zu-brt-verified' | 'google-routes-live' | 'modeled-estimate'`) surfaced directly to travelers in results and active journey timelines.



