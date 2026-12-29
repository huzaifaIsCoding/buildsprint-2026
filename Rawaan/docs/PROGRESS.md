# Project Progress & Milestones

## Stage Tracking

| Stage | Focus Area | Status | Deliverables |
| :--- | :--- | :--- | :--- |
| **Stage 1** | **Project Foundation** | **Completed** | Stack selection, architecture, monorepo scaffolding, build validation, Git checkpoint |
| **Stage 2** | **Core Functionality & AI** | **Completed** | Structured Peshawar dataset (32 spots), Gemini tool calling, validation engine, adaptive replanning, REST APIs, 100% verification pass |
| **Stage 2 Review** | **Advisor Corrections** | **Completed** | Genuine AI planning, interest-based personalization, Gemini replanning, actual spending math, transit timeline validation, offer date checks, ADC auth cleanup, 46/46 verification pass |
| **Stage 3** | **UI/UX & Complete Redesign** | **Completed** | Contemporary Cultural Editorial design system, authentic curated photography (11 high-res assets), paper grain textures, truck-art ribbon accents, redesigned 5-page experience, Playwright visual inspection, 12 new screenshots |
| **Stage 3A** | **Image Pipeline Investigation** | **Completed** | Vertex AI multimodal investigation, model lifecycle verification (`gemini-2.5-flash-image`), decoupled dev script (`scripts/generate-artwork.ts`) |
| **Stage 3B** | **Homepage Refinement (Simplicity & Aesthetics)** | **Completed** | 5-section editorial narrative, Hero Concept A (Archival Editorial Folio), dynamic mood-to-planner linking, interactive replan demo, Playwright inspection & refinement passes, desktop/mobile screenshots |
| **Stage 3D** | **Approved Homepage Baseline** | **Completed** | DevFest palette balancing, spacing and copy simplification, tactile category cards, verified landmark deep-linking, Bab-e-Khyber skyline footer |
| **Stage 3E** | **Remaining Screens & Complete UI/UX Refinement** | **Completed** | Complete overhaul of Explore, Plan, Results, and Journey screens; 19 authentic location photos with attribution pills; bug fixes (family vs social, photo attribution, timing claims, category reset); Playwright visual testing at desktop & mobile; 46/46 tests passed |
| **Stage 4** | **Functional Completion & Live AI Integration** | **Completed** | Photographic integrity & representative badges, asset credits documentation, Add to My Day fix with pinned landmark grounding, local storage persistence, removal of misleading guarantees, Gemini SDK alignment, Playwright E2E verification, 49/49 tests passed |
| **Stage 4 (Data)** | **Real Data Integration & Functional Completion** | **Completed** | Open-Meteo live weather integration, verified Google Place IDs for all 32 venues with Maps links, Google Routes & Zu BRT transit telemetry, weather-aware planning & replanning, frontend weather badges & Google Places registry modals, 87/87 tests passed (100%), Playwright E2E verified |
| **Stage 4 (Final)** | **Final Functional Verification & Live Acceptance** | **Completed** | Vertex AI with ADC multi-turn tool calling (thought signatures preserved with `@google/genai` v3.12.0), Google Places Photos API (`skipHttpRedirect=true`), strict key isolation & transient socket retry loops, TransPeshawar July 2025 fare tariff, Category 4 family scenario E2E verified on Playwright, 86/86 automated tests passed (100%), 6/6 live integrations verified |
| **Stage 4.5** | **Rapid UI/UX Refinement (Application-Wide)** | **Completed** | Application-wide typography consistency (Plus Jakarta Sans sans-serif default, tracking calibrated), copywriting humanization (eliminating engineering jargon), Lucide vector icons replacing raw OS emojis, consolidated verification bar, desktop & mobile Playwright visual verification, 86/86 verification tests passed |
| **Stage 4.6** | **Targeted Explore & Discovery Refinement** | **Completed** | Modern photography-first destination cards, clean category pills (bilingual duplication removed), filter popover with active count badge, 12-item catalogue pagination with Load More, simplified details modal (internal IDs and tech jargon removed, icon+text layout, sticky Add to My Day), compact footer on Explore, 86/86 verification tests passed |
| **Stage 4.7** | **Targeted Plan Page Refinement** | **Completed** | Effortless travel questionnaire layout (5 natural questions: Who's coming?, What do you enjoy?, What's your budget?, When are you going?, Make it your own), removed preset cards and verification pill, removed full footer from Plan, desktop live trip summary sidebar + mobile sticky planning bar, manual budget input + slider, colorful interest cards, truthful engine loading feedback, Playwright verified |
| **Stage 4.8** | **Plan Page Polish & Controls Refinement** | **Completed** | Simplified interest cards (concise descriptions, uniform min-height, colorful icons), comma-formatted budget input without native stepper arrows, optional compact travel style pills, simplified trip summary, visit-date synchronized weather badge, removed redundant navbar CTA, strict categorized error handling, desktop & mobile Playwright verified |
| **Stage 4.9** | **Targeted Results Page Refinement** | **Completed** | Transformed technical AI report into welcoming travel planning experience: side-by-side day plan comparison cards highlighting key differentiators, selected plan schedule display, photography-first timeline with clean transit connectors, desktop sticky trip/budget summary + mobile action bar, progressive disclosure for AI attribution & checks, full footer removed on Results, Playwright verified |
| **Stage 4.10** | **Results Simplification & Navbar Weather** | **Completed** | Clutter removal, simplified clickable destination cards, shared destination details modal, dynamic navbar weather pill & popover with singleton cache, unified Plus Jakarta Sans typography, Playwright verified |
| **Stage 4.11** | **Targeted Results & Routing Corrections** | **Completed** | Navbar "Plan a day" active highlighting on Results, elevated weather pill styling with 10-min TTL refresh, interactive selectable unselected plan cards, removed duplicate edit link, concise transit labels (Zu BRT, Walking, Rickshaw), accurate duration formatting (hr & min), honest accessibility distinction (checked vs satisfied), BRT identical station root-cause fix, dynamic destination-aware plan titles, demo offer labels, Playwright verified |
| **Stage 4.12** | **My Journey Travel Companion Redesign** | **Completed** | Simple intuitive travel companion: prominent current stop hero card with actual spend logging, compact clickable timeline reusing DestinationTimelineCard & DestinationModal, simplified budget tracker & progress bar, warm "Something changed?" AI replanning card + modal with everyday English scenarios, clear revised plan review with cost/time impact, welcoming empty and completed states, global navbar CTA cleanup, Playwright verified |
| **Stage 4.13** | **Final Journey & Adaptive Replanning Refinement** | **Completed** | Radical simplification of Journey page: "My journey" main heading, elimination of duplicate destinations, collapsible completed stops and compact upcoming stops, prefilled activity+transit spending logger, simplified budget card, mobile-accessible "Change my plan", disruption reporting modal with destination selector, root-cause fixes for adaptive replanning (correct stop partitioning, running time tracking, closed venue exclusion, Gemini landmark resolution), redesigned updated plan review with authentic photos and before/after diffs, Playwright verified |
| **Stage 4.14** | **Final Journey Polish & Transport Consistency** | **Completed** | Compact hero card without historical essays, connected destination timeline with authentic thumbnails & transport pills, three-dot journey management menu (restart & end journey with confirmation & localStorage cleanup), strict transport preference handling (BRT exclusion preserved through plan/journey/replan), desktop & mobile Playwright verified |
| **Stage 5** | **Final Implementation & Deployment Readiness** | **Completed** | Multi-destination Explore preference selection (`selectedExperienceIds`), Plan page destinations pill container, form state preservation on edit, nearest-neighbor proximity sequence optimization, Results plan customization modal & API (`/api/plan/customize`), comprehensive adaptive replanning for all multi-variable disruption types (rain, closures, delays, spending), stale proposal guardrails, Google Maps directions on active stop, single-container production Dockerfile with static client serving & SPA fallback, Cloud Run port binding (`PORT || 8080`), 84/84 automated tests passed (100%) |
| **Stage 5.1** | **Comprehensive Functional Verification & Pre-Deployment Freeze** | **Completed** | Automated verification suite expanded (89/89 tests passed, 100%), 6/6 live integrations verified (Vertex AI with ADC, Places API New, Places Photos API New with attribution & 24h cache compliance, Google Routes, Open-Meteo, Zu BRT July 2025 tariff), Playwright Category 4 family scenario E2E verified with 4 screenshots, responsive checks (375x812 & 1280x900), production build (`npm run build`) & container health verified, zero secret leakage |
| **Stage 5.2** | **Official Brand Identity & Logo Asset Integration** | **Completed** | Extracted and optimized official Rawaan logo from master transparent PNG (archway, fortress, river, Google/DevFest pills, and Urdu calligraphy); generated high-density WebP and PNG assets; extracted standalone architectural gateway symbol for multi-density favicons (16x16, 32x32, .ico) and Apple/Android touch icons (180x180, 192x192, 512x512); updated Navbar & Footer with responsive scaling; Playwright verified |
| **Stage 5.3** | **Cloud Run Production Deployment & Live Verification** | **Completed** | Successfully deployed to Google Cloud Run (`https://rawaan-205339768604.asia-south1.run.app`) in `asia-south1`; configured IAM permissions (`roles/aiplatform.user` for default compute service account); production environment variables configured securely; cost-conscious limits (`min=0`, `max=2`, `512Mi`); verified live Gemini planning & adaptive replanning via REST and Playwright E2E browser smoke test |
| **Stage 5.4** | **Final Production Update & Compliance Verification** | **Completed** | Finalized browser tab title ("Rawaan — Explore Peshawar") and SEO/social sharing metadata (OG, Twitter cards); strictly aligned with official Google Maps Platform caching policies (Place IDs exempt & stored permanently, basic attributes ephemeral 24h performance cache, zero caching of photo references or CDN photo URLs, zero caching or storage of Google Routes Directions v2 telemetry); confirmed credential protection and zero secret leakage; finalized README with architecture, setup, and honest limitations; redeployed to Cloud Run with preserved URL and resource limits; verified production smoke check |

---

## Detailed Stage 1 Checklist
- [x] Workspace & Git repository inspection (root git at `D:\Projects\BuildSprint-2026`).
- [x] Development toolchain verification (Node v26.15.0, npm 12.2.3).
- [x] Create living project documentation (`README.md`, `AGENTS.md`, `docs/PRODUCT.md`, `docs/ARCHITECTURE.md`, `docs/PROGRESS.md`, `docs/ADVISOR.md`).
- [x] Scaffold root package structure with workspaces (`server` + `client`).
- [x] Implement Express backend with TypeScript, health check, and structure.
- [x] Implement React + Vite frontend with TypeScript, Tailwind CSS, and router stub.
- [x] Verify both client and server build cleanly.
- [x] Verify development server execution.
- [x] Configure `.gitignore` to protect environment secrets and build artifacts.
- [x] Commit initial baseline and push to GitHub remote.

---

## Detailed Stage 2 & Advisor Corrections Checklist
- [x] **Peshawar Experience Dataset (`server/src/data/experiences.ts`)**:
  - Curated 32 authentic local experiences across 6 clusters.
  - Transparent disclaimers (`operationalDataDisclaimer`).
  - 17 structured promotional offer rules with valid days, time windows, and expiration dates.
- [x] **Zu Peshawar BRT & Transit Duration Modeling (`server/src/data/transit.ts`)**:
  - 10 key Zu Peshawar BRT stations with accessibility profiles.
  - Distance matrix and realistic group fare calculations.
  - Replaced fixed 15-minute buffers with calculated transit durations (up to 36 min across clusters).
- [x] **Deterministic Validation & Math Engine (`server/src/engine/validation.ts`)**:
  - Group PKR math for adults, children, and seniors.
  - Evaluates promotional offers against traveler's `plannedVisitDate`. Rejects expired offers.
  - Operating hours, closed days, and Friday Jummah prayer break (12:45-14:15) detection.
  - Strict accessibility enforcement (wheelchair access, elderly friendliness, exertion levels).
  - Sequence and timeline validation with requested end time ceiling enforcement.
- [x] **Gemini Intelligence & Google Cloud ADC Alignment (`server/src/agent/`)**:
  - Server-side Agent Platform authentication via Application Default Credentials (ADC) and global location.
  - Removed Gemini API-key fallback.
  - Truthful AI attribution: distinguishes live Gemini calls vs configured credentials vs deterministic fallback.
  - Integrated Gemini Live Function Calling (`executeLiveGeminiFunctionCalling`) and Live Replanning (`executeLiveGeminiReplanning`).
- [x] **Personalized Dual Itinerary Generation (`server/src/engine/planner.ts`)**:
  - Eliminates hardcoded itineraries.
  - Incorporates Gemini's tool-grounded function calling recommendations.
  - Dynamic interest-based scoring (culinary, nature, craft, heritage) produces distinct routes sharing 0 common stops.
  - Rejection of impossible budget ceilings and impossible time windows.
- [x] **Adaptive Replanning Engine (`server/src/engine/replanning.ts`)**:
  - Async architecture with Gemini disruption recovery assistance.
  - Preserves completed stops and still-valid upcoming stops.
  - Rigorous budget math: revised total cost = actual completed spend + projected remaining expenses.
  - Handles rain, venue closure, combined rain and closure, expired offers, and traffic gridlock.
  - Never returns a successful proposal that violates constraints.
  - Mandates traveler approval (`requiresUserApproval: true`).
- [x] **Comprehensive Verification Suite (`server/src/test-runner.ts`)**:
  - **46 / 46 tests passed (100%)**.

---

## Detailed Stage 3: Complete Frontend Redesign Checklist
- [x] **Authentic Curated Visual Assets & Credits (`client/public/assets/images/`, `docs/ASSETS_CREDITS.md`)**:
  - Downloaded and integrated 11 authentic high-resolution photography assets:
    - `sethi-house-haveli.jpg` (3.4 MB, Wikimedia Commons CC BY-SA 4.0, Asmar Hussain110)
    - `islamia-college-peshawar.jpg` (4.2 MB, Wikimedia Commons CC BY-SA 4.0, Hamza.khattak92)
    - `peshawar-museum.jpg` (555 KB, Wikimedia Commons CC BY-SA 3.0, Khalid Mahmood)
    - `mahabat-khan-mosque.jpg` (2.2 MB, Wikimedia Commons CC BY-SA 3.0, Sheraz.khatri)
    - `bab-e-khyber-gate.jpg` (2.2 MB, Wikimedia Commons CC BY-SA 4.0, Shaw Afridi)
    - `qahwa-tea-bazaar.jpg` (392 KB, Unsplash Commercial License)
    - `shinwari-karahi-grill.jpg` (571 KB, Unsplash Commercial License)
    - `bazaar-copper-brass.jpg` (58 KB, Unsplash Commercial License)
    - `karkhano-spices-bazaar.jpg` (147 KB, Unsplash Commercial License)
    - `charsadda-leather-craft.jpg` (266 KB, Unsplash Commercial License)
    - `tandoor-naan-bread.jpg` (90 KB, Unsplash Commercial License)
  - Created [`docs/ASSETS_CREDITS.md`](file:///d:/Projects/BuildSprint-2026/Rawaan/docs/ASSETS_CREDITS.md) documenting full licensing, author attribution, source URLs, and heritage notes.
- [x] **Bespoke Design System & Styling (`client/src/index.css`)**:
  - Tactile warm paper grain background overlay (`linear-gradient` with subtle SVG noise grain).
  - Truck-art geometric ribbon accent bar (`.truck-art-ribbon`) with Pakistan truck-art inspired repeating chevron colors (`#C25E38`, `#F59E0B`, `#059669`, `#1E3A8A`, `#B45309`).
  - Tactile paper containers (`.paper-deckled`, `.paper-sheet-warm`, `.editorial-frame`).
  - Subtle image zoom effects (`.photo-zoom`).
  - Refined color tokens (Terracotta `#C25E38`, Aged Copper `#B45309`, Walnut `#231712`, Warm Cream `#FBF8F3`, Parchment `#FAF5EB`).
- [x] **Redesigned Masthead Navigation (`client/src/components/common/Navbar.tsx`)**:
  - Truck-art accent ribbon header.
  - Simplified intuitive tabs: "Discover", "32 Curated Spots", "Plan a Day", "Itineraries", "Live Day".
  - Real-time backend status indicator badge.
  - Accessible mobile drawer with bilingual branding and direct actions.
- [x] **Native URL Deep-Linking (`client/src/App.tsx`)**:
  - Synchronized state-based navigation with native HTML5 `history.pushState` and `popstate` events.
  - Direct deep linking for `/`, `/explore`, `/plan`, `/results`, `/journey`.
- [x] **Redesigned Homepage (`client/src/pages/Home.tsx`)**:
  - Asymmetrical editorial hero with real-time "A Day in Peshawar" pacing preview widget.
  - Quick-start curated inspiration chips (Silk Road, Namak Mandi, Gandhara, Accessible Family).
  - Interactive 6-Sector Cultural Atlas with authentic high-res photography, bilingual titles, and live counts.
- [x] **DevFest Peshawar Aesthetic Redesign (`client/src/index.css`, `Navbar.tsx`, `Footer.tsx`, `Home.tsx`, `Explore.tsx`, `Plan.tsx`, `Results.tsx`, `Journey.tsx`)**:
  - Integrated the vibrant DevFest Peshawar color aesthetic: crisp luminous white canvas (`#FFFFFF` / `#FAFAFA`), Google Blue (`#1A73E8`), Pakistani Truck-Art Red (`#EA4335`), Saffron / Chamakpatti Gold (`#FBBC04`), Pakistan / Emerald Green (`#0F9D58`), and Cyan (`#00ACC1`).
  - DevFest 5-track speedline component (`DevFestRainbowTrack`) framing card headers, navbar, and footer.
  - Custom Rawaan brandmark (`RawaanLogo`) with four-color border holding the Urdu "ر", crisp modern typography, and "Peshawar • پشاور" subtitle.
  - Complete removal of literal DevFest banner image graphic from homepage per user directive, allowing typography, color harmony, and curated photography to lead.
  - Redesigned Journey page with live financial tracker, DevFest rainbow speedline, and high-contrast dark obsidian Adaptive Disruption Lab with saffron-gold action buttons.
  - All 46/46 verification tests passing (100%); zero TypeScript build errors.
  - 4-column sensory tradition photography cards (Qahwa, Sethi Woodwork, Namak Mandi Karahi, Islamia Spire).
  - Four verifiable grounding pillars and transparent 3-step itinerary orchestration walk-through.
- [x] **Redesigned Explore Spot Directory (`client/src/pages/Explore.tsx`)**:
  - Replaced repetitive SaaS text cards with rich visual photo cards featuring authentic landmark photography.
  - Contrast gradient overlays, Urdu Nastaliq subtitles, cluster badges, and step-free tags.
  - Promotion voucher callouts with discount badges.
  - Verified metadata bar: PKR cost/person, operating hours, Zu BRT station, stay duration.
  - Full heritage inspection modal with high-res photo header, cultural history, local insider advice, and "Curate Itinerary Around This Spot" action.
- [x] **Enhanced Itinerary Comparison & Active Tracker (`client/src/pages/Results.tsx`, `client/src/pages/Journey.tsx`)**:
  - Embedded authentic photo thumbnails directly onto sequential timeline nodes in Results.
  - Embedded photo thumbnails onto active stops in Journey tracker with status indicators.
  - Polished Disruption Lab and Replanning proposal approval banner with verified deterministic math.
- [x] **Playwright Verification & Screenshot Showcase (`docs/screenshots/`)**:
  - Captured and verified 12 high-fidelity screenshots:
    - `redesign-desktop-home.png`
    - `redesign-desktop-explore.png`
    - `redesign-desktop-explore-modal.png`
    - `redesign-desktop-plan.png`
    - `redesign-desktop-results.png`
    - `redesign-desktop-results-timeline.png`
    - `redesign-desktop-journey.png`
    - `redesign-desktop-journey-stops.png`
    - `redesign-desktop-journey-replan.png`
    - `redesign-mobile-explore.png`
    - `redesign-mobile-plan.png`
    - `redesign-mobile-drawer.png`
  - Client production build passes cleanly (`npm run build:client`) in 4.57s.
  - Server test suite passes 46/46 verification tests (`npm test`) at 100%.
  - Dev server running smoothly on `http://localhost:5173`.
  - Strictly remained within Stage 3. Stage 4 untouched.

---

## Detailed Stage 3A Checklist (Independent Image-Generation Pipeline)
- [x] Investigate subagent failure root cause (Helium Medium planner quota exhaustion).
- [x] Identify model lifecycle retirement of Imagen 3 (`imagen-3.0-generate-002` retired June 30, 2026).
- [x] Migrate architecture and script to supported multimodal model (`gemini-2.5-flash-image`).
- [x] Verify local Google Cloud CLI & Application Default Credentials (ADC) for project `gdp-event-reirus` without credential leakage.
- [x] Implement decoupled, development-only image-generation script (`scripts/generate-artwork.ts`) using `generateContent` with `Modality.IMAGE`.
- [x] Configure curated editorial prompts for 4 companion assets (`namak-mandi.png`, `sethi-house.png`, `bazaar-craft.png`, `zu-transit.png`).
- [x] Verify dry-run compilation and execution (`npm run art:preview`).
- [x] Document cost breakdown (1,120 tokens / ~$0.067 per 1K image; total ~$0.27 for complete set).
- [x] Add safety controls: enforce explicit single asset selection and non-zero exit code on failure.
- [x] Implement binary image signature (PNG, JPEG, WebP) and MIME type validation before saving.
- [x] Verify Google Cloud project billing status (`gdp-event-reirus` billing enabled on account `01F2AB-430595-0A11D1`).
- [x] Correct model diagnosis per advisor review: `gemini-2.5-flash` retired October 20, 2026 (input-only); `gemini-3.1-flash-image` is active GA image generation model on global endpoint.
- [x] Execute single test generation request for `namak-mandi.png` with `gemini-3.1-flash-image` on global endpoint.
- [x] Capture exact API response: HTTP 404 (`{"error":{"message":"exception parsing response","code":404,"status":""}}`) on Vertex AI global publisher endpoint.
- [x] Stop image-generation troubleshooting immediately per user instructions and await advisor/user direction.

---

## Detailed Stage 3A Creative Redesign Checklist
- [x] **Problem Elimination**:
  - Removed generic AI-generated tells (single-word italic accents, tracked uppercase eyebrows with middle dots, technical monospace debug labels).
  - Eliminated internal engineering jargon and hackathon scoring meta-data from user-facing copy (`Vector Scale 1200x480`, `Input: GroupProfile & PKR Limit`, `0% Zero Hallucination`, `GDG Category 4`).
- [x] **Foundational Design System & Tokens (`client/src/index.css`)**:
  - Enhanced Contemporary Cultural Editorial tokens: Terracotta (`#C25E38`, `#9F4522`), Aged Copper (`#B45309`), Espresso/Walnut (`#231712`, `#18110D`), Parchment (`#FBF8F3`, `#FAF5EB`).
  - Layered paper sheet utilities (`paper-sheet`, `paper-sheet-warm`, `paper-card-dark`), subtle deckled borders, architectural jali motifs, and balanced typography.
- [x] **Bespoke Cultural Branding & Masthead (`client/src/components/common/Navbar.tsx`, `CulturalGraphics.tsx`)**:
  - Harmonious bilingual emblem ("Rawaan رواں") with handcrafted terracotta seal and Urdu calligraphy.
  - Refined editorial navigation links with subtle active indicators.
  - Replaced technical status pill with welcoming local presence badge: "Peshawar • 32 Authentic Venues".
  - Direct primary action CTA ("Plan Your Day") embedded in header.
  - Accessible, responsive mobile drawer menu with clear touch targets.
- [x] **Emotionally Resonant Homepage (`client/src/pages/Home.tsx`)**:
  - Poetic, clear editorial headline: *"Three thousand years of stories. One effortless day."*
  - Asymmetrical hero layout pairing master typography with an interactive *"A Day in Peshawar"* timeline preview demonstrating real pacing from morning cardamom qahwa to sunset at Islamia College and dinner at Namak Mandi.
  - Bespoke cultural panorama illustration (`PeshawarSkylineHero`) capturing Sethi House Pinjrakari jharokas, Ghanta Ghar, Islamia College, Qissa Khwani brass samovar, and Zu Peshawar BRT.
  - Four human-centered value pillars (Cultural Depth, Exact PKR Pricing, Real Zu BRT Transit, Effortless Replanning).
  - Interactive Curated Cultural Atlas across all 6 living sectors with authentic Urdu calligraphy, signature local dishes, and direct itinerary curation shortcuts.
  - Sensory traditions gallery celebrating the samovar, deodar woodwork, and Shinwari dastarkhwan.
  - Transparent, welcoming 3-step guide explaining how journeys are planned without surprises.
- [x] **Cultural Editorial Footer (`client/src/components/common/Footer.tsx`)**:
  - Grounded dark walnut tone (`#1A120D`) with clear navigation across all 5 experience flows.
  - Cultural tribute to Peshawar as the historic Silk Road gateway to Central Asia and the Khyber Pass.
  - Transparent operational parameter notice phrased with dignity and clarity.
- [x] **Verification & Inspection**:
  - Tested in headed Playwright browser across desktop (1440x900) and mobile (390x844).
  - Full-page desktop and mobile captures saved to `docs/screenshots/`.
  - Client build passes cleanly (`npm run build:client`).
  - Backend test runner passes 46/46 tests (100%) (`npm test`).

---

## Detailed Stage 3B: Homepage Refinement (Simplicity, Ease of Use & Cultural Aesthetics)
- [x] **Hero Architectural Exploration & Selection**:
  - Developed and critically evaluated two distinct directions:
    - *Concept A (Archival Editorial Folio)*: Asymmetrical composition pairing stately DM Serif Display headlines with an arch-framed authentic photograph of a Qissa Khwani morning teahouse, authentic cultural stamp, and unencumbered direct CTAs. (Selected)
    - *Concept B (Atmospheric Panorama)*: Centered full-bleed search bar portal with complex itinerary preview widget. (Rejected due to cognitive overload and generic travel portal feel).
- [x] **5 Meaningful Sections Implementation (`client/src/pages/Home.tsx`)**:
  - **1. Artistic Hero**: Evocative headline (*"Three thousand years of stories. One effortless day."*), supporting sentence, primary CTA ("Curate Your Journey"), secondary CTA ("Explore 32 Curated Venues"), and reassurance badges without false claims.
  - **2. What's your mood?**: Four interactive choices (Heritage & History, Gastronomy & Chai, Nature & Green Trails, Family & Tradition). Each selection dynamically navigates to `/plan` and pre-selects the corresponding interest profile.
  - **3. Discover Peshawar**: Curated visual gallery spotlighting key cultural locations (Sethi House, Islamia College, Peshawar Museum, Mahabat Khan Mosque) with photography and progressive disclosure routing to `/explore`.
  - **4. Plans change. So do we.**: Engaging, transparent interactive demonstration of adaptive replanning with real scenarios (Afternoon Rain, Early Venue Closure, Rush-Hour Traffic) showcasing verified constraint-safe adjustments.
  - **5. Final Call to Action**: Warm editorial invitation with dual actions ("Start Your Itinerary" & "Browse Curated Directory").
- [x] **Dynamic Mood-to-Planner State Flow (`client/src/App.tsx`, `client/src/pages/Plan.tsx`)**:
  - Wired `onNavigate('plan', category)` in `App.tsx` and reactive `useEffect` in `Plan.tsx` ensuring selected mood seamlessly selects matching interest chips without backend refactoring.
- [x] **Tactile Styling & Responsive Layout (`client/src/index.css`)**:
  - Refined `.arch-frame` geometry, `.paper-deckle` styling, and reduced-motion media queries (`@media (prefers-reduced-motion: reduce)`).
- [x] **Playwright Visual Inspection & Two-Pass Refinements**:
  - Pass 1: Addressed badge clipping at the curved apex of the arch frame by centering it with `top-6 left-1/2 -translate-x-1/2`; adjusted reassurance badge flex wrap for mobile (390x844).
  - Pass 2: Evaluated sticky header uncoupling during full-page screenshot capture to prevent stitching artifacts; verified touch targets and spacing.
  - Saved final captures: `docs/screenshots/refined-desktop-home.png` (1440x900) and `docs/screenshots/refined-mobile-home.png` (390x844).
- [x] **Production Build & Verification**:
  - `npm run build:client` completed with 0 errors in 5.33s.
  - `npm test` passed all 46/46 verification tests (100%).
  - Zero unapproved dependencies added; Stage 4 untouched.

---

## Detailed Stage 3C: Approved Homepage Implementation (Cultural Artwork Kit)
- [x] **Cultural Artwork Kit Ingestion & Optimization**:
  - Ingested 8 custom cultural illustrations from `rawaan-artwork/` (`hero/`, `categories/`, `decorations/`, `footer/`).
  - Converted assets to transparent WebP at 90% quality with alpha channel preservation via Sharp (`scripts/optimize-artwork.mjs`).
  - Placed assets in production directory `client/public/assets/rawaan/` with original uncompressed PNG fallbacks preserved.
  - Sized assets down by ~80% (hero collage: 2.99 MB -> 598 KB; categories: ~2 MB -> ~350 KB).
- [x] **Spacious & Minimal Responsive Navbar (`client/src/components/common/Navbar.tsx`)**:
  - Implemented `RawaanBrandmark` featuring bold typography, Urdu script, and the DevFest curved spectrum wave.
  - Clean, spacious desktop navigation (`Explore`, `Plan a day`, `My journey`) and prominent action button (`Plan my day`).
  - Removed cramped segmented pills, live pulsing badges ("32 Venues Live"), and redundant icons.
  - Mobile hamburger navigation drawer with accessible states.
- [x] **Signature Borderless Hero Section (`client/src/pages/Home.tsx`)**:
  - Integrated `peshawar-hero-collage.webp` directly into the luminous white canvas without card frames, borders, or image boxes.
  - Bold headline: "Discover Peshawar. Make it your day." with DevFest blue highlight.
  - Supporting copy, primary "Plan my day" action, and secondary "Explore places" text link.
  - Truck art ribbon ornament flowing gracefully below the action buttons.
- [x] **Interactive Mood Categories**:
  - 4 categories (Food, Heritage, Outdoors, Family) with custom artwork cutouts and hover micro-interactions.
  - Directly influences planner preferences by passing category parameter to `/plan` (`food`, `heritage`, `nature`, `social`).
- [x] **Places Worth Discovering**:
  - 3 authentic Peshawar cultural experiences: Sethi House Haveli, Islamia College, and Qissa Khwani Bazaar.
  - High-resolution authentic photography with clean card typography and direct navigation to explore.
- [x] **Adaptive Planning Interactive Demonstration**:
  - "Plans change. So do we." headline with clear disclaimer identifying it as an illustrative demonstration, not live weather information.
  - Interactive Sunny day vs. Rainy day toggle demonstrating itinerary adaptation while preserving completed stops (Sethi House & Qissa Khwani Bazaar preserved; Gor Khatri Courtyard dynamically substituted with indoor Peshawar Museum with "Changed" indicator).
- [x] **Final CTA & Light Heritage Footer (`client/src/components/common/Footer.tsx`)**:
  - Clean CTA "Your next day out starts here." with cultural floral artwork anchored to the bottom right.
  - Light footer matching design mockup with brandmark, navigation links, and Bab-e-Khyber monochrome skyline.
- [x] **Quality Assurance & Evidence**:
  - 46/46 automated backend verification tests passed.

---

## Detailed Stage 3D: Final Homepage Refinement (Approved Baseline Milestone)
- [x] **Color Balance & DevFest Palette Harmonization**:
  - Balanced the previous blue-and-white dominance by introducing subtle, culturally expressive accents using the complete DevFest palette (Red `#EA4335`, Yellow/Ochre `#FBBC04`/`#D97706`, Green/Jade `#0F9D58`, Azure `#1A73E8`).
  - Added subtle DevFest top accent borders to the 4 Mood Category cards (`border-t-2 border-t-[#EA4335]`, `border-t-2 border-t-[#FBBC04]`, `border-t-2 border-t-[#0F9D58]`, `border-t-2 border-t-[#1A73E8]`) with matching soft hover glows.
  - Enriched the Cultural Highlights strip with vector icons (Landmark, Bus, Coffee, MapPin) in amber, sky blue, emerald, and coral tint badges, eliminating broken OS emoji rendering on Windows.
  - Enriched the hero background with subtle radial warm sand ambient glow behind the cultural collage.
  - Saffron-amber and soft rose gradient background on the final CTA container celebrating the truck-art floral illustration.
- [x] **Spacing and Visual Flow Refinement**:
  - Replaced excessive vertical gaps (`space-y-32` and `mt-28` totaling 160px+ dead space before footer) with harmonious, comfortable breathing room (`space-y-16 sm:space-y-20 lg:space-y-24` and `mt-12 sm:mt-16` on footer).
- [x] **Copywriting Simplification & Corporate Terminology Removal**:
  - Replaced technical and SaaS jargon with welcoming, human-centered copy:
    - *"Adaptive Replanning Engine"* → *"Live Day Adaptation"*
    - *"Deterministic hours validation"* → *"Checks venue timings so you never arrive at closed gates"*
    - *"Preserves already visited stops and remaining PKR budget"* → *"Keeps your visited morning stops and adjusts your remaining budget"*
    - *"Realistic travel times calculated along the Zu BRT corridor"* → *"Calculates realistic travel times along the Zu BRT transit route"*
    - *"Zero Hallucinations"* → *"Authentic Local Timings"*
    - *"Deterministic constraint validation"* → *"Clear, realistic budgets and authentic havelis"*
  - Simplified photographic provenance note: *"Landmark photographs are sourced from heritage archives under Creative Commons licensing. Cultural illustrations are original artistic interpretations created for Rawaan."*
- [x] **Cultural Footer Elevation & Skyline Integration (`client/src/components/common/Footer.tsx`)**:
  - Transformed the footer from a cold corporate table into a culturally grounded architectural anchor.
  - Integrated the Bab-e-Khyber skyline artwork into a warm banner with a top DevFest spectrum line (`2px`), clear contrast, and bilingual heading *"Peshawar in Motion • پېښور په حرکت کې"*.
  - Organized intuitive navigation columns: Discover, Plan Your Day, and DevFest 2026.
  - Replaced tech-heavy jargon with warm cultural companion copy and verified local landmarks.
- [x] **Functional & Visual Correctness**:
  - Verified that mood selections translate into meaningful planner preferences:
    - **Family Category**: Prefills 5 travelers (2 adults, 2 children, 1 senior), balanced theme, PKR 9,000 budget, and family-friendly interests (`social`, `nature`, `recreation`, `food`).
    - **Food Category**: Prefills 2 travelers, food theme, PKR 6,500 budget, and culinary interests (`food`, `social`).
    - **Heritage Category**: Prefills 4 travelers (including senior & child), heritage theme, PKR 8,000 budget, and heritage interests (`heritage`, `craft`).
    - **Outdoors Category**: Prefills outdoor & nature interests with balanced theme and PKR 7,000 budget.
  - Destination cards: Clicking Sethi House, Islamia College, or Qissa Khwani Bazaar correctly navigates to `/explore` and filters for the selected landmark.
  - Card typography: Destination card headings use highly legible `Plus Jakarta Sans` bold with authentic Urdu subtitles (`سیٹھی ہاؤس`, `اسلامیہ کالج`, `قصہ خوانی بازار`).
  - Mobile responsiveness: Verified clean layout on 390px mobile with accessible hamburger drawer and properly scaled artwork.
- [x] **Playwright Visual Quality Verification**:
  - Inspected desktop (1440x900) and mobile (390x844) viewports using Playwright.
  - Verified visual balance, typography, spacing, and interaction states.
  - Full-page screenshots captured and saved to `docs/screenshots/final-desktop-home.png` and `docs/screenshots/final-mobile-home.png`.
- [x] **Production Build & Test Suite**:
  - Client build: `npm run build:client` completed with 0 errors in 3.75s.
  - Test suite: `npm test` verified 46/46 tests passed (100%).

  - Production build (`npm run build`) completed cleanly for client and server.
  - Playwright visual testing at 1440px desktop and 390px mobile viewports.
  - High-resolution full-page screenshots saved to `docs/screenshots/approved-homepage-desktop.png` and `docs/screenshots/approved-homepage-mobile.png`.

---

## Detailed Stage 3D: Comprehensive Visual Refinement Pass (Colorful Minimalism & Cultural Polish)
- [x] **DevFest-Inspired Palette Balancing**:
  - Addressed the "overly blue-dominated" critique by orchestrating a harmonious, expressive multi-color palette drawn from DevFest and Peshawari truck-art aesthetics:
    - **Crimson Red (`#EA4335`)**: Dedicated to Gastronomy/Food (`Dastarkhwan`, `#FCE8E6` soft tint).
    - **Peshawari Amber / Golden Ochre (`#D97706` / `#FBBC04`)**: Dedicated to Antiquity/Heritage (`Andar Shehr`, `#FEF7E0` soft tint).
    - **Mughal Garden Emerald (`#0F9D58`)**: Dedicated to Outdoors/Nature (`Open Air`, `#E6F4EA` soft tint).
    - **DevFest Azure Blue (`#1A73E8`)**: Dedicated to Family/Gathering (`Chai Khana`, `#E8F0FE` soft tint).
- [x] **Tactile Mood Category Cards (`client/src/pages/Home.tsx`)**:
  - Elevated floating artworks into structured, consumer-grade rounded cards (`rounded-2xl border border-gray-200/70 bg-white p-4 sm:p-5`) with subtle lift on hover (`hover:-translate-y-1 hover:shadow-md`).
  - Added localized sector badges (Namak Mandi, Andar Shehr, Khyber Hills, Chai Khana), cultural subtitles, and category-specific hover accents.
- [x] **Destination Navigation & Deep-Linking (`client/src/App.tsx`, `client/src/pages/Explore.tsx`, `client/src/pages/Home.tsx`)**:
  - Extended navigation contract to pass `query?: string` from Home landmark cards directly into `Explore`.
  - Clicking **Sethi House**, **Islamia College**, or **Qissa Khwani Bazaar** automatically routes to `/explore` and prefills the search filter to display that specific landmark's verified information.
- [x] **Photographic Provenance & Authenticity Guardrails**:
  - Added "Verified Landmark" badges with emerald status indicators and sector/transit tags (`Old City • Zu BRT Stn 14`, `University Road • Zu BRT Stn 04`, `Andar Shehr • Heritage Trail`) over authentic location photos.
  - Clear transparency disclaimer differentiating Wikimedia Commons/open-access documentary photographs from AI-generated branding illustrations (`Cultural visual identity artworks elsewhere on Rawaan are curated AI interpretations`).
- [x] **Interactive Adaptive Planning Polish**:
  - Enriched the "Plans change. So do we." interactive demonstration with engine guarantees (deterministic hours validation, budget preservation, Zu BRT travel calculation).
  - Enhanced timeline stops with specific timestamps (10:00 AM, 01:30 PM, 04:30 PM), status chips (`Completed`, `Sunny Choice`, `Rerouted for Rain`, `Covered Arcade`), and dynamic summary banner.
- [x] **CTA & Footer Cultural Blending**:
  - Housed the final CTA in a warm, inviting gradient card (`bg-gradient-to-br from-amber-50/60 via-white to-sky-50/40 border border-amber-200/60`) with seamless truck-art floral illustration integration.
  - Guaranteed instant loading for below-the-fold brand artwork (`cultural-floral-cta.webp` and `khyber-skyline.webp`).
- [x] **Playwright Visual Verification**:
  - Headed browser inspection across 1440x900 desktop and 390x844 mobile viewports.
  - Verified weather toggle, category prefill, and landmark deep-linking.
  - Final high-resolution screenshots saved to `docs/screenshots/approved-homepage-desktop.png` and `docs/screenshots/approved-homepage-mobile.png`.
- [x] **Automated Tests & Production Build**:
  - All 46/46 verification tests pass (100%).
  - Clean production build (`npm run build`) with zero warnings.

---

## Detailed Stage 3E: Remaining Screens & Complete UI/UX Refinement (Explore, Plan, Results, Journey)
- [x] **Authentic Curated Photography Pipeline (`client/src/utils/experienceImages.ts`, `docs/ASSETS_CREDITS.md`)**:
  - Downloaded and integrated 8 additional verified photographs from Wikimedia Commons:
    - `gor-khatri-caravanserai.jpg` (Tan Afridi, CC BY-SA 4.0) — authentic Gor Khatri caravanserai and shrine complex.
    - `cunningham-clock-tower.jpg` (Mrjunaidkhalid, CC BY-SA 3.0) — Ghanta Ghar Peshawar.
    - `bala-hissar-fort.jpg` (Khalid Mahmood, CC BY-SA 3.0) — Historic royal citadel ramparts.
    - `peshawari-chapli-kabab.jpg` (Chef Nina, CC BY-SA 4.0) — Authentic fried chapli kababs.
    - `peshawari-chappal-craft.jpg` (Smsulari, CC BY-SA 3.0) — Jahangirpura traditional leather guild.
    - `tatara-park-hayatabad.jpg` (Umerfarooq821, CC BY-SA 4.0) — Tatara lake & promenade.
    - `qissa-khwani-street.jpg` (franek2, CC BY-SA 3.0) — Historical street corridor.
    - `khyber-pass-valley.jpg` (James Abbott, CC BY-SA 3.0) — Mountain pass corridor.
  - Sourced, verified, and optimized with Sharp to under 400KB.
  - Created centralized image helper `getExperienceImageMeta()` providing authentic mapping for all 32 venues with explicit author and license attribution pill metadata (`Photo: [Author] • [License]`).
  - Strict guardrail: Zero stock or AI-generated landmark hallucinations.
- [x] **Resolved Functional Bugs**:
  - **Misleading Landmark Photos**: Gor Khatri no longer reuses Sethi House photo; Cunningham Clock Tower, Bala Hissar, and others now feature their own authentic photos.
  - **Unsupported Timing Claims**: Removed claims of guaranteed venue timings or 100% accuracy across all screens; added clear, transparent disclaimers noting realistic modeled parameters.
  - **Stale Category Selections**: App navigation now clears `preselectedCategory` on ordinary navigation, preventing sticky category state between views.
  - **Family vs. Social Disentanglement**: Fixed bug where social interests forced 5-person family profiles. `social` now correctly configures Chai & Storytelling (2 adults, budget PKR 6,000, theme 'food'); `recreation` configures Family Gathering (2 adults, 2 children, 1 senior, budget PKR 9,500). Home page Category 4 now properly navigates to `recreation`.
- [x] **Screen 1: Explore (`client/src/pages/Explore.tsx`)**:
  - Cultural editorial header with search bar and DevFest category accent pills.
  - Rich cards displaying authentic location photography with verified attribution pill overlays (`Photo: [Author] • [License]`).
  - Accessibility step-free badges, operating hour badges, cluster location pills, and transparent operational data notices.
  - Modal with detailed heritage description, timing advisories, and direct "Add to My Day" action.
- [x] **Screen 2: Plan Your Day (`client/src/pages/Plan.tsx`)**:
  - Clean group steppers (+/- buttons) for adults, children, and seniors with instant total traveler count.
  - Mobility protection toggle ensuring step-free, wheelchair/elderly friendly routing.
  - Interactive interest chips with Lucide vector icons and authentic Urdu subtitles.
  - Responsive budget slider with quick anchor chips (PKR 5k, 7.5k, 10k, 15k, 22k) and budget level guidance.
  - Planned visit date selector with Friday Jummah prayer advisory (12:45–14:15).
  - Zu BRT preference toggle and informative loading states.
- [x] **Screen 3: Results & Itinerary Comparison (`client/src/pages/Results.tsx`)**:
  - At-a-Glance Route Comparison side-by-side summary matrix (Option 1 vs Option 2: net cost, stop count, total duration, and thematic focus).
  - Financial transparency ledger displaying Net Cost, Verified Savings, Remaining Budget Cushion, and Total Duration.
  - Chronological stop-by-stop timeline with authentic photo thumbnails, calculated Zu BRT transit legs (fares, duration, boarding & alighting stations), applied voucher discounts, and local insider tips.
  - Direct "Start This Journey" CTA activating the selected route in live journey state.
- [x] **Screen 4: My Journey & Adaptive Replanning (`client/src/pages/Journey.tsx`)**:
  - Live financial ledger tracking budget ceiling, actual spend so far with real-time variance calculation, remaining cushion, and current stop indicator.
  - Interactive stop progress timeline allowing travelers to check off completed stops or revisit them.
  - Dark obsidian Disruption Simulation Lab with scenario presets (Monsoon Rain, Venue Closure, Severe Traffic, Voucher Expired, Combined Rain + Closure) and simulated spend inputs.
  - Revised itinerary approval banner displaying reason for change, cost impact, timeline adjustment, stop substitution breakdown, and explicit Accept / Decline actions.
- [x] **App Shell & Layout Polish (`client/src/App.tsx`)**:
  - Adjusted main content padding to `pt-4 sm:pt-6` ensuring comfortable clearance beneath the sticky navbar.
  - Preserved the approved finalized Homepage (`client/src/pages/Home.tsx`) untouched.
- [x] **Autonomous Visual Review with Playwright**:
  - Inspected all 4 screens at desktop (1440x900) and mobile (390x844) viewports.
  - Full-page screenshots verified and saved to `docs/screenshots/`:
    - `refined-desktop-explore.png` & `refined-mobile-explore.png`
    - `refined-desktop-plan.png` & `refined-mobile-plan.png`
    - `refined-desktop-results.png` & `refined-mobile-results.png`
    - `refined-desktop-journey.png` & `refined-mobile-journey.png`
    - `refined-desktop-journey-replan.png` (active replan state)
- [x] **Verification Suite & Production Build**:
  - Test suite: `npm test` executed with **46 / 46 tests passed (100%)**.
  - Production build: `npm run build` executed cleanly for client and server with 0 errors.

---

## Detailed Stage 4: Functional Completion & Live AI Integration Checklist
- [x] **Resolve Outstanding Image & Asset Issues**:
  - **Hero Photograph Update (`client/src/pages/Home.tsx`)**: Replaced deprecated AI-generated `/assets/peshawar-hero.png` with verified authentic documentary photograph `/assets/images/qissa-khwani-street.jpg` (franek2, CC BY-SA 3.0).
  - **Photographic Authenticity & Representative Badges (`client/src/utils/experienceImages.ts`, `client/src/pages/Explore.tsx`)**:
    - Added `isRepresentative?: boolean` to `ExperienceImageMeta`.
    - Exact physical landmark matches marked `isRepresentative: false` with documentary author/license pills.
    - Venues lacking direct CC documentary photography (e.g. Deans Trade Center, Meena Bazaar, Dabgari pottery, Charsadda sweetshops, Shahi Bagh, Wazir Bagh) mapped to honest cultural setting photos with `isRepresentative: true`.
    - Rendered high-contrast amber "Representative Setting" badges on cards and detail modals to prevent misrepresentation.
  - **Asset Provenance & Credits (`docs/ASSETS_CREDITS.md`)**: Full documentation of all 19 image assets with Wikimedia Commons/Unsplash URLs, author attributions, and licenses.
- [x] **"Add to My Day" Fix & Planner Grounding**:
  - Fixed bug in `client/src/App.tsx` where category navigation cleared preselected state.
  - Added `pinnedExperience` state and persistence across views.
  - Added high-contrast pinned anchor landmark banner in `client/src/pages/Plan.tsx` displaying name, sector, and Urdu calligraphy.
  - Propagated `mustIncludeExperienceId` to backend `PlanRequest` (`client/src/types/index.ts`, `server/src/types/index.ts`).
  - Updated `server/src/engine/planner.ts` (`curatePersonalizedSequence` and `selectFallbackSequence`) and `server/src/agent/gemini.ts` to mandate inclusion of pinned landmark in Option A and update the itinerary title accordingly (*"Peshawar Heritage & Living Traditions Trail (Anchored at Sethi House Complex)"*).
- [x] **Client-Side State Persistence Across Page Refreshes (`App.tsx`, `Journey.tsx`)**:
  - Persisted `rawaan_journey_itinerary`, `rawaan_journey_stop_index`, and `rawaan_journey_spent` to `localStorage`.
  - Persisted `rawaan_plan_response`, `rawaan_plan_request`, `rawaan_selected_itinerary`, and `rawaan_pinned_experience`.
  - Added bidirectional synchronization callback `onItineraryUpdate` between `Journey.tsx` and `App.tsx` upon accepting an adaptive replan.
  - Added clean "Reset Tracker" action alongside "Plan Another Journey" to reset state on demand.
- [x] **Removal of Misleading Guarantees**:
  - Replaced absolute claims across `Home.tsx`, `Plan.tsx`, `Results.tsx`, and `planner.ts`:
    - "Checks venue timings so you never arrive at closed gates" → "Checks typical operating hours to help avoid closed gates".
    - "100% dry" → "Sheltered indoor alternative".
    - "Key Day Guarantees" → "Key Day Planning Principles".
    - "Generate Dual Verified Itineraries" → "Generate Curated Dual Itineraries".
    - "Verified Savings" → "Estimated Savings (Simulated Offers)".
    - "100% verified" → "100% modeled".
- [x] **Live Gemini Integration & Fallback Truthfulness (`server/src/agent/gemini.ts`)**:
  - Verified Google Cloud project (`gdp-event-reirus`), ADC authentication, and publisher models (`gemini-2.5-flash`, `gemini-3.5-flash`).
  - Updated `detectAuthStatus()` and `initializeGenAIClient()` to support both `GEMINI_API_KEY` and Google Cloud Vertex AI ADC (`GOOGLE_GENAI_USE_VERTEXAI=true`).
  - Preserved strict try/catch with truthful attribution (`liveIntegration: false`, `engine: 'deterministic-fallback'`) when network anti-bot checks block automated queries, strictly obeying safety guidelines.
- [x] **End-to-End Testing & Verification**:
  - Automated test runner (`server/src/test-runner.ts`): **49 / 49 tests passed (100%)**, including new pinned landmark test.
  - Production build (`npm run build`): Vite client and TypeScript server compiled cleanly with 0 errors.
  - Playwright visual and functional verification across desktop (1440x900) and mobile (390x844) covering the complete journey: Explore → Anchor Landmark → Plan → Results Comparison → Start Journey → Progress / Spend Update → Disruption Simulation → Adaptive Replanning → Accept Revised Itinerary.

---

## Post-Stage 4 Advisor Corrections (Commit Review: Journey State Isolation & Truthful Gemini Attribution)
- [x] **Issue 1: Journey State Isolation Across Instances**:
  - **Problem Identified**: Global untagged `localStorage` keys (`rawaan_journey_stop_index`, `rawaan_journey_spent`) caused state leakage where starting a new journey inherited spending or completed stops from a prior journey.
  - **Architectural Solution**:
    - Created immutable `JourneySession` interface (`sessionId`, `itinerary`, `currentStopIndex`, `actualSpentSoFar`, `startedAt`) in both client and server types.
    - Persisted as single atomic key `rawaan_journey_session` in `localStorage`.
    - Every click on "Start This Journey" (from Results or Explore) generates a brand-new unique session ID (`session_${itinerary.id}_${Date.now()}_...`) initializing `currentStopIndex: 0` and `actualSpentSoFar: 0`.
    - Re-starting a journey using the exact same itinerary generates a new session ID and guarantees fresh progress and zero spend.
    - Page refresh on an existing journey preserves `sessionId`, stop index, and accumulated spend.
    - Accepting a revised itinerary (`handleAcceptProposal`) updates `itinerary` within the active session while strictly preserving `sessionId`, `currentStopIndex`, and `actualSpentSoFar`.
    - Resetting a journey cleanly clears stop index to 0 and spend to PKR 0.
- [x] **Issue 2: Truthful Gemini Attribution Across Planning & Replanning**:
  - **Problem Identified**: The planning engine previously reported live Gemini integration even when Gemini suggestions failed constraint validation and were replaced by deterministic alternatives.
  - **Architectural Solution**:
    - Added structured `AiEngineType = 'gemini-vertex' | 'mixed-gemini-deterministic' | 'deterministic-fallback'`.
    - In `server/src/engine/planner.ts`, tracked `geminiCallSucceeded`, `optionAFromGemini`, and `optionBFromGemini`.
    - If a Gemini proposal fails validation and is replaced by deterministic curation, attribution truthfully sets `engine: 'deterministic-fallback'` (or `'mixed-gemini-deterministic'` if only one option was replaced) with `liveIntegration: false` and an explicit explanation that suggestions failed constraint validation.
    - In `server/src/engine/replanning.ts`, tracked `findReplacementExperience` sources and suggestion usage counts. If Gemini replanning was invoked but suggestions failed validation, attribution strictly records fallback.
    - Updated `client/src/components/common/AiAttributionBadge.tsx` with high-contrast color-coded indicators for all three engine states: Emerald for Live Gemini Vertex AI, Indigo for Hybrid Mode, Amber for Deterministic Fallback Authority.
- [x] **Verification & Regression Testing**:
  - Added Section 10 (AI Attribution Truthfulness) and Section 11 (Journey State Isolation) to `server/src/test-runner.ts`.
  - Automated test runner: **64 / 64 tests passed (100%)**.
  - Production build: `npm run build` compiled client and server workspaces with 0 errors.
  - Playwright E2E browser verification: Tested fresh journey start, stop completion, page reload preservation, replan acceptance, reset tracker, and re-start with same itinerary ensuring complete state isolation.

---

## Detailed Stage 4: Real Data Integration & Functional Completion Checklist
- [x] **Open-Meteo Live Weather & Forecast Service (`server/src/services/weather.ts`, `server/src/routes/weather.ts`)**:
  - Live weather forecast integration for Peshawar (`34.0151°N, 71.5249°E`) with 15-minute in-memory caching for zero-cost efficiency.
  - Full WMO weather code interpreter (`interpretWmoCode`) mapping codes (0-82) to condition text and rain detection.
  - Contextual Peshawar advisories based on season, temperature chill (<10°C), summer heat (>35°C), and rain.
  - Graceful seasonal fallback when network calls fail or time out.
  - Tested live and verified: 4.5°C, Clear Sky, `source: 'open-meteo-live'`.
- [x] **Google Places Verified Registry & API Service (`server/src/services/places.ts`, `server/src/routes/places.ts`)**:
  - Researched and compiled official Google Place IDs, verified names, street addresses, and Google Maps direct search URLs for all 32 curated Peshawar destinations (`VERIFIED_PESHAWAR_PLACE_REGISTRY`).
  - Google Places API (New) client with 24-hour caching and strict field masks (`id,displayName,formattedAddress,businessStatus,rating,userRatingCount,googleMapsUri`).
  - Safe fallback to verified local registry when Places API is disabled or unconfigured on Google Cloud.
  - Automatic place metadata enrichment across `/api/experiences` and `/api/places/:id`.
- [x] **Google Routes API & Peshawar Transit Telemetry (`server/src/services/routes.ts`, `server/src/data/transit.ts`)**:
  - Server-side Google Routes API client (`https://routes.googleapis.com/directions/v2:computeRoutes`) with 1-hour caching and field mask `routes.duration,routes.distanceMeters`.
  - Calibrated urban Peshawar road model fallback (1.3x haversine road multiplier, 22 km/h drive speed with traffic buffer, 4.2 km/h walking speed).
  - Explicit transit telemetry tagging: `routingSource: 'zu-brt-verified' | 'google-routes-live' | 'modeled-estimate'`.
  - Asynchronous transit calculations (`calculateTransitOptionsAsync`) powering `/api/transit/calculate`.
- [x] **TransPeshawar / Zu BRT Verified Transit**:
  - Modeled 10 core stations along the Chamkani-Karkhano corridor.
  - 100% verified step-free wheelchair accessibility (elevators & ramps).
  - Fare formula updated to official July 2025 revision (PKR 30 base + PKR 5/zone up to PKR 60 max).
- [x] **Weather-Aware Planning & Gemini Integration (`server/src/agent/gemini.ts`, `server/src/engine/planner.ts`)**:
  - Injected real-time Peshawar weather, temperature, precipitation status, and rain advisories into Gemini prompt context for both initial planning and adaptive replanning.
  - Dynamic sequence curation filters exposed outdoor stops during active precipitation.
  - Attached `weatherContext` to `PlanResponse` for traveler awareness.
- [x] **Frontend Telemetry & Real Data UI Integration**:
  - Created reusable `WeatherBadge.tsx` supporting compact pill mode and rich banner mode.
  - `client/src/pages/Explore.tsx`: Real-time weather banner; destination modal displays Google Places Verified Registry with `OPERATIONAL` status badge, star rating, verified street address, Place ID, and direct "View on Google Maps" external link.
  - `client/src/pages/Plan.tsx`: Real-time Peshawar weather pill in header.
  - `client/src/pages/Results.tsx`: Weather context banner; step-by-step transit legs display routing source badges (*Zu BRT Verified*, *Live Google Route*, or *Peshawar Road Model*).
  - `client/src/pages/Journey.tsx`: Real-time weather badge in active tracker header; transit legs display fare and verified routing source badges.
- [x] **Comprehensive Test Suite Expansion (`server/src/test-runner.ts`)**:
  - Added Section 12: Open-Meteo Live Weather & Forecast Service.
  - Added Section 13: Google Places Service & Verified Place Registry (32/32 destinations).
  - Added Section 14: Google Routes Service & Calibrated Road Telemetry.
  - Added Section 15: Weather-Aware Planning & Context.
  - **87 / 87 tests passed (100%)**.
- [x] **Production Build & Playwright Verification**:
  - `npm run build` compiled client and server with 0 errors.
  - Playwright visual and functional verification confirmed complete end-to-end flow: Home → Explore (with weather banner & Place modal) → Plan (with weather pill & pinned Sethi House) → Results (with dual itineraries, weather banner & Zu BRT verified routes) → Active Journey → Adaptive Replanning (rain disruption substituting outdoor stop for indoor artisan venue while maintaining budget) → Accept Proposal.

---

## Stage 4: Mandatory Live API Integration & Correction (Post-fec01b2 Review)

### Live Service Completion Table

| Service | Configuration Status | Live Request Results | Application Integration Status | Remaining Blockers |
| :--- | :--- | :--- | :--- | :--- |
| **Google Cloud Gemini** | **Configured & Active**<br>Key scoped to `generativelanguage.googleapis.com`<br>Vertex AI ADC compatible | **HTTP 200 OK**<br>Model `gemini-3.5-flash-lite`<br>Executed 21 tool calls across turns<br>Returned structured itinerary proposals | Fully integrated in `planner.ts` & `replanning.ts` with multi-model fallback chain and direct `thoughtSignature` preservation | None |
| **Google Places API (New)** | **Configured & Active**<br>Key scoped to `places.googleapis.com`<br>Field masks strictly applied | **HTTP 200 OK**<br>Sethi House (`ChIJ3TM5DK092TgR1l33cbacjbY`) returned rating 4.5, 72 reviews, OPERATIONAL | Live Place Details resolution in `server/src/services/places.ts`. Ground-truth registry covering 32/32 curated Peshawar venues | None |
| **Google Routes API** | **Configured & Active**<br>Key scoped to `routes.googleapis.com`<br>ComputeRoutes directions v2 | **HTTP 200 OK**<br>Saddar to Old City returned 3,599 meters in 13 min (782s) | Wired directly into `buildItineraryStopAsync` and `calculateArrivalWithTransitAsync` with 1-hr in-memory caching | None |
| **Open-Meteo Weather API** | **Active & Live**<br>Zero-auth public endpoint<br>15-minute in-memory cache | **HTTP 200 OK**<br>Peshawar (34.0151°N, 71.5249°E): 3.7°C, Clear Sky, `isRaining: false` | Attached to `PlanResponse` and active journey header. Drives weather-aware planning & indoor replanning on rain | None |
| **TransPeshawar Zu BRT** | **Verified & Synchronized**<br>Official July 2025 fare schedule | **Verified**<br>PKR 30 base + PKR 5/zone up to PKR 60 max<br>10 step-free stations | Integrated into both sync and async transit engines (`transit.ts`) with accessibility verification | None |

### Key Fixes Implemented:
1. **Gemini 3.5 Model Migration & Thought Signature Preservation**:
   - Decommissioned `gemini-2.5-flash` replaced with active GA `gemini-3.5-flash-lite` (with fallback to `gemini-3.5-flash`, `gemini-3-flash-preview`, and `gemini-3.1-flash-lite`).
   - Identified and resolved the Gemini 3.x `thoughtSignature` / `thought_signature` protocol requirement: direct REST execution preserves cryptographic thought tokens across multi-turn function calls, preventing Turn 2 rejection (`HTTP 400`).
   - Corrected tool response message role to `'user'` with `functionResponse`.
2. **Verified Google Places Registry**:
   - Sourced and registered Place IDs, formatted addresses, and live ratings across all 32 curated Peshawar destinations. Added 32nd missing venue `exp_jans_deli` (`ChIJj1nT_ToX2TgR2db8b0z-xqg`).
   - Cleansed all fabricated review numbers; cache TTL strictly set to 24 hours per Google terms.
3. **Live Routes API Integration in Itinerary Engine**:
   - Implemented `buildItineraryStopAsync` and `assembleAndValidateItineraryAsync` in `planner.ts`.
   - Implemented `calculateArrivalWithTransitAsync` in `replanning.ts`.
   - Replaced static estimates with live Google Routes ComputeRoutes telemetry + 1-hour in-memory cache.
4. **TransPeshawar Zu BRT Fare Formula Update**:
   - Corrected base fare from PKR 20 to PKR 30 per the official July 2025 fare revision (`ZU_BRT_FARE_BASELINE_PKR = 30`).
   - Synchronized both sync and async transit calculations.
5. **Authentic Photography & Explicit Attribution**:
   - Audited all 19 photographic assets in `client/public/assets/images/` and documented in `docs/ASSETS_CREDITS.md`.
   - Explicitly tagged setting photos with `isRepresentative: true` and high-contrast amber badges.
6. **Live Acceptance Test Script**:
   - Created `server/src/live-acceptance.ts` executable via `npm run test:live` or `npm --workspace=server run test:live`.
   - All 4 external services verified live with 100% operational status.

---

## Stage 4.5: Rapid Application-Wide UI/UX Refinement

### Key Refinements Completed:
1. **Typography Hierarchy Harmonization (`client/src/index.css`)**:
   - Defaulted `h1, h2, h3, h4, h5, h6` to clean `var(--font-sans)` with tight `-0.015em` tracking for crisp editorial rhythm, reserving `.font-display` serif solely for deliberate storytelling titles.
2. **Elimination of Raw OS Emojis (`client/src/pages/Plan.tsx`)**:
   - Removed all platform-inconsistent raw OS emojis (`🏛️`, `🍖`, `🏺`, `🌲`, `☕`, `🎡`) from traveler interest selectors.
   - Replaced with curated Lucide vector icons (`Landmark`, `UtensilsCrossed`, `ShoppingBag`, `Trees`, `Coffee`, `Sparkles`) housed in tactile rounded containers.
3. **Copywriting Humanization & Jargon Elimination**:
   - Replaced internal engineering jargon across `AiAttributionBadge.tsx`, `Plan.tsx`, `Results.tsx`, `Journey.tsx`, and `Explore.tsx`:
     - *"Deterministic Constraint Verification"* → *"Schedule & Timings Verified"*
     - *"Deterministic Constraint Authority"* → *"Verified Local Timings & Math"*
     - *"Deterministic Fallback Mode"* → *"Curated Local Mode"*
     - *"Adaptive Disruption & Replanning Simulation"* → *"Adapt Your Day (Plan Changes)"*
     - *"Immutable spending ceiling"* → *"Your maximum budget"*
     - *"Estimated Savings (Simulated Offers)"* → *"Special Discount Savings"*
     - *"Special Vouchers (17)"* → *"Special Offers (17)"*
4. **Visual Streamlining & Decluttering (`client/src/pages/Results.tsx`)**:
   - Consolidated 4 separate boxed checkpoint cards into a single elegant, horizontal verification strip that stacks responsively on mobile viewports.
5. **Desktop & Mobile Playwright Visual Verification**:
   - Inspected desktop (1280x800) and mobile (375x812) viewports across all 5 primary application screens (Home, Explore, Plan, Results, Journey) with zero visual glitches or layout breaks.
6. **Full Regression & Build Validation**:
   - Production build (`npm run build`) succeeded in 7.82s.
   - Automated verification test suite (`npm test` / `npm --workspace=server run test:verify`): **86 / 86 passed (100%)**.

---

## Stage 4.6: Targeted Explore & Discovery Refinement

### Key Refinements Completed:
1. **Destination Cards Visual Overhaul (`client/src/pages/Explore.tsx`)**:
   - Elevated authentic photography as the primary hero without dark gradient occlusion.
   - Simplified badge hierarchy to a clean single category tag and neighborhood cluster pill.
   - Reduced clutter: clean destination title, Urdu script, concise 2-line story, and essential meta strip (PKR cost, hours, transit station).
   - Dual actions: primary "View Details" and direct "Add to My Day" quick action.
2. **Search & Filter Consolidation**:
   - Simplified search placeholder to natural language: *"Search destinations, stories, or foods (e.g. Sethi, Karahi, Bazaar)..."*
   - Stripped bilingual Urdu repetition from category pills for compact, accessible, non-clipping tags (*"All Spots"*, *"Heritage"*, *"Food"*, *"Craft"*, *"Nature"*, *"Chai & Social"*, *"Recreation"*).
   - Moved advanced sector, setting, accessibility, and offer filters into a clean popover with active count badge.
   - Added active filter chips with one-click dismiss and quick reset.
3. **Catalogue Pagination & Full Search**:
   - Set initial display limit to 12 destinations with a *"Load More Destinations (Showing X of Y)"* button.
   - Search and filters execute across the complete 32-destination catalogue before pagination slicing.
4. **Photography-First Destination Details Modal**:
   - Clean photo banner with authentic Creative Commons or Google Places attribution.
   - Replaced heavy boxed cards with an elegant icon-and-text layout (Cost, Operating Hours, Getting There, Accessibility).
   - Removed raw internal Place IDs (`ChIJ...`) and technical registry jargon; replaced with a warm "Location & Maps" section with Google rating and direct Maps link.
   - Sticky action footer with "Close" and prominent primary button *"Add to My Day"* (seamlessly pins destination in planner).
   - Improved keyboard accessibility (`Escape` key listener) and touch targets for mobile.
5. **Image Graceful Fallback**:
   - Added `DEFAULT_FALLBACK_IMAGE` and `onError` fallback handlers across cards and modal to ensure zero broken image states.
6. **Compact Footer for Explore (`client/src/components/common/Footer.tsx`, `client/src/App.tsx`)**:
   - Added `variant="compact"` to `Footer`, rendering a lightweight, single-bar footer on Explore preserving essential navigation and attributions, while keeping the full 4-column footer on Home.

---

## Stage 4.7: Final Explore Polish

### Key Polish Accomplished:
1. **Destination Cards Laser Focus (`client/src/pages/Explore.tsx`)**:
   - Stripped cards of all secondary noise: removed Urdu names, accessibility badges, offer banners, prices, opening hours, BRT stations, and suggested stay durations.
   - Preserved solely: authentic photograph, category pill, area cluster, clean English name, short friendly description, verified rating pill, and clear primary action buttons.
   - Clean destination naming (`getCleanDestinationName`): removed repetitive parentheticals so names fit cleanly on cards without awkward truncation.
   - Consistent card heights and spacing across 1, 2, and 3-column grid layouts.
   - Clear interactive actions: prominent *"View Details →"* and *"Add to My Day"* with instant feedback state (*"Added!"* checkmark confirmation).
2. **Harmonized Colors & Warm Visual Identity**:
   - Introduced category-specific accent pills (amber for Heritage, crimson for Food, indigo for Craft, emerald for Nature, orange for Chai & Social, cyan for Recreation).
   - Replaced cold grey borders (`border-gray-200`) with warm stone/sand borders (`border-stone-200/90`), eliminating washed-out styling while keeping colorful minimalism.
3. **Destination Modal Polish**:
   - Displayed Urdu script in warm amber directly beneath the English title on the left.
   - Simplified information architecture by removing nested box borders and heavy uppercase headings.
   - Softer hero photo gradient overlay allowing photography to shine.
   - Context-specific pricing: explicitly distinguishes confirmed admission tickets (e.g. *PKR 100 entry ticket*) from estimated public spend (e.g. *~PKR 150 est. per person for food & tea*).
   - Labeled promotional vouchers as *"Demo Simulation"* for hackathon testing with clear discount pills.
   - Clean location and Google Maps section with live ratings and direct Maps link.
   - Preserved sticky footer with *"Close"* and *"Add to My Day"*.
4. **Page-Level Enhancements**:
   - Removed unnecessary *"Peshawar Travel Discovery"* pill.
   - Simplified header introduction and search placeholder (*"Search places, stories, or food (e.g. Sethi, Karahi, Qissa Khwani)..."*).
   - Replaced technical *"Ground Truth"* jargon with an accurate *"Visitor Note"*.
   - Dynamic destination counts: `{experiences.length} spots matching • {totalCount} total` and dynamic *"Show All {totalCount} Spots"* on empty states.
5. **Authentic Photography & Cultural Placeholder**:
   - Replaced universal Sethi House fallback with a dedicated vector cultural placeholder (`client/public/assets/images/cultural-placeholder.svg`) featuring a Mughal/Gandharan architectural arch, jali lattice, and warm terracotta/amber tones.
   - Ensured unrelated destination photographs are never used as fallbacks.
6. **Everyday English Copywriting (`client/src/utils/friendlyCopy.ts`)**:
   - Curated warm, concise, everyday English descriptions and local insider tips for all 32 Peshawar spots without academic verbosity or technical jargon.
7. **Playwright Visual & Regression Verification**:
   - Desktop (`1280x800`) and Mobile (`375x812`) verified in Playwright: card grid, modal display, filter popover, pagination, and planner integration.
   - Production build (`npm run build`) succeeded with zero errors.

---

## Stage 4.8: Plan Page Polish & Controls Refinement

### Key Refinements Completed:
1. **Interest Cards Simplification (`client/src/pages/Plan.tsx`)**:
   - Clear, punchy labels: *"Heritage"*, *"Food & Dining"*, *"Bazaars & Craft"*, *"Nature & Parks"*, *"Chai & Baithak"*, *"Family Fun"*.
   - Compact, non-truncated secondary descriptions (`Historic sites, havelis & gates`, `Shinwari karahi & chapli kabab`, `Handmade chappals & brassware`, `Lakes, gardens & open vistas`, `Traditional green tea & stalls`, `Parks, play areas & rides`).
   - Standardized uniform card height (`min-h-[72px]`) ensuring visual balance across grid layouts.
   - Expressive brand colors with distinct icons (amber Landmark, crimson UtensilsCrossed, indigo ShoppingBag, emerald Trees, orange Coffee, cyan Compass) and unmistakable checkmark badges on active selections.
2. **Budget Input & Slider Synchronization**:
   - Formatted manual input with standard comma separators (e.g., `7,500`) using `toLocaleString()`.
   - Removed native number stepper arrows via `type="text" inputMode="numeric"`.
   - Replaced browser-default clunky grey thumb and raw track with a custom **Modern Range Slider** (`.modern-range-slider`):
     - Smooth pill-shaped 8px track with real-time dynamic gradient fill (`#1A73E8` DevFest blue on filled range, warm `#E7E5E4` stone on remainder).
     - Elevated 22px circular white thumb with crisp DevFest blue border, depth shadow, and interactive ripple hover/focus/active scaling effects.
   - Bidirectional synchronization between manual typing, the range slider, and quick amount chips (`PKR 5,000`, `7,500`, `10,000`, `15,000`, `22,000`).
   - Cleaned per-person budget display to eliminate repetitive calculations from header cards.
3. **Copywriting Humanization & Contrast Calibration**:
   - Clean, friendly, natural conversational English throughout:
     - Header: *"Plan your day"* with subtitle *"Tell us a bit about your visit to Peshawar. We'll pick the right spots, check opening times, and map your day."*
     - Natural question section headings: *"Who's coming?"*, *"What do you enjoy?"*, *"What's your budget?"*, *"When are you going?"*, *"Make it your own"*.
     - Replaced technical *"Deterministic Verification Engine"* guarantees with truthful, transparent notices.
   - Boosted secondary text contrast from low-contrast `text-stone-400` to readable `text-stone-600` and `text-stone-700`.
4. **Optional Compact Travel Style**:
   - Reduced prominence of pacing controls to optional segmented pills labeled *"Travel style (optional) — Default: Balanced"*.
   - Retained full functionality across *"Balanced (Sights & food)"*, *"Heritage (More history)"*, and *"Culinary (More dining)"*.
5. **Trip Summary Simplification**:
   - Removed the unnecessary *"Live Preview"* badge and unsubstantiated verification claims beneath the CTA button in the desktop sidebar.
   - Clean, readable cost and duration breakdowns that update in real-time.
6. **Contextual Weather Badge & Navbar CTA Cleanup**:
   - Updated `client/src/components/common/WeatherBadge.tsx` to accept `targetDate?: string` and match against the selected visit date or 7-day forecast. Hides gracefully if the visit date exceeds the forecast horizon.
   - Updated `client/src/components/common/Navbar.tsx` to hide the redundant right-aligned *"Plan my day"* CTA when already on the Plan page, preserving navigation purity and layout balance.
7. **Strict Contextual Error Categorization**:
   - Implemented `errorType` state (`'budget' | 'network' | 'validation'`).
   - Avoids false budget suggestions: timing errors (e.g., return time earlier than departure time) display clear time corrections without budget adjustment buttons.
   - Budget errors display contextual *"Increase budget by PKR 2,500"* quick actions.
8. **Responsive Layouts & Playwright Verification**:
   - Desktop (`1280x800`) and mobile (`375x812`) viewports verified using Playwright.
   - Mobile sticky bottom planning bar (`3 travelers • 8h 30m | PKR 7,500` + *"Plan my day"* button) validated for thumb-friendly interaction.
   - Verified end-to-end plan generation transitioning smoothly to `/results`.
   - Production build (`npm run build`) succeeded with zero errors.
   - Updated screenshots saved to `docs/screenshots/refined-desktop-plan.png`, `docs/screenshots/refined-mobile-plan.png`, `docs/screenshots/04-desktop-plan.png`, and `docs/screenshots/11-mobile-plan.png`.

---

## Stage 4.9: Results Page Welcoming Redesign

### Key Refinements Completed:
1. **Side-by-Side Day Plan Comparison Cards (`client/src/pages/Results.tsx`)**:
   - Replaced multi-step configuration panels with two clean, easily comparable cards showing short name, estimated group cost, duration, and stops count.
   - Selection mechanism cleanly toggles active schedule and metrics with interactive visual feedback (`ring-2 ring-[#1A73E8]/20`).
2. **Photography-First Timeline**:
   - Authentic destination photography thumbnail with stop number badge and unobtrusive author attribution.
   - Sequential stops connected by clear transit legs (Zu BRT, walking, or cab) with transit duration and cost.
3. **Desktop Sticky Summary Sidebar & Mobile Bottom Action Bar**:
   - 8-column schedule layout paired with a 4-column desktop sticky summary (`top-24`).
   - Mobile floating action bar (`fixed bottom-0 z-30`) showing plan cost, remaining budget, and prominent "Start journey" button.
4. **Suppression of Full Footer on Results**:
   - Aligned Results with the Plan page in `App.tsx` (`activeTab !== 'plan' && activeTab !== 'results'`), preventing footer occlusion behind sticky action bars.

---

## Stage 4.10: Targeted Simplification & Navbar Weather Integration

### Key Refinements Completed:
1. **De-Cluttering & Information Architecture Polish (`client/src/pages/Results.tsx`)**:
   - **Removed unnecessary clutter**: Eliminated *"Opening hours and routes verified"* badge above heading, redundant *"Compare plans"* subheadings and selection prompt, yellow *"Best for"* boxes, pacing & rhythm paragraph, and redundant budget percentage text (`{budgetPercent}% used`).
   - **Header cleanup**: Replaced technical report titles with warm, welcoming English: *"Your day plans"* and *"We put together two routes for your trip to Peshawar. Compare both options below and pick the schedule that fits your pace."*
   - **Suppressed redundant actions**: Navbar hides the *"Plan my day"* CTA when on Results or Plan, eliminating repeated buttons across navbar, header, and sidebar.
2. **Simplified, Clickable Destination Cards (`client/src/components/itinerary/DestinationTimelineCard.tsx`)**:
   - Extracted into a clean, reusable component showing strictly: photograph, destination name, neighborhood, visit timings, and estimated group cost.
   - Stripped historical descriptions and pacing notes from destination cards, keeping the timeline visually focused and photography-first.
   - Made every destination card fully clickable with keyboard accessibility and hover feedback (`role="button"`, `tabIndex={0}`).
3. **Shared Destination Details Modal (`client/src/components/common/DestinationModal.tsx`)**:
   - Reused the rich Explore destination modal across Explore, Results, and upcoming Journey pages.
   - Shows complete cultural story, authentic photography, visiting details (entry ticket vs estimated spend, operating hours, Zu BRT station, accessibility with exertion level), demo simulation offers, and verified Google Places ratings with direct Google Maps link.
   - Intelligently hides *"Add to My Day"* when opened from Results (`isAlreadyAdded={true}`), rendering a crisp *"Included in day plan"* badge.
   - Prefetched and cached experiences in memory (`client/src/utils/experiences.ts`) for zero-delay modal opening.
4. **Dynamic Weather Integration in Navbar (`client/src/components/common/NavbarWeather.tsx`)**:
   - Created a compact dynamic weather icon and temperature pill embedded into the Navbar on both desktop and mobile (`12°C Clear Sky`).
   - Clicking opens an elegant popover dropdown detailing current temperature, feels-like temperature, condition, humidity, wind speed, live advisory, and data source.
   - Created `client/src/utils/useWeather.ts` singleton cache ensuring only ONE fetch to `/api/weather` across all components without duplicate requests.
   - Removed standalone current weather banners from Explore and Results, preserving only relevant weather disruption warnings (e.g. rain advisory on trip date).
5. **Unified Typography & Copywriting**:
   - Consistent `Plus Jakarta Sans` typography applied across all labels, prices, and timings, replacing discordant monospace overrides.
   - Short, destination-focused plan titles (*"Old City & Heritage"*, *"Peshawar Highlights"*) with concise summaries based on actual stops.
6. **Playwright Visual Verification**:
   - Inspected desktop (`1280x900`) and mobile (`375x812`) viewports.
   - Verified weather popover toggle, destination modal opening and closing, plan switching (Plan 01 ↔ Plan 02), and "Start journey" navigation to `/journey`.
   - Updated screenshots saved to `docs/screenshots/refined-desktop-results.png`, `docs/screenshots/refined-mobile-results.png`, and `docs/screenshots/05-desktop-results.png`.

---

## Stage 4.11: Targeted Results & Routing Corrections

### Key Refinements Completed:
1. **Navbar Navigation & Active State Alignment (`client/src/components/common/Navbar.tsx`)**:
   - Highlighted *"Plan a day"* tab with active border and indicator bar when viewing the Results page (`activeTab === 'plan' || activeTab === 'results'`) on both desktop navigation and the mobile slide-out drawer.
2. **Elevated Weather Pill Styling & Periodic Cache Invalidation (`client/src/components/common/NavbarWeather.tsx`, `client/src/utils/useWeather.ts`)**:
   - Redesigned weather pill with subtle borders, active ring highlights when open, and responsive hover scaling.
   - Elevated popover dropdown with DevFest accent bar, live badge indicator, manual refresh action with spin animation, and metric cards for humidity and wind speed.
   - Implemented a 10-minute cache TTL (`WEATHER_CACHE_TTL_MS = 600000`) and background interval timer in `useWeather.ts` to ensure periodic updates while preventing duplicate in-flight network requests.
3. **Interactive Selectable Plan Cards (`client/src/pages/Results.tsx`)**:
   - Made unselected comparison cards clearly actionable with interactive visual feedback: hover lift, border highlight, a prominent *"View this plan"* CTA badge, and a bottom *"Click to switch to this plan"* prompt.
4. **Duplicate Link Removal**:
   - Removed the redundant *"Edit plan"* text link below the prominent *"Start journey"* button in the desktop sticky summary sidebar, leaving a single clear "Edit preferences" secondary action.
5. **Concise Transit Labels & Accurate Duration Formatting (`client/src/components/itinerary/DestinationTimelineCard.tsx`, `server/src/data/transit.ts`)**:
   - Shortened transit mode names to concise, standard terms: `Zu BRT`, `Walking`, and `Rickshaw`.
   - Formatted all schedule durations consistently into readable hours and minutes (e.g. `5 hr 18 min total`, `1 hr 20 min`, `45 min`).
   - Removed redundant category badges (`HERITAGE`, `FOOD`, etc.) from destination cards.
6. **Accessibility Truthfulness: Checked vs Satisfied (`server/src/engine/planner.ts`, `client/src/pages/Results.tsx`)**:
   - Investigated why "Step-free routes checked" was displayed on routes containing inaccessible havelis such as Sethi House.
   - Added `isStepFree` to `Itinerary` and `isWheelchairAccessible` / `isElderlyFriendly` to `ItineraryStop`. Evaluated whether all stops in a route satisfy step-free criteria.
   - Results page now truthfully distinguishes between accessibility checks running vs step-free criteria being satisfied: displays amber badge *"Accessibility checked • Historical stairs present"* with exact notes when stairs are present, and green *"Step-free verified"* only when all stops are fully accessible.
7. **Zu BRT Identical Boarding/Alighting Root-Cause Fix (`server/src/data/transit.ts`)**:
   - Corrected BRT routing generator condition at the source: `if (originStation.id !== destStation.id && (roadDistanceKm >= 1.2 || origin.area !== destination.area))`.
   - Prevents identical boarding and alighting stations for close intra-cluster stops, calculating realistic fares, durations, and routes without masking data.
8. **Context-Aware Dynamic Plan Titles (`client/src/pages/Results.tsx`)**:
   - Replaced misleading static titles (such as "Food & Chai Walk" on heritage/BRT plans) with a dynamic title generator `getShortPlanTitle` inspecting actual stop categories and transit modes (e.g. *"Heritage & Flavors via Zu BRT"*).
9. **Simulated & Estimated Data Transparency (`client/src/components/common/DestinationModal.tsx`)**:
   - Clearly labeled simulated promotional offers with *"Simulated Partner Offer (Demo)"* and operational details with *"Estimated operational details (modeled for demonstration)"*.
10. **Playwright Visual Verification & Deliverables**:
    - Inspected desktop (`1280x900`) and mobile (`375x812`) viewports using Playwright.
    - Verified proper duration formatting, concise transit pills, amber accessibility notice, interactive plan card switching, and active navbar indicators.
    - Updated screenshots saved to `docs/screenshots/05-desktop-results.png`, `docs/screenshots/05-mobile-results.png`, `docs/screenshots/refined-desktop-results.png`, and `docs/screenshots/refined-mobile-results.png`.

---

## Stage 4.12: My Journey Complete Travel Companion Redesign

### Key Refinements Completed:
1. **Primary Focus on Current Destination (`client/src/pages/Journey.tsx`)**:
   - Transformed the current stop into a prominent hero card at the top of the journey schedule.
   - Includes authentic photography, author attribution pill, scheduled visit timings with duration, neighborhood, planned group cost, and concise activity highlights.
   - Integrated an inline spending input (pre-filled with the stop's estimated cost) and a prominent `"Complete stop & next"` button, allowing travelers to accurately log real spending stop-by-stop.
2. **Simplified Journey Timeline with Component Reuse**:
   - Reused `DestinationTimelineCard` and `DestinationModal` across the journey view.
   - Clearly distinguishes between **Visited** (green check badge, visited pill), **Current stop** (blue badge, active pulse ring), and **Upcoming** destinations.
   - Kept cards compact and clickable: clicking any stop immediately launches the shared `DestinationModal` with complete historical stories, facilities, and Google Maps directions.
   - Avoided unnecessary completion buttons on future stops.
   - Preserved all transit legs (`Zu BRT`, `Walking`, `Rickshaw` with duration, fare, and station information).
3. **Streamlined Budget Tracking**:
   - Two-column responsive desktop layout with sticky right sidebar.
   - Clean financial summary: actual spent so far, remaining budget, and an intuitive progress bar that updates dynamically with every completed stop.
4. **Welcoming AI Replanning ("Something changed?")**:
   - Replaced the bulky dark replanning section with a warm, friendly card styled in Rawaan's cultural editorial aesthetic.
   - Clean modal dialog featuring everyday English disruption scenarios:
     - 🌧️ **Heavy rain** (`rain`) — "Switch to sheltered indoor spots"
     - 🚪 **Venue closed** (`venue_closure`) — "Replace a closed landmark"
     - 🚗 **Heavy traffic delay** (`traffic_congestion`) — "Adjust route to avoid traffic jams"
     - 🎟️ **Offer unavailable** (`expired_offer`) — "Recalculate budget if voucher was rejected"
     - 🌧️🚪 **Rain + closed venue** (`combined_rain_and_closure`) — "Handle rain and a closed stop together"
   - Context-aware badge distinguishing live detected rain in Peshawar from traveler-reported situations.
   - Clear revised plan review card showing why the plan changed, cost impact (`+PKR` / `-PKR`), time adjustment, and bulleted substitution list with explicit accept/decline controls.
   - Preserves completed stops, actual spending, and journey progress during revisions.
5. **Welcoming Journey States & Persistence**:
   - **Empty State:** When visiting `/journey` without an active session, renders a warm greeting (*"Ready to explore Peshawar?"*), clear CTAs to plan a day or explore spots, and a *"Preview sample journey"* option for instant review.
   - **Completed State:** Once all stops are visited, displays an accomplishment card celebrating the completed journey with a full budget and stop recap.
   - **State Persistence:** Journey sessions remain persisted in `localStorage` across page reloads.
   - Moved restart/reset controls into a secondary header action with a safety confirmation dialog.
6. **Global Navbar Cleanup & Footer Suppression**:
   - Removed the redundant *"Plan my day"* CTA button from the navbar globally across desktop and mobile menus, keeping navigation clean and centered.
   - Suppressed the full footer on the Journey page in `App.tsx` (`activeTab !== 'journey'`), prioritizing mobile usability and preventing visual clutter.
   - Removed duplicate weather indicators from the Journey body (relocated to the global navbar).
7. **Playwright Visual Verification**:
   - Inspected desktop (`1280x900`) and mobile (`375x812`) viewports.
   - Verified empty state, sample journey loading, stop completion with spend logging, details modal launch, replanning modal execution, and revised plan review.
   - Screenshots captured and saved to `docs/screenshots/06-desktop-journey.png`, `docs/screenshots/07-desktop-replan-proposal.png`, `docs/screenshots/08-mobile-journey.png`, `docs/screenshots/refined-desktop-journey.png`, `docs/screenshots/refined-desktop-journey-replan.png`, and `docs/screenshots/refined-mobile-journey.png`.

---

## Detailed Stage 4.13 Checklist — Final Journey & Adaptive Replanning Refinement
1. **Journey Experience Simplification (`client/src/pages/Journey.tsx`)**:
   - [x] Standardized main heading to `"My journey"` across desktop and mobile.
   - [x] Eliminated technical badges, internal IDs, and "(Adaptive Revision)" clutter.
   - [x] Made the current destination the solitary Hero focus; eliminated duplicate destination cards in the timeline.
   - [x] Made completed stops collapsible (collapsed by default with stop count summary) and upcoming stops compact rows.
   - [x] Destination details accessible via shared `DestinationModal` with rich history and facility info.
   - [x] Streamlined actual spending recording: prefilled with activity + travel cost and one-click "Mark visited & continue".
   - [x] Simplified trip budget tracker: Spent vs. Remaining in clear PKR with clean progress percentage.
   - [x] Prominent "Change my plan" button on both desktop and mobile viewports.
   - [x] Moved reset progress button to a discreet icon with modal confirmation.
   - [x] Removed hardcoded sample journey option (`DEFAULT_ITINERARY`); empty state prompts travelers to plan a day.
2. **Simplified Disruption Reporting**:
   - [x] Intuitive reporting options: Rain, A place is closed, Traffic or delays, Offer unavailable, Multiple problems.
   - [x] Added destination selector: allows selecting any affected stop across the itinerary, not assuming current stop is always affected.
   - [x] Simple optional notes field with automatic preset descriptions; no technical forms or unnecessary inputs.
3. **Adaptive Replanning Engine Corrections (`server/src/engine/replanning.ts` & `server/src/agent/gemini.ts`)**:
   - [x] **Stop Partitioning Fix:** Corrected `completedCount` derivation (`completedStopCount ?? (currentStopNumber > 1 ? currentStopNumber - 1 : 0)`) so the active stop is treated as upcoming/disrupted rather than completed.
   - [x] **Timeline & Arrival Fix:** Calculated `runningTime` as `Math.max(lastCompletedStop.departureTime, disruption.currentTime)`, preventing subsequent arrivals from being scheduled earlier than earlier departures (resolving the 10:50 AM departure vs. 09:56 AM arrival bug).
   - [x] **Closed Venue Exclusion:** Added `excludedIds` set containing all reported closed venue IDs to candidate filtering, guaranteeing closed places are never chosen as replacements.
   - [x] **Gemini Agent Replanning Context:** Passed day of week, group size, mobility constraints, excluded IDs, and affected stop details to Gemini prompt; added fuzzy name-to-ID resolver for landmark names returned by Gemini to prevent unnecessary fallback.
   - [x] **Clean User-Facing Diffs:** Formatted `whyChanged` in plain English; populated structured `removedStops`, `replacementStops`, `timingAdjustments`, and `preservedCompletedStops`.
4. **Redesigned Updated Plan Review**:
   - [x] Concise, visually clear comparison card showing removed destinations + human-readable reasons.
   - [x] Replacement destinations displayed with authentic photography and author attribution.
   - [x] Upcoming stops schedule adjustments and arrival/departure times.
   - [x] Financial impact: preserved actual spending, revised estimated total, and remaining budget.
   - [x] Confirmation of preserved completed activities and expenses.
   - [x] Replaced confusing options with two simple actions: "Use updated plan" and "Keep original plan".
   - [x] Progressive disclosure: technical AI attribution and validation details housed in an optional collapsible section.
5. **Playwright Visual Verification**:
   - [x] Verified desktop Journey page (`docs/screenshots/desktop-journey.png`).
   - [x] Verified mobile Journey page (`docs/screenshots/mobile-journey.png`).
   - [x] Verified disruption reporting modal (`docs/screenshots/disruption-reporting-modal.png`).
   - [x] Verified updated plan review with authentic replacement photography (`docs/screenshots/updated-plan-review.png`).
   - [x] Verified Journey after accepting the updated plan (`docs/screenshots/journey-after-replan.png`).

---

## Detailed Stage 4.14 Checklist — Final Journey Polish & Transport Consistency
1. **Compact Journey Layout**:
   - [x] Reduced height, padding, and unnecessary whitespace of the current destination card.
   - [x] Removed lengthy historical descriptions from the active card (retaining rich history in the shared `DestinationModal`).
   - [x] Retained authentic photograph, destination name, timing, estimated cost, directions/modal trigger, spending input, and "Mark visited & continue" action.
   - [x] Kept budget tracker compact and easily accessible on mobile (`order-first lg:order-last`).
   - [x] Cleaned up duplicate disruption reporting buttons, leaving only "Change my plan".
2. **Connected Destination Timeline**:
   - [x] Refactored upcoming stops into a compact, visually connected travel timeline.
   - [x] Added small, consistently sized (`w-12 h-12`) authentic destination thumbnails.
   - [x] Connected stops using a subtle vertical timeline connector with numbered stop indicators.
   - [x] Restored compact transport information between destinations (transport mode, travel duration, estimated fare).
   - [x] Made entire destination rows tappable to open the shared destination details modal without separate buttons.
   - [x] Maintained collapsible completed destinations with summary count.
3. **Journey Management Menu**:
   - [x] Replaced standalone reset icon with a discreet three-dot menu button.
   - [x] Implemented "Restart journey" option (resets progress and spend while keeping the plan) with confirmation dialog.
   - [x] Implemented "End journey" option (ends the active trip, displays clean summary, and allows planning another day) with confirmation dialog.
   - [x] Implemented proper `localStorage` cleanup (`rawaan_journey_session` and `rawaan_selected_itinerary`) so ended or cleared journeys do not reappear on refresh.
4. **Strict Transport Preference Handling**:
   - [x] Preserved original `allowBrt` preference throughout planning (`PlanRequest`), itinerary assembly (`Itinerary`), journey tracking (`JourneySession`), local storage persistence, and adaptive replanning (`ReplanRequest`).
   - [x] When BRT is disabled, strictly filtered out all BRT options in `selectBestTransit()` to guarantee no BRT route or fallback is ever returned.
   - [x] In the adaptive replanning engine, extracted `allowBrt` from request and original itinerary; eliminated all hardcoded `preferBrt = true` calls.
   - [x] Updated `traffic_congestion` disruption scenario to respect `allowBrt` without forcing BRT onto travelers who opted out.
   - [x] Displayed actual calculated transit mode, duration, and fare from backend telemetry rather than hardcoded labels.
5. **Compilation & Visual Inspection**:
   - [x] TypeScript compilation: 0 errors across server and client.
   - [x] Vite production client build: succeeded cleanly with 0 errors.
   - [x] Captured updated desktop and mobile screenshots saved to `docs/screenshots/journey-desktop.png` and `docs/screenshots/journey-mobile.png`.

---

## Detailed Stage 5.1 Checklist — Comprehensive Functional Verification & Pre-Deployment Freeze
1. **Implementation Checkpoint & Test Suite Audit**:
   - [x] Working tree verified clean and synchronized with GitHub remote `origin/main` at commit `04ca289`.
   - [x] Investigated test suite count discrepancy (86 vs 84 vs 89): resolved conditional assertions on deterministic fallback engine when running under live Google Cloud ADC.
   - [x] Expanded test runner with Section 16 (Multi-Destination Preferences, BRT Opt-Out, Proximity Ordering) for a total of **89 / 89 tests passing (100%)**.
2. **Automated Backend Verification (89 / 89 Passed)**:
   - [x] Verified experience dataset (32 authentic locations across 6 clusters).
   - [x] Verified transit modeling (10 Zu BRT stations, distance matrix, July 2025 fare tariff).
   - [x] Verified deterministic validation engine (group math, Jummah prayer window, operating hours, accessibility).
   - [x] Verified multi-destination planning with nearest-neighbor proximity ordering (`injectRequestedIntoIds`).
   - [x] Verified BRT opt-out strictly respected across all transit selections and disruption recovery.
   - [x] Verified dual itinerary generation with 0 duplicate stops and $\ge 4$ stops each.
   - [x] Verified adaptive replanning across all disruption types (rain, closures, delays, overspending, combined).
   - [x] Verified invalid budget rejection ($\le$ PKR 500 ceiling).
3. **Live API Acceptance Checks (6 / 6 Services Verified)**:
   - [x] **Open-Meteo Weather API:** Verified HTTP 200 OK live response (Peshawar: 9.7°C, Clear Sky, isRaining: false).
   - [x] **Google Places API (New):** Verified HTTP 200 OK live response for Sethi House (`ChIJz2xI2I_T2jgRPv0I2UisKzU`, rating 4.5, 73 reviews, OPERATIONAL).
   - [x] **Google Places Photos API (New):** Verified HTTP 200 OK with `skipHttpRedirect=true`, direct CDN URI resolved, author attribution preserved ("Abdul Jalil Sethi house").
   - [x] **Google Maps Platform Data Compliance:** Verified strictly in-memory caching with 24-hour TTL (compliant with <30-day Google policy), zero disk or database persistence of Places/Photos, photographer attribution preserved and rendered.
   - [x] **Google Routes API:** Verified HTTP 200 OK live computeRoutes response (3.6 km, 13 min, source `google-routes-live`).
   - [x] **Vertex AI with ADC:** Verified live Gemini function calling via `@google/genai` v3.12.0 using `gemini-3.5-flash-lite`, 5 tool calls executed, dual valid plans returned with thought signatures preserved.
   - [x] **TransPeshawar Zu BRT:** Verified official July 2025 distance-based fare tariff (PKR 140 for 5 passengers across 2 zones).
4. **Playwright End-to-End Testing (Explore, Plan, Results, Journey)**:
   - [x] **Explore:** Filtered and searched destinations, viewed details modal with Places links, selected multiple destinations (Sethi House + Peshawar Museum), tested deselection, and navigated to Plan with selections.
   - [x] **Plan:** Verified selected destinations displayed as removable pills, removed Sethi House (due to steep stairs for senior), configured 5 family members (2 adults, 2 children, 1 senior with limited mobility), enabled step-free accessible routes, set PKR 8,000 budget, generated dual itineraries.
   - [x] **Results:** Compared Plan 01 (PKR 5,885, 4 stops, 100% step-free verified) and Plan 02 (PKR 2,388, 4 distinct stops); opened stop customization modal; tested destination replacement; captured screenshot `docs/screenshots/01-plan-generation-results.png`.
   - [x] **Journey Start & Spend Logging:** Started Plan 01, verified "My journey" nav item appeared, logged PKR 600 actual spend for Stop 1 (Peshawar Museum), marked stop visited; captured screenshot `docs/screenshots/02-journey-stop1-completed.png`.
   - [x] **Disruption Reporting:** Reported combined midday heavy rain and venue closure for upcoming Stop 2; captured screenshot `docs/screenshots/03-disruption-reporting-modal.png`.
   - [x] **Adaptive Replanning Review & Acceptance:** Verified proposed plan diff (removed Qissa Khwani Bazaar, added indoor accessible Jalil Kabab House, retimed Namak Mandi and Gor Khatri, preserved visited Stop 1 and PKR 600 spend, revised total PKR 7,276 within PKR 8,000 budget); accepted updated plan; captured screenshot `docs/screenshots/04-journey-replan-accepted.png`.
   - [x] **Journey Lifecycle & Cleanup:** Concluded active journey via three-dot menu "End journey"; verified navigation redirected to `/plan`, "My journey" nav link disappeared, and local storage state was wiped clean so refreshing does not restore stale trip.
5. **Responsive & Production Build Readiness**:
   - [x] **Responsive Layout:** Verified zero horizontal overflow on desktop (1280x900, `hasHorizontalOverflow: false`) and mobile (375x812, `hasHorizontalOverflow: false` with flex-wrapped header container).
   - [x] **Production Compilation:** `npm run build` executed cleanly in 10.57s (client: 467 kB JS gzip 121 kB, 95 kB CSS; server: compiled to `server/dist`).
   - [x] **Secret Hygiene:** Scanned client bundle (`client/dist/assets/*.js`) for API keys and environment secrets — 0 leaked credentials.
   - [x] **Container Readiness:** Inspected Dockerfile (multi-stage Node 22 Alpine, port 8080 Cloud Run compliance), verified `/api/health` JSON payload and SPA fallback.

---

## Detailed Stage 5.2 Checklist — Official Brand Identity & Logo Asset Integration
1. **Asset Processing & Optimization (`scripts/generate-logo-assets.cjs`)**:
   - [x] Inspected master uploaded image (`media_1798548094618_81c800ca.png`): verified transparent RGBA background with zero black pixel bleed.
   - [x] Extracted trimmed full logo ($1745 \times 492$, aspect ratio $3.547:1$) containing the blue architectural archway, green mountain/roof, golden fortress gate, blue river/road, deep navy "Rawaan" typography (`#091C2F`), DevFest spectrum pills (blue, green, yellow, red), and dark navy Urdu calligraphy "رواں" with golden swoosh accent.
   - [x] Generated optimized 2x WebP (`client/public/assets/rawaan/logo/rawaan-logo.webp`, 82 kB) and PNG (`client/public/assets/rawaan/logo/rawaan-logo.png`, 43 kB) and full HD archive (`rawaan-logo-hd.png`).
2. **Standalone Symbol, Favicon & App Icons**:
   - [x] Extracted standalone architectural gateway symbol ($394 \times 492$) from $x = 152..545$.
   - [x] Centered symbol inside a clean $512 \times 512$ square master canvas with balanced breathing margins.
   - [x] Generated multi-density favicons and app icons:
     - `client/public/favicon.ico` (32x32 multi-resolution ICO)
     - `client/public/favicon-32x32.png` (32x32 PNG)
     - `client/public/favicon-16x16.png` (16x16 PNG)
     - `client/public/apple-touch-icon.png` (180x180 PNG)
     - `client/public/android-chrome-192x192.png` (192x192 PNG)
     - `client/public/android-chrome-512x512.png` (512x512 PNG)
     - `client/public/assets/rawaan/logo/rawaan-symbol.webp` & `rawaan-symbol.png`
   - [x] Updated `client/index.html` with explicit `<link rel="icon">` and `<link rel="apple-touch-icon">` tags, removing defunct `/vite.svg` reference.
3. **Application Component Integration**:
   - [x] Updated `RawaanBrandmark` in `client/src/components/common/CulturalGraphics.tsx` to render responsive `<picture>` with WebP and PNG sources, retaining true colors, typography, proportions, and transparent background.
   - [x] Configured calibrated height scales:
     - Compact (footer quick links): `h-6 sm:h-7` (24px to 28px).
     - Standard (desktop navbar & main footer): `h-8 sm:h-9 lg:h-10` (32px to 40px, scaling proportionally with `w-auto`).
   - [x] Verified Navbar button flex alignment in `client/src/components/common/Navbar.tsx`.
4. **Visual & Production Verification**:
   - [x] Desktop browser verification: confirmed crisp rendering at $142 \times 40$ in Navbar and Footer.
   - [x] Mobile browser verification: confirmed crisp rendering at $113 \times 32$ with zero horizontal overflow.
   - [x] Production compilation: `npm run build` completed cleanly in 5.45s with 0 errors.
   - [x] Captured visual evidence screenshots:
     - `docs/screenshots/logo-update-desktop-navbar.png`
     - `docs/screenshots/logo-update-desktop-footer.png`
     - `docs/screenshots/logo-update-mobile-navbar.png`










