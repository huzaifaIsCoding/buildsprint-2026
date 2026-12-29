<p align="center">
  <img src="client/public/assets/rawaan/logo/rawaan-logo.png" alt="Rawaan Logo" width="360" />
</p>

<h1 align="center">Rawaan (رواں) — Intelligent Local Experience Ecosystem for Peshawar</h1>

<p align="center">
  <strong>GDG Peshawar BuildSprint 2026</strong> &nbsp;|&nbsp; 
  <strong>Category 4: Local Experiences</strong> &nbsp;|&nbsp; 
  <strong>Submission Ready</strong>
</p>

<p align="center">
  <a href="https://rawaan-205339768604.asia-south1.run.app">
    <img src="https://img.shields.io/badge/Google_Cloud_Run-Live_Production-4285F4?style=for-the-badge&logo=googlecloud&logoColor=white" alt="Live Cloud Run" />
  </a>
  <a href="https://youtu.be/mJC8TRbGRsU">
    <img src="https://img.shields.io/badge/YouTube-Demo_Video-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="Demo Video" />
  </a>
  <a href="#6-verified-automated-test-results">
    <img src="https://img.shields.io/badge/Tests-89%2F89_Passed_(100%25)-success?style=for-the-badge&logo=checkmarx" alt="Automated Tests" />
  </a>
  <a href="#4-technology-stack--system-architecture">
    <img src="https://img.shields.io/badge/Vertex_AI-Gemini_3.5_Flash-34A853?style=for-the-badge&logo=google&logoColor=white" alt="Vertex AI" />
  </a>
</p>

---

## 🌟 Key Links

- 🚀 **Live Production Application:** [https://rawaan-205339768604.asia-south1.run.app](https://rawaan-205339768604.asia-south1.run.app)
- 🎥 **Video Demonstration Walkthrough:** [https://youtu.be/mJC8TRbGRsU](https://youtu.be/mJC8TRbGRsU)
- 📂 **GitHub Repository:** [https://github.com/Huzayfa-Ahmad/Rawaan](https://github.com/Huzayfa-Ahmad/Rawaan)
- 📍 **Primary Hackathon Track:** GDG Peshawar BuildSprint 2026 — Category 4: Local Experiences

---

## 1. Problem Statement & Solution

### The Problem
Traditional travel tools and generic conversational AI chatbots fail historical cities like Peshawar:
1. **Hallucinations & Inaccurate Ground Truth:** Off-the-shelf LLMs routinely fabricate opening hours, invent unrealistic prices in PKR, and recommend closed or non-existent venues.
2. **Ignored Mobility & Timing Constraints:** Generic planners ignore critical physical realities—such as steep, multi-tier stairwells in ancient heritage complexes (e.g. Sethi House), Friday midday Jummah prayer closures (12:30–14:30), and family budget limits.
3. **Transit Ignorance:** Tools fail to account for Peshawar's dense urban layout, traffic congestion, and modern public transit infrastructure (such as the TransPeshawar Zu BRT network).
4. **Fragility in the Face of Disruption:** When unexpected torrential rain floods outdoor bazaars or a heritage site closes unexpectedly, static itineraries collapse without offering practical, budget-safe alternatives.

### The Solution: Rawaan (رواں)
**Rawaan** (Urdu for *flowing*, *in motion*, or *journey*) is an intelligent, culturally grounded local experience ecosystem built specifically for Peshawar. Rather than acting as a static directory or unconstrained AI chat, Rawaan introduces a **two-tier hybrid architecture**:
- **Generative AI Intelligence:** Google Cloud Vertex AI and Gemini 3.5 multi-turn tool calling explore rich candidate routes, contextual narratives, and personalized theme suggestions.
- **Deterministic Ground-Truth Validation:** A strict deterministic business engine validates operating hours, Jummah prayer windows, wheelchair/step-free accessibility, TransPeshawar Zu BRT multi-zone tariffs, and exact group budget math in PKR with **zero tolerance for hallucinations**.
- **Resilient Dynamic Replanning:** When weather or venue disruptions strike during a live trip, Rawaan locks visited stops and spent funds, instantly computing budget-compliant, step-free alternatives with full traveler consent.

---

## 2. Core Features & User Journey

| Feature | Description | Screenshot |
| :--- | :--- | :--- |
| **Authentic Cultural Discovery** | Explore 32 curated Peshawar landmarks across 6 urban clusters (Old Walled City, Saddar Cantt, University Town, Hayatabad, Ring Road, Charsadda Road) with live Google Places ratings, operational status, photographer attributions, and Open-Meteo weather alerts. | ![Explore Screen](docs/screenshots/02-desktop-explore.png) |
| **5-Question Trip Questionnaire** | Natural planning workflow capturing group profile (adults, children, seniors), mobility needs (step-free/wheelchair access), interests, PKR budget ceiling, and pre-selected anchor destinations. | ![Plan Questionnaire](docs/screenshots/04-desktop-plan.png) |
| **Side-by-Side Dual Itinerary Comparison** | Compares two distinct, non-overlapping plans ($\ge 4$ stops each) evaluating timeline distribution, transit modes (Zu BRT vs. rideshare), PKR budget breakdown, and local merchant perks. | ![Results Comparison](docs/screenshots/05-desktop-results.png) |
| **Active Journey Tracking** | Live step-by-step progress tracking, dynamic time progression, turn-by-turn Google Maps navigation links, and immutable actual spend tracking with budget burn-down cushion. | ![Active Journey](docs/screenshots/06-desktop-journey.png) |
| **Adaptive Disruption Replanning** | One-tap reporting for weather, unexpected closures, delays, or extra expenses. Generates an instant comparison diff ("Keep Current" vs "Use Updated") preserving visited progress and budget. | ![Adaptive Replanning](docs/screenshots/04-journey-replan-accepted.png) |

---

## 3. How the AI Agent Plans, Uses Tools & Handles Disruptions

Rawaan rejects the brittle pattern of relying entirely on raw LLM generation for travel logistics. Instead, it employs a **two-tier architecture** that separates creative synthesis from mathematical authority.

```
                           +-----------------------------------------------+
                           |               TRAVELER REQUEST                |
                           |  (Group Profile, Budget, Hours, Accessibility)|
                           +-----------------------------------------------+
                                                   |
                                                   v
        +-------------------------------------------------------------------------------------+
        |                   TIER 1: GEMINI 3.5 AGENT (Google Cloud Vertex AI)                 |
        |  Multi-turn tool-calling loop using @google/genai SDK with thought signature preservation |
        +-------------------------------------------------------------------------------------+
             |                           |                           |                    |
             v                           v                           v                    v
     [discoverExperiences]   [checkVenueAvailability]     [validateOfferSavings]  [calculateTransitRoute]
             |                           |                           |                    |
             +---------------------------+---------------------------+--------------------+
                                                   |
                                                   v
        +-------------------------------------------------------------------------------------+
        |                 TIER 2: DETERMINISTIC GROUND-TRUTH VALIDATION ENGINE                |
        |   - Exact group pricing in PKR (adults, child concessions, senior waivers)           |
        |   - Operating hours & Friday Jummah prayer window enforcement (12:30 - 14:30)        |
        |   - Strict mobility filter (e.g. Sethi House multi-tier stairs strictly rejected)    |
        |   - TransPeshawar Zu BRT distance-based multi-zone tariff calculation               |
        |   - Nearest-neighbor proximity sequencing (minimal backtracking)                    |
        +-------------------------------------------------------------------------------------+
                                                   |
                                                   v
                           +-----------------------------------------------+
                           |         VERIFIED DUAL ITINERARIES (A & B)     |
                           |  (Zero Hallucination - 100% Budget & Time Safe) |
                           +-----------------------------------------------+
```

### 1. Tool-Grounded Planning Loop
When generating itineraries, the Gemini 3.5 agent on Google Cloud Vertex AI interacts via four structured tools:
1. `discoverExperiences(category, cluster, maxCostPKR, accessibleOnly)`: Retrieves catalogued venues meeting geographic and accessibility criteria.
2. `checkVenueAvailability(experienceId, dayOfWeek, plannedTime)`: Verifies verified opening schedules and flags religious prayer recesses.
3. `validateOfferSavings(experienceId, groupSize, date)`: Validates promotional perks against actual visit dates and group thresholds.
4. `calculateTransitRoute(originId, destinationId, preferredMode)`: Evaluates distance, live traffic duration via Google Routes V2, and official Zu BRT fares.

### 2. Deterministic Authority Enforcement
Before an itinerary is presented to the user, the deterministic engine validates:
- **Budget Integrity:** Sum of all activity fees and transit fares must strictly satisfy:
  $$\text{Total Cost} \le \text{Budget Ceiling (PKR)}$$
- **Accessibility Protection:** If a mobility constraint is present, any venue lacking verified ground-level or ramp access (e.g., Sethi House's 3-level subterranean basement) is immediately disqualified.
- **Prayer Recess:** Stops overlapping Friday Jummah (12:30–14:30) are automatically shifted or paused.

### 3. Adaptive Disruption Replanning
During an active journey, unexpected events (heavy rain, venue closures, traffic gridlock, unexpected spend) can occur. Rawaan handles disruptions with strict mathematical integrity:
$$\text{Revised Total Cost} = \text{Actual Completed Spending} + \sum \text{Remaining Activities} + \sum \text{Remaining Transit} \le \text{Budget Ceiling}$$

- **Visited Stops Are Locked:** Already completed stops and actual spend logged are immutable.
- **Disrupted Venue Blacklisting:** Closed venues are blacklisted and never resurrected in subsequent replanning loops.
- **Stale Proposal Guardrails:** The engine snapshots current stop indices; if a traveler completes a stop or logs an expense while a proposal is pending, acceptance is rejected with an actionable warning.
- **Traveler Sovereignty:** No change is applied without clear user review showing cost and time deltas.

---

## 4. Official Category 4 Test Scenario & Verified Results

### Scenario Parameters
- **Group Profile:** Multi-generational family of 5 (2 adults, 2 young children, 1 grandparent with limited mobility).
- **Budget Ceiling:** PKR 8,000 maximum total spend.
- **Time Window:** Saturday, 10:00 to 18:00 (8-hour window).
- **Accessibility Constraint:** Wheelchair / step-free mobility access required.

### Verified Results

| Evaluation Dimension | Challenge / Constraint | Rawaan Verified System Behavior | Status |
| :--- | :--- | :--- | :--- |
| **Mobility Enforcement** | Step-free route mandatory | Sethi House (multi-flight stairways) strictly excluded. Peshawar Museum (ramps/elevators), Gor Khatri (paved courtyards), and Deans Trade Center (flat elevators) selected. | **VERIFIED** |
| **Group Budget Math** | PKR 8,000 budget ceiling | **Option A:** PKR 5,988 total (PKR 2,012 cushion).<br>**Option B:** PKR 3,452 total (PKR 4,548 cushion). Zero budget violations. | **VERIFIED** |
| **Dual Comparison** | $\ge 4$ distinct stops each | **Option A (5 stops):** Peshawar Museum, Gor Khatri, Qissa Khwani, Namak Mandi, Shahi Bagh.<br>**Option B (5 stops):** Cantonment Promenade, Deans Artisans, Jan's Deli, Dabgari Pottery, Tatara Park. Zero stop overlap. | **VERIFIED** |
| **Concession Pricing** | 5 passengers with mixed ages | TransPeshawar Zu BRT tariff accurately charged child (50%) and senior (50%) concession fares: PKR 140 for 2 zones. | **VERIFIED** |
| **Active Journey Progress** | Log actual spend | Stop 1 (Peshawar Museum) marked complete. Actual spend locked at PKR 510; remaining cushion updated to PKR 7,490. | **VERIFIED** |
| **Composite Disruption** | Heavy rain + venue closure | Injected midday torrential rain flooding outdoor parks + unexpected venue closure. | **VERIFIED** |
| **Adaptive Replanning** | Stay within budget & time | Outdoor Shahi Bagh replaced with indoor Deans Trade Center & Khyber Artisans; total cost dropped by PKR 480 (New total: PKR 5,508 $\le$ PKR 8,000). Completed at 17:29 (before 18:00). | **VERIFIED** |
| **Traveler Consent** | Explicit user confirmation | Clear side-by-side diff displayed; accepted by traveler; journey progress updated seamlessly. | **VERIFIED** |

---

## 5. Engineering Challenges Encountered & Resolutions

During the engineering lifecycle of Rawaan, several real-world technical hurdles were diagnosed and resolved:

```
+--------------------------------------+--------------------------------------------------------------------------+
| Challenge Encountered                | Root Cause & Resolution Applied                                          |
+--------------------------------------+--------------------------------------------------------------------------+
| 1. Gemini 3.5 Thought Signature Loss | Vertex AI multi-turn tool calling strictly requires `thoughtSignature`    |
|    in Multi-Turn Tool Calling        | on functionCall parts. Older SDKs stripped them, causing HTTP 400 errors.|
|                                      | RESOLUTION: Upgraded to `@google/genai` v3.12.0 which natively preserves|
|                                      | thought signatures and roundtrips IDs to regional `asia-south1`.         |
+--------------------------------------+--------------------------------------------------------------------------+
| 2. Google Maps Platform Caching      | Section 3.2.3(a) of Google Maps Terms prohibits caching or storing       |
|    Compliance Verification           | directions, routes, and photo media URLs.                                |
|                                      | RESOLUTION: Implemented strict ephemeral 24h memory cache for basic Place|
|                                      | attributes; ZERO caching of photos, CDN URLs, or Routes; Place IDs      |
|                                      | permanently stored under explicit policy exemption; attributions rendered.|
+--------------------------------------+--------------------------------------------------------------------------+
| 3. Windows Native Undici Socket      | High-concurrency calls to `routes.googleapis.com` occasionally reset TLS |
|    Resets (ECONNRESET)               | sockets on Windows Node.js runtimes.                                     |
|                                      | RESOLUTION: Implemented exponential backoff retry loops (2-3 attempts)   |
|                                      | and isolated dedicated Maps API keys from GenAI configuration.           |
+--------------------------------------+--------------------------------------------------------------------------+
| 4. Stale Proposal Race Conditions    | If a traveler logged further expenses while a disruption replan proposal |
|    in Active Journey Tracking        | was pending, accepting it would overwrite newer spending state.          |
|                                      | RESOLUTION: Added snapshot validation capturing stop index & spend;      |
|                                      | safely rejects stale proposal acceptance with actionable warning.        |
+--------------------------------------+--------------------------------------------------------------------------+
| 5. Zu BRT Tariff Calibration         | Static travel time slots failed to reflect TransPeshawar's true July 2025|
|    & Concession Pricing              | distance-based fare table.                                               |
|                                      | RESOLUTION: Codified official fare matrix (PKR 30 base + PKR 5 per zone) |
|                                      | and added automated 50% concession math for children and seniors.        |
+--------------------------------------+--------------------------------------------------------------------------+
| 6. Image Generation Quota Exhaustion | Subagent image generation on developer tiers hit rapid rate limits.      |
|                                      | RESOLUTION: Standardized on authentic curated Peshawar photography with  |
|                                      | Google Places author attribution pills, preserving truthfulness.         |
+--------------------------------------+--------------------------------------------------------------------------+
```

---

## 6. Verified Automated Test Results

Rawaan maintains an automated verification suite ensuring all deterministic algorithms, API contracts, and business rules remain strictly verified.

### Verification Suite: 89 / 89 Tests Passed (100%)
*Executed via `npm test` (`server/src/test-runner.ts`):*

| # | Test Suite Section | Tests | Scope & Assertions | Status |
| :-: | :--- | :-: | :--- | :-: |
| **01** | Dataset Integrity & Schemas | 8 | 32 verified Peshawar destinations across 6 clusters; coordinates, prices, hours | **PASS** |
| **02** | Transit & Network Modeling | 6 | 10 Zu BRT stations, distance matrix, July 2025 fare tariff, walking speeds | **PASS** |
| **03** | Group Arithmetic & Calculations | 6 | Adult/child/senior pricing, concessions, Zu BRT multi-passenger fares | **PASS** |
| **04** | Friday Jummah Prayer Window | 4 | Venue closure & transit restriction between 12:30 and 14:30 | **PASS** |
| **05** | Operating Hours & Schedules | 5 | Morning/evening operating hours, weekend schedules, holiday exceptions | **PASS** |
| **06** | Mobility & Accessibility Engine | 5 | Step-free filtering, Sethi House multi-tier exclusion, paved pathways | **PASS** |
| **07** | Local Merchant Offers Engine | 5 | Discount calculation, minimum group size, expiration date validation | **PASS** |
| **08** | Multi-Destination Sequencing | 4 | Nearest-neighbor proximity heuristic, zero stop backtracking | **PASS** |
| **09** | AI Attribution Truthfulness | 4 | Live Vertex AI vs. deterministic fallback detection, thought signatures | **PASS** |
| **10** | Dual Itinerary Generation | 8 | $\ge 4$ stops each, 0 duplicate venues between Plan A & B, budget compliance | **PASS** |
| **11** | Journey State Progression | 6 | Stop completion, dynamic time advance, actual spend logging, cushion updates | **PASS** |
| **12** | Adaptive Replanning Engine | 8 | Weather rain replacement, venue closures, traffic delays, unexpected spend | **PASS** |
| **13** | Edge Cases & Invalid Inputs | 6 | $\le$ PKR 500 budget rejection, invalid hours, zero adults, negative times | **PASS** |
| **14** | Multi-Variable Disruptions | 5 | Combined rain + closure, actual spend deduction, alternative indoor venues | **PASS** |
| **15** | Stale Proposal Guardrails | 4 | Stale snapshot detection, state progression conflict prevention | **PASS** |
| **16** | Preferences & Customization | 5 | Multi-destination selection, Zu BRT opt-out, Plan customization API | **PASS** |
| **TOTAL** | **Full Verification Suite** | **89** | **Complete ground-truth validation across the entire application** | **100% PASS** |

### Live Integration Acceptance: 6 / 6 Services Verified
*Executed via `npm run test:live` (`server/src/live-acceptance.ts`):*

- [x] **Google Cloud Vertex AI (ADC):** HTTP 200 OK — Multi-turn function calling with thought signatures on `gemini-3.5-flash-lite` (`asia-south1`).
- [x] **Google Places API (New):** HTTP 200 OK — Sethi House (`ChIJz2xI2I_T2jgRPv0I2UisKzU`), OPERATIONAL, rating 4.5, 73 reviews.
- [x] **Google Places Photos API (New):** HTTP 200 OK — Dynamic media URI resolution (`skipHttpRedirect=true`), author attribution verified.
- [x] **Google Maps Platform Terms Compliance:** Verified in-memory 24h cache TTL; ZERO caching of photos, CDN URLs, or routes.
- [x] **Google Routes API (Directions V2):** HTTP 200 OK — Distance: 3.6 km, Duration: 13 min with live traffic telemetry.
- [x] **Open-Meteo Weather API:** HTTP 200 OK — Central Peshawar weather coordinates, temperature, sky condition, and advisories.

---

## 7. Technology Stack & System Architecture

### Full Stack Overview

```
Frontend:
  - React 19 (Single-Page Application with client-side routing)
  - TypeScript 5.8
  - Vite 6 (Optimized static production build)
  - Tailwind CSS v4 (Modern styling tokens & responsive design)
  - Lucide React (Clean vector iconography)
  - Typography: Plus Jakarta Sans (UI) & Amiri (Urdu brand accents)

Backend:
  - Node.js v22 (LTS) & Express 4
  - TypeScript 5.8
  - Google GenAI SDK (@google/genai v3.12.0)
  - Deterministic Validation & Mathematical Engine
  - Caching & Resilience: Ephemeral 24h in-memory Place Details cache, socket retry backoff

Google Cloud Services:
  - Google Cloud Run (Fully managed serverless container, autoscaling 0 to 2 instances, region: asia-south1)
  - Google Cloud Vertex AI (Gemini 3.5 Flash / Agent Platform with Application Default Credentials)
  - Google Places API (New) & Places Photos API (New)
  - Google Routes API (Directions V2 ComputeRoutes)

External Services:
  - Open-Meteo Weather Forecast API (Live meteorological alerts for Peshawar)
  - TransPeshawar Zu BRT Official Multi-Zone Tariff Schedule (July 2025)
```

### Monorepo Architecture

```
Rawaan/
├── client/                      <-- React 19 + Vite + Tailwind CSS v4 SPA
│   ├── public/                  <-- Brandmark assets, favicons, app icons
│   │   └── assets/rawaan/logo/  <-- Official Rawaan brand logo & symbols
│   ├── src/
│   │   ├── pages/               <-- Home, Explore, Plan, Results, Journey
│   │   ├── components/          <-- CulturalGraphics, Navbar, Footer, Modals
│   │   └── types/               <-- Shared TypeScript data contracts
│   └── vite.config.ts
├── server/                      <-- Express API & Gemini Agent Orchestrator
│   ├── src/
│   │   ├── index.ts             <-- Express server entrypoint & SPA static server
│   │   ├── gemini.ts            <-- Vertex AI / Gemini 3.5 tool definitions & client
│   │   ├── routes/              <-- /api/explore, /api/plan, /api/replan, /api/health
│   │   ├── engine/              <-- Deterministic planner, validator, replanner
│   │   ├── services/            <-- Google Places, Routes, Open-Meteo integrations
│   │   ├── data/                <-- 32 verified Peshawar destinations & Zu BRT stations
│   │   ├── test-runner.ts       <-- 89-test verification suite
│   │   └── live-acceptance.ts   <-- Live API integration acceptance runner
│   └── tsconfig.json
├── docs/                        <-- Technical documentation & screenshots
│   ├── screenshots/             <-- Visual evidence of all verified screens
│   ├── ARCHITECTURE.md          <-- Deep-dive architecture & data contracts
│   ├── PROGRESS.md              <-- Milestone history & stage logs
│   └── ADVISOR.md               <-- Advisor findings, trade-offs & resolutions
├── Dockerfile                   <-- Multi-stage production container for Cloud Run
├── package.json                 <-- Root workspace runner (concurrently scripts)
└── README.md                    <-- Submission documentation
```

---

## 8. Quickstart & Local Setup

### Prerequisites
- **Node.js:** v20+ (tested on v22 and v26)
- **npm:** v10+
- **Google Cloud Project** with Vertex AI enabled (or Gemini Developer API Key)
- *(Optional)* Google Maps Platform API Key (Places & Routes APIs)

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/Huzayfa-Ahmad/Rawaan.git
cd Rawaan

# Install dependencies across root, server, and client workspaces
npm run install:all
```

### 2. Configure Environment Variables
Create `server/.env` based on `server/.env.example`:
```env
PORT=3001

# Option A: Google Cloud Vertex AI (Recommended & Cloud Run Native)
GOOGLE_GENAI_USE_VERTEXAI=true
GOOGLE_CLOUD_PROJECT=your-gcp-project-id
GOOGLE_CLOUD_LOCATION=asia-south1

# Option B: Gemini Developer API Key (Google AI Studio)
# GEMINI_API_KEY=your_gemini_api_key
# GEMINI_MODEL_ID=gemini-3.5-flash-lite

# Google Maps Platform (Places New & Routes V2)
GOOGLE_PLACES_API_KEY=your_google_places_api_key
GOOGLE_ROUTES_API_KEY=your_google_routes_api_key
```

*(Note: If Google Cloud or Maps credentials are not configured, Rawaan continues to operate at 100% capacity using its deterministic ground-truth engine and calibrated urban road physics, transparently reporting `engine: 'deterministic-fallback'`.)*

### 3. Run Development Servers
```bash
# Run both Express backend (port 3001) and Vite frontend (port 5173) concurrently
npm run dev
```
Open your browser at `http://localhost:5173`.

### 4. Run Automated Verification Tests
```bash
# Run complete 89-test verification suite (deterministic, zero cloud credits)
npm test

# Build production bundles for client and server
npm run build
```

### 5. Production Container Build & Run
```bash
# Build multi-stage Docker container
docker build -t rawaan .

# Run container locally on port 8080
docker run -p 8080:8080 \
  -e PORT=8080 \
  -e GOOGLE_GENAI_USE_VERTEXAI=true \
  -e GOOGLE_CLOUD_PROJECT=your-gcp-project-id \
  -e GOOGLE_CLOUD_LOCATION=asia-south1 \
  -e GOOGLE_PLACES_API_KEY=your_places_key \
  -e GOOGLE_ROUTES_API_KEY=your_routes_key \
  rawaan
```

---

## 9. Honest Limitations & Future Roadmap

To ensure full academic and technical integrity for hackathon judges, Rawaan explicitly documents its boundaries:

1. **Curated Catalog Boundary (32 Venues):** To prevent crowdsourced spam, commercial gaming, and hallucinated coordinates, Rawaan operates on a catalog of 32 verified destinations across Heritage, Gastronomy, Craft, Nature, and Modern Culture. Every venue has been verified for coordinates, physical accessibility, and Google Place ID.
2. **Single-Day Itinerary Optimization:** The engine optimizes for single-day journeys (morning to evening visits up to 12 hours). Multi-day itineraries spanning overnight hotel bookings and multi-city transit are planned for future iterations.
3. **Simulated Merchant Perks:** Local business perks (e.g. discount at Shereen Mahal, complimentary Peshawari green tea at heritage tea houses) demonstrate merchant partnership modeling and are simulated for hackathon demonstration.
4. **Calibrated Fallback Telemetry:** When Google Routes API keys are absent or quota is constrained, Rawaan uses its calibrated fallback model (Haversine formula scaled by a 1.3x urban road grid factor at 22 km/h average traffic speed) to guarantee zero downtime.
5. **Weather Microclimate Granularity:** Live weather is retrieved for central Peshawar (`34.0151° N, 71.5249° E`); microclimates between the high-density Old Walled City and open suburban Hayatabad are approximated from the central meteorological station.

### Future Roadmap
- 🌐 **Pashto & Hindko Voice Interface:** Interactive voice-based discovery for local residents and domestic travelers via Gemini Live Multimodal API.
- 🏪 **Merchant Partner Self-Service Portal:** Verified merchant portal allowing local shopkeepers in Qissa Khwani and Namak Mandi to manage real-time deals and table availability.
- 💳 **TransPeshawar Zu Mobile NFC Integration:** Direct Zu BRT ticketing integration allowing travelers to tap their mobile devices directly at turnstiles.
- 🗺️ **Multi-Day Regional Khyber Pass Extensions:** Extending itineraries to Bala Hissar Fort excursions, Michni Post, and Takht-i-Bahi Buddhist monastic ruins.

---

## 10. Acknowledgments & Compliance

- **Google Developer Groups (GDG) Peshawar:** Built with pride for **BuildSprint 2026**.
- **Google Maps Platform Terms Compliance:** Fully compliant with Section 3.2.3(a) of the Google Maps Platform Terms of Service.
- **TransPeshawar:** Fare structures calibrated against the official July 2025 Zu Peshawar Bus Rapid Transit schedule.
- **Photographic Attribution:** All historic and cultural imagery credits are preserved and attributed to their respective Google Places and Wikimedia contributors.

<p align="center">
  <strong>Built with cultural pride for Peshawar.</strong><br />
  <sub>Rawaan (رواں) — GDG Peshawar BuildSprint 2026</sub>
</p>
