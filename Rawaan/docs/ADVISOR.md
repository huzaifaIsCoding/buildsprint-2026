# External Advisor Log (ChatGPT / Reviewer Alignment)

## Purpose of this Document
This file captures critical technical trade-offs, architecture decisions, review notes, and alignment records for our external advisor (ChatGPT) and product owner.

---

## Stage 2 Advisor Review & Critical Corrections

### 1. Genuine AI Planning & Personalization
- **Finding:** In `planner.ts`, Gemini's generated result was previously discarded in favor of two hardcoded itinerary arrays, and itineraries did not adapt to user interests, preferences, group composition, or budget.
- **Correction Implemented:**
  - Integrated a complete two-tier planning architecture:
    1. **Gemini Agent Platform Live Function Calling:** When authenticated with Google Cloud ADC, Gemini (`gemini-2.5-flash`) executes an interactive tool-grounded function calling loop (`discoverExperiences`, `checkVenueAvailability`, `validateOfferSavings`, `calculateTransitRoute`), returning candidate experience sequences, narratives, and trade-offs.
    2. **Deterministic Validation & Scoring Authority:** Every candidate stop sequence (whether from Gemini or deterministic candidate curation) is deterministically validated for opening hours, Friday prayer breaks, accessibility, exact group PKR math, and travel feasibility.
    3. **Dynamic Personalization:** When running in deterministic mode (or as candidate generation for tools), user `interests` (`food`, `heritage`, `nature`, `recreation`, `craft`, `social`, `business`) dynamically score and curate distinct thematic routes. A culinary/social group receives a Dastarkhwan & Bazaar Gastronomy Trail; a nature group receives a Green Oasis Promenade; a heritage group receives a Gandhara & Caravanserai Trail.
  - Verification confirmed that different interests yield distinct routes with 0 overlapping stops between pure food and pure nature profiles.

### 2. Adaptive Replanning & Accurate Cost Math
- **Finding:** The prior replanning engine was synchronous, did not invoke Gemini, and did not correctly incorporate actual completed spending into revised totals.
- **Correction Implemented:**
  - Transformed `handleAdaptiveReplanning` into an async engine with optional Gemini Live Replanning assistance (`executeLiveGeminiReplanning`).
  - **Accurate Cost Math:** The revised total cost is calculated strictly as:
    $$\text{Revised Total Cost} = \text{Actual Completed Spending} + \sum \text{Projected Remaining Activity Costs} + \sum \text{Projected Remaining Transit Costs}$$
  - **Constraint Enforcement:** If actual spending already exceeds the budget ceiling, or if revised costs/timing violate constraints, the engine **never** returns `success: true`. It returns `success: false` with actionable diagnostic reasons.
  - **Combined Disruption Support:** Added support for `combined_rain_and_closure` (e.g., simultaneous rain flooding outdoor parks and early closure of an indoor venue), preserving completed stops and replacing all affected stops with verified indoor alternatives.

### 3. Timeline Validation with Calculated Transit Durations
- **Finding:** Itinerary assembly and replanning previously used fixed 15-minute buffers instead of calculated transit times.
- **Correction Implemented:**
  - Replaced all fixed gaps with calculated transit durations from Zu Peshawar BRT, ride-hailing, or walking estimators (`calculateTransitOptions` -> `selectBestTransit`).
  - Stop arrival time is calculated as:
    $$\text{Arrival Time}_{\text{Stop } i} = \text{Departure Time}_{\text{Stop } i-1} + \text{Transit Duration}(\text{Stop } i-1 \rightarrow \text{Stop } i)$$
  - Across distant clusters (e.g. Saddar Cantt to Hayatabad or Ring Road), transit durations of 25–40 minutes are accurately reflected in sequential timelines.
  - Arrival and departure times are checked against venue opening hours and the traveler's requested end time (`groupProfile.endTime`).

### 4. Promotional Offer Validity on Planned Visit Date
- **Finding:** Promotional offers were evaluated against the server's ambient `new Date()` instead of the traveler's planned visit date.
- **Correction Implemented:**
  - Added `plannedVisitDate` (ISO format, e.g. `'2026-12-28'`) to `GroupProfile`.
  - `evaluateBestOffer` strictly validates expiration dates against `plannedVisitDate`. Offers expired on the visit date (tested with `'2028-06-01'`) are rejected, gracefully falling back to standard pricing.
  - Enforces all structured restrictions: valid days of week, time windows, minimum group size, and minimum spending thresholds.

### 5. Google Cloud Server-Side Agent Platform (ADC) Authentication
- **Finding:** The application had an unintended `GEMINI_API_KEY` fallback and reported `liveIntegration: true` simply when environment variables were detected.
- **Correction Implemented:**
  - Completely removed the `GEMINI_API_KEY` and `GOOGLE_API_KEY` fallbacks.
  - Standardized on Google Cloud Vertex AI / Agent Platform server-side authentication using Application Default Credentials (ADC), `GOOGLE_CLOUD_PROJECT`, and global location (`GOOGLE_CLOUD_LOCATION=global`).
  - **Truthful AI Attribution:** `detectAuthStatus()` reports `liveIntegration: false` until a live request actually succeeds. It distinguishes between:
    - Configured credentials detected vs. not detected.
    - Live Gemini request attempted and succeeded (`engine: 'gemini-vertex'`).
    - Deterministic fallback authority engaged (`engine: 'deterministic-fallback'`).

---

## Shortest Safe Setup Instructions for Local Google Cloud ADC

To authenticate Rawaan locally against Google Cloud Vertex AI / Agent Platform without committing secrets:

1. **Option A (gcloud CLI - Recommended if gcloud is installed):**
   ```bash
   gcloud auth application-default login
   export GOOGLE_CLOUD_PROJECT="your-gcp-project-id"
   export GOOGLE_CLOUD_LOCATION="global"
   export GOOGLE_GENAI_USE_VERTEXAI="true"
   ```

2. **Option B (Service Account Key File):**
   Download a service account JSON key with `roles/aiplatform.user` on your designated project and configure:
   ```bash
   export GOOGLE_APPLICATION_CREDENTIALS="/absolute/path/to/service-account-key.json"
   export GOOGLE_CLOUD_PROJECT="your-gcp-project-id"
   export GOOGLE_CLOUD_LOCATION="global"
   export GOOGLE_GENAI_USE_VERTEXAI="true"
   ```

*(When credentials are not supplied, Rawaan continues to operate at 100% capacity using its deterministic validation, pricing, transit, and curation engine, honestly reporting `engine: 'deterministic-fallback'`.)*

---

## Verification Suite Results (Stage 2 Corrections Checkpoint)

Automated test runner (`npm test` / `server/src/test-runner.ts`): **46 / 46 tests passed (100%)**.

1. **Experience Dataset:** 32 authentic venues, all 7 required categories, simulated operational data disclaimers, 17 structured promotional offers.
2. **Transit & Transit Time Modeling:** Zu Peshawar BRT stations, distance matrix, realistic fares (PKR 124 for family of 5), multi-cluster transit durations exceeding 15 minutes (verified up to 36 min).
3. **Deterministic Math & Offer Validity:** Exact group cost math, offer validity on visit date, rejection of expired vouchers on future visit dates, Friday Jummah prayer closures, accessibility filtering (Sethi House rejected for wheelchair/mobility).
4. **Personalization Verification:** Culinary/social profile generates Gastronomy Trail; Nature profile generates Green Oasis Promenade; routes share 0 common stops.
5. **Timeline Feasibility:** Stop arrival times strictly equal previous departure + real transit duration. Requested 18:00 end time ceiling respected (concludes at 17:13).
6. **Adaptive Replanning:**
   - Spending variance: revised total cost = actual spent (with overrun) + projected remaining activity & transit costs.
   - Combined rain and venue closure disruption: all outdoor venues eliminated, closed venue replaced with indoor alternative, budget ceiling respected.
7. **Constraint Violations Handled:** Impossible budget (PKR 500) rejected; impossible time window (30 min for 4 stops) rejected; replanning with actual spending over budget ceiling rejected without violating constraints.
8. **Truthful AI Attribution:** Reports engine truthfully as `deterministic-fallback` without claiming fabricated live connections.

---

## Remaining Limitations
- **External Network Access:** When running in an air-gapped or headless local environment without Google Cloud ADC configured, Rawaan executes via its deterministic curation authority.
- **Operational Data Simulation:** As noted in all experience tags, venue opening hours, ticket prices, and promotional discounts represent realistic simulated model parameters rather than live verified telemetries.

---

## Stage 3 Review & Implementation Record — UI/UX & Visual Identity

### 1. Creative Vision & Rationale: "Contemporary Cultural Editorial — Peshawar in Motion"
- **Aesthetic Direction:** We rejected generic travel templates (saturated cards, floating glassmorphism blobs, generic stock photography of unrelated tropical resorts). Instead, Rawaan is designed as a **Contemporary Cultural Editorial** that feels unmistakably rooted in Peshawar's 2,500-year history as the gateway to the Khyber Pass.
- **Design Tokens & Color Harmony:**
  - **Terracotta Clay (`#C25E38`):** Fired brick of Gor Khatri and Bala Hissar ramparts.
  - **Aged Copper & Brass (`#B45309` / `#D97706`):** Traditional Qissa Khwani tea samovars and brassware artisans.
  - **Deodar Cedar Walnut (`#231712`):** Carved timber ceilings and intricate jharoka balconies of Sethi House.
  - **Unbleached Parchment (`#FBF8F3`):** Storyteller paper scrolls and authentic editorial breathing room.
  - **Warm Sand & Cream (`#F3ECE1`):** Subdued tactile container backgrounds.
- **Typography Hierarchy:**
  - **Display Editorial (`DM Serif Display`):** Elegant, literary serif headlines reminiscent of historic chronicles and high-end cultural publications.
  - **Interface System (`Plus Jakarta Sans`):** Clean, modern, high-legibility geometric sans-serif for numbers, financial data, and interactive controls.
  - **Authentic Urdu Script (`Amiri`):** Traditional Nastaliq/Naskh calligraphy for bilingual nomenclature (`رواں`, `اندرونِ شہر پشاور`, `نمک منڈی`).
- **Bespoke Cultural Visual Assets:**
  - Handcrafted scalable vector illustration (`PeshawarSkylineHero`) spanning 1200x480px: captures Sethi House carved jharokas, Ghanta Ghar clock tower, Bala Hissar battlements, rising steam from a brass samovar of green kahwa, and a modern Zu Peshawar BRT transit bus in motion.
  - Custom geometric `JaliDivider` motifs inspired by Islamic and Gandharan latticework.
  - Authentic cluster icon badges for all 6 Peshawar sectors.

### 2. Multi-Page Architecture & Implemented Features
1. **Home (`/`):**
   - Cultural editorial hero with bespoke skyline vector art and clear value proposition.
   - Live system metrics (32 Curated Experiences, 10 Zu BRT Stations, 0% Hallucination Guarantee, 100% Adaptive Replanning).
   - Interactive 6-Cluster Showcase with bilingual titles and signature cultural vibes.
   - Tri-fold architectural methodology ("Set Group & Constraints -> Compare Verified Itineraries -> Adaptive Replanning").
   - Comprehensive footer with simulated operational disclaimers, category alignment, and transit links.
2. **Explore (`/explore`):**
   - Full live search across titles, descriptions, and insider tips.
   - Category filtering (Heritage, Food, Craft, Nature, Social, Recreation).
   - Cluster filtering, mobility accessibility filter, and promotional offer toggle.
   - Interactive card grid with live promotional savings badges and time commitments.
   - Cultural inspection modal revealing historical narratives, practical insider tips, and voucher conditions.
3. **Plan (`/plan`):**
   - Family group composition counters (Adults, Children, Elderly) with real-time group fare impact.
   - Wheelchair / limited-mobility accessibility toggle with instant constraint filtering.
   - Thematic interest chips (Heritage, Food, Craft, Nature, Social, Recreation) that dynamically shape itinerary curation.
   - Strict PKR budget ceiling slider (PKR 1,500 to PKR 35,000+) preventing budget blowouts.
   - Date picker with Friday Jummah prayer closure advisory.
   - One-click scenario quickstarts ("Old City Heritage Discovery", "Namak Mandi Gastronomy", "Peshawar Family Explorer").
4. **Results (`/results`):**
   - Side-by-side (desktop) & responsive stacked (mobile) comparison between Option 1 (Signature Heritage) and Option 2 (Craft & Gastronomy).
   - Transparent financial ledger: Total activity costs (PKR), total transit fares (PKR), verified promotional savings (PKR), and unspent budget cushion (PKR).
   - Thematic trade-offs table (pros, considerations, recommended traveler type).
   - Step-by-step sequential timeline with calculated transit modes (Zu BRT, ride-hailing, walking) and arrival/departure intervals.
   - Truthful AI attribution banner with collapsible execution audit log showing tool calls (`discoverExperiences`, `calculateTransitRoute`, etc.).
   - CTA to launch selected itinerary directly into the active journey tracker.
5. **Active Journey & Disruption Simulation Lab (`/journey`):**
   - Live itinerary progress tracker with stop-by-stop completion controls.
   - Real-time spending tracker with actual variance logging (tracking under/over spend vs budget cushion).
   - Disruption Simulation Lab with 5 realistic scenarios:
     1. Heavy Rain in Peshawar (forces outdoor venue closures and rerouting).
     2. Unexpected Venue Closure (e.g. Sethi House restoration closure).
     3. Heavy Grand Trunk / Ring Road Traffic (adds 45-minute delay).
     4. Promotional Voucher Expired.
     5. Combined Rain + Venue Closure (compound stress test).
   - Real-time execution via `/api/replan` returning strict constraint-compliant recovery proposal.
   - Traveler approval review banner with before-and-after change list and one-click "Accept Revised Route" action.

### 3. Truthful AI Attribution & Compliance
- Integrated `AiAttributionBadge.tsx` across Plan, Results, and Active Journey.
- Transparently queries backend health (`/api/health`) and identifies:
  - `gemini-vertex`: Live Google Cloud Vertex AI Agent Platform with Application Default Credentials (ADC).
  - `deterministic-fallback`: Rawaan Deterministic Planning & Validation Authority (0% hallucination guarantee).
- Displays full audit trail of tool executions with duration and parameters, never claiming false external connectivity.

### 4. Visual Verification & Inspection Gallery
Visual validation was performed using Playwright across desktop (1280x800) and mobile (390x844) viewports. All 11 screenshots are saved in `docs/screenshots/`:

| File | Resolution | Description |
| :--- | :--- | :--- |
| `01-desktop-home.png` | 1280x800 | Home hero, bespoke skyline vector, metrics, cluster showcase |
| `02-desktop-explore.png` | 1280x800 | Filterable 32-experience catalog with search and promo badges |
| `03-desktop-modal.png` | 1280x800 | Detailed experience modal with cultural history and insider tips |
| `04-desktop-plan.png` | 1280x800 | Experience builder with group counters, budget slider, date picker |
| `05-desktop-results.png` | 1280x800 | Side-by-side itinerary comparison, cost ledger, transit routes |
| `06-desktop-journey.png` | 1280x800 | Active journey timeline, live spending tracker, disruption controls |
| `07-desktop-replan-proposal.png`| 1280x800 | Disruption replanning proposal banner with traveler approval |
| `08-mobile-journey.png` | 390x844 | Mobile responsive active journey and disruption lab view |
| `09-mobile-home.png` | 390x844 | Mobile responsive homepage with stacked hero and cluster cards |
| `10-mobile-explore.png` | 390x844 | Mobile responsive explore catalog with category pill scroll |
| `11-mobile-plan.png` | 390x844 | Mobile responsive experience builder with accessible touch targets |

### 5. Automated Build & Test Verification
- **Frontend Build (`npm run build:client`):** Succeeded in 4.88s with TypeScript validation and Vite production bundling (zero warnings).
- **Backend Verification Suite (`npm test`):** **46/46 tests passing (100%)** verifying all Stage 2 business rules, transit modeling, budget constraints, and replanning logic.

