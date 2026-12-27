# External Advisor Log (ChatGPT / Reviewer Alignment)

## Purpose of this Document
This file captures critical technical trade-offs, architecture decisions, review notes, and recommendations for our external advisor (ChatGPT) and product owner.

---

## Stage 1 Decisions & Trade-Offs

### 1. Monorepo vs. Independent Repositories
- **Decision:** Single repository with npm workspaces (`server/` and `client/`).
- **Rationale:** Hackathon deadlines require swift iteration. Having shared TypeScript interfaces across the Gemini planner tools and frontend views eliminates drift.
- **Production Packaging:** Express serves the compiled Vite assets in production under a single Google Cloud Run service, keeping deployment simple and cost-efficient.

### 2. AI Architecture: Gemini Function Calling vs. Raw Prompting
- **Decision:** Strict Gemini Function Calling (`@google/genai`) combined with a deterministic validation layer.
- **Rationale:** Free-form LLM generation frequently hallucinates non-existent venues, invalid opening hours, or unrealistic prices. In Rawaan:
  - Gemini acts as the intelligent curator (reasoning about vibe, pacing, family friendliness, and narrative).
  - Deterministic code enforces the budget ceiling (PKR), verifies operating hours, and calculates real distances.

### 3. UI/UX Aesthetic Direction
- **Decision:** Contemporary Editorial meets Peshawar Cultural Heritage.
- **Visual Pillars:**
  - Traditional elements: Gandhara terracotta and copper tones, Islamic geometric tessellations (Jali), Khyber slate textures, and Nastaliq-inspired typographic rhythm.
  - Modern elements: High-contrast typography, airy whitespace, tactile cards, responsive multi-device layouts.
  - Avoidance: No generic purple AI gradients, no cookie-cutter travel portals.

---

## Stage 2 Implementation & Advisor Review

### 1. Dataset & Transit Integration (Zu Peshawar BRT)
- **Dataset:** Built 32 authentic local experiences across 6 clusters (Old City, Saddar Cantt, University Road, Hayatabad, Khyber Pass Corridor, Ring Road). All operational data (hours, tickets, discounts) is clearly tagged with an explicit disclaimer (`operationalDataDisclaimer`).
- **BRT Integration:** Zu Peshawar BRT stations are mapped along the east-west corridor (Chamkani to Karkhano). Fares are calculated on the actual distance zone model (PKR 20 base + PKR 5 per zone, with child and senior discounts). For our demonstration family of 5, BRT transit costs PKR 110–180 per leg compared to PKR 350–800 for private cabs, saving families significant budget while guaranteeing step-free elevators and priority wheelchair bays.

### 2. Primary Demonstration Scenario Results
- **Profile:** Family of five (2 adults, 2 children, 1 grandparent with limited mobility). Total budget: PKR 8,000.
- **Generated Itineraries:**
  - *Option A (Heritage Trail):* Peshawar Museum -> Gor Khatri -> Qissa Khwani Kahwa -> Namak Mandi Shinwari Karahi -> Shahi Bagh. Total cost: PKR 5,996 (budget ceiling respected, PKR 2,004 remaining).
  - *Option B (Family Comfort & Crafts):* Cantt Promenade -> Deans Craft Hub -> Jan's Deli High Tea -> Dabgari Pottery Studio -> Tatara Park Lake. Total cost: PKR 3,129 (PKR 4,871 remaining).
- **Disruption Test (Rain & Closure):** After Stop 2, simulated sudden rain at 13:15. The replanning engine preserved the 2 completed stops, locked actual spending (PKR 1,070), and replaced the outdoor garden stop with an indoor cultural destination (Deans Craft Center), keeping total revised cost at PKR 6,216 (well under PKR 8,000) and requiring explicit user confirmation.

### 3. Google Cloud Vertex AI & Gemini SDK Configuration
- Implemented official `@google/genai` with dual mode support:
  - Google Cloud Vertex AI (server-side with Application Default Credentials and designated `GOOGLE_CLOUD_PROJECT`).
  - Fallback to Gemini Developer API (`GEMINI_API_KEY`).
  - Deterministic reasoning authority when credentials are not detected in local development.
- **Honest Attribution:** The API honestly discloses in `aiAttribution` whether a live Vertex AI call occurred or if the deterministic fallback engine was engaged. Mocked responses are never reported as live GCP connections.

### 4. Verification Test Suite Status
- Automated test runner (`server/src/test-runner.ts`): **29 / 29 tests passed (100%)**.
- Tests cover: dataset category coverage, simulated data disclaimers, BRT fare calculation, group cost math, offer discounts, Friday Jummah prayer closures, accessibility filtering (Sethi House rejected for wheelchair/mobility), impossible budget rejection, expired offer recalculation, and adaptive replanning.

---

## Questions & Recommendations for Stage 3 (UI/UX)
1. *Card Layout for Dual Itineraries:* In Stage 3, should Option A and Option B be presented as a split-screen side-by-side comparison on desktop with a quick tab toggle on mobile?
2. *Visual Disruption Simulation:* Would the advisor recommend a dedicated "Simulation Bar" in the UI allowing judges to trigger Rain, Venue Closure, or Traffic Jam with one click to demonstrate live replanning?
