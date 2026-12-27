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

## Stage 3 (UI/UX) Alignment Note
We are awaiting external advisor review of these corrections before proceeding to Stage 3.
