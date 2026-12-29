# Rawaan (رواں) — Intelligent Local Experience Ecosystem for Peshawar

> **GDG Peshawar BuildSprint 2026** | Primary Category: **Category 4: Local Experiences**  
> **Live Production URL:** [https://rawaan-205339768604.asia-south1.run.app](https://rawaan-205339768604.asia-south1.run.app)  
> **Status:** Live in Production on Google Cloud Run (Fully Verified, Single Container, Automated Autoscaling)  
> **Stack:** React 19 + TypeScript + Vite + Tailwind CSS v4 + Express backend (`@google/genai` v3.12.0 Vertex AI with ADC / Gemini Developer API, Open-Meteo Live Weather, Google Places API New, Google Places Photos API New, Google Routes Directions V2 API, TransPeshawar Zu BRT Tariff)

---

## 🌐 Live Production Deployment
- **Public URL:** [https://rawaan-205339768604.asia-south1.run.app](https://rawaan-205339768604.asia-south1.run.app)
- **Deployment Platform:** Google Cloud Run (Fully Managed, Serverless Container)
- **Region:** `asia-south1` (Mumbai)
- **Scaling & Resource Profile:** Cost-optimized (`min-instances=0`, `max-instances=2`, `memory=512Mi`, `cpu=1`, `concurrency=80`)
- **Backend GenAI Integration:** Google Cloud Vertex AI / Agent Platform (`@google/genai` v3.12.0) with Application Default Credentials (ADC) & Gemini Developer API fallback
- **Traffic Routing:** 100% public unauthenticated traffic actively served

---

## 1. Executive Overview

**Rawaan (رواں)** is an intelligent local experience ecosystem designed for residents, students, families, friends, and visitors in Peshawar. Rather than functioning as a static travel directory or generic AI chatbot, Rawaan combines authentic cultural heritage with contemporary digital utility:
- **Intelligent Discovery:** Curated spots across food, heritage, craft, nature, and community spaces with verified details (accessibility, timings, price points, local perks, live Google Place IDs, and real-time weather advisories).
- **Personalized Itinerary Engine:** Natural-language constraints (budget in PKR, mobility needs, family/group profile, available hours) mapped into deterministic plans grounded by live Gemini 3.5 tool calling.
- **Side-by-Side Comparison:** Compare two complete itineraries evaluating trade-offs, time distribution, budget breakdown, and local perks.
- **Active Journey & Dynamic Replanning:** Live timeline tracker, budget burn-down, and disruption handler (weather changes, unexpected venue closures) that replans remaining stops via Gemini function calling without exceeding the budget.

---

## 2. Official Hackathon Demonstration Scenario Results

### Category 4: Family Day (Five Travelers, Multi-Generational with Mobility Constraint)

| Dimension | Constraint / Requirement | Rawaan Verified Result | Status |
| :--- | :--- | :--- | :--- |
| **Traveler Profile** | 5 family members: 2 adults, 2 young children, 1 grandparent with limited mobility | Correctly parameterized across all calculation engines; child concessions applied to tickets and Zu BRT fares; senior concessions applied | **VERIFIED** |
| **Budget Ceiling** | PKR 8,000 maximum group spend | Option A: PKR 5,988 (PKR 2,012 cushion); Option B: PKR 3,452 (PKR 4,548 cushion); Revised replan: PKR 5,508. Zero budget violations. | **VERIFIED** |
| **Time Window** | 10:00 to 18:00 (Saturday) | Option A concludes at 17:29 (7h 29m total duration); all transit calculated dynamically (no hardcoded 15-minute slots); Friday prayer break preserved | **VERIFIED** |
| **Accessibility** | Limited mobility / step-free protection | Sethi House Complex (steep subterranean/multi-flight stairs) strictly rejected; Peshawar Museum (ramps/elevators), Gor Khatri (paved courtyard), and Deans Trade Center (flat elevators) selected | **VERIFIED** |
| **Dual Comparison** | Generate and compare 2 distinct options with >= 4 stops | **Option 01:** 5 stops (Peshawar Museum, Gor Khatri, Qissa Khwani, Namak Mandi, Shahi Bagh). **Option 02:** 5 stops (Cantonment Promenade, Deans Artisans, Jan's Deli, Dabgari Pottery, Tatara Park). Zero stop overlap. | **VERIFIED** |
| **Live Journey Tracking** | Progress tracking and immutable actual spending | Stop 01 (Peshawar Museum) marked Done. Actual spent so far locked at PKR 510. Remaining cushion updated to PKR 7,490. | **VERIFIED** |
| **Disruption Injection** | Midday torrential rain + unexpected venue closure | Triggered composite disruption: torrential rain flooding outdoor parks + venue closure. | **VERIFIED** |
| **Adaptive Replanning** | Substitute affected venues within remaining time & budget | Flooded outdoor Shahi Bagh replaced with climate-controlled indoor Deans Trade Center & Khyber Artisans; net cost dropped by PKR 480 (New total: PKR 5,508 <= PKR 8,000); conclusion time respected | **VERIFIED** |
| **Traveler Approval** | Explicit traveler confirmation required | Transparent prompt with cost/time impact presented; accepted revised itinerary; journey tracker seamlessly updated | **VERIFIED** |

---

## 3. Mandatory Live API Acceptance Matrix

Verified live via `npm run test:live` (`server/src/live-acceptance.ts`):

| Service / Integration | Target / Protocol | Configuration | Live Result | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Open-Meteo Weather API** | `api.open-meteo.com/v1/forecast` | Public REST (Zero Key) | **HTTP 200 OK** — Temp: 5.2°C, Clear Sky, Raining: false, Peshawar advisory generated | **VERIFIED** |
| **Google Places API (New)** | `places.googleapis.com/v1/places/{placeId}` | `GOOGLE_PLACES_API_KEY` | **HTTP 200 OK** — Sethi House: OPERATIONAL, Rating: 4.5 (72 reviews), FieldMask verified | **VERIFIED** |
| **Google Places Photos API (New)** | `places.googleapis.com/v1/{photo.name}/media` | `GOOGLE_PLACES_API_KEY` (`skipHttpRedirect=true`) | **HTTP 200 OK** — Media URI resolved to Google CDN, author attribution preserved | **VERIFIED** |
| **Google Routes API** | `routes.googleapis.com/directions/v2:computeRoutes` | `GOOGLE_ROUTES_API_KEY` | **HTTP 200 OK** — Distance: 3,599m (3.6 km), Duration: 13 min, live traffic telemetry | **VERIFIED** |
| **Google Cloud Vertex AI (ADC)** | `@google/genai` v3.12.0 / `asia-south1` | Application Default Credentials | **HTTP 200 OK** — Multi-turn function calling with thought signatures; 19 tools executed; Option A & B generated | **VERIFIED** |
| **TransPeshawar Zu BRT Engine** | Official July 2025 Fare Schedule | Deterministic Zone Fare Logic | **Verified Tariff** — 5 passengers across 2 zones: PKR 140 (Adults: PKR 40, Concessions: PKR 20 each) | **VERIFIED** |

### Google Maps Platform Terms Compliance
1. **In-Memory Caching Only:** Google Places details and photo media URIs are cached strictly in ephemeral memory with a 24-hour TTL (complying with the 30-day maximum caching policy). No data is stored on disk or persistent databases.
2. **Author Attribution Display:** Verified photographer attributions are captured alongside photo references and displayed directly in UI pills across Explore, Results, and Journey.
3. **API Key Isolation:** Dedicated environment variables (`GOOGLE_PLACES_API_KEY`, `GOOGLE_ROUTES_API_KEY`) are enforced without silent fallbacks to unrelated keys.

---

## 2. Project Architecture & Directory Structure

```
D:\Projects\BuildSprint-2026\
├── .git/                      <-- Root Git Repository
└── Rawaan/                    <-- Application Monorepo / Package Root
    ├── AGENTS.md              <-- Persistent multi-agent and development guidelines
    ├── README.md              <-- Project documentation & setup instructions
    ├── docs/
    │   ├── PRODUCT.md         <-- Scope, personas, user journeys, acceptance criteria
    │   ├── ARCHITECTURE.md    <-- System design, data contracts, Gemini tool schema
    │   ├── PROGRESS.md        <-- Milestone tracking and stage gates
    │   └── ADVISOR.md         <-- Findings, trade-offs, and external advisor logs
    ├── server/                <-- Express API & Gemini Orchestration Service
    │   ├── src/
    │   │   ├── index.ts       <-- Express server entrypoint & health checks
    │   │   ├── gemini.ts      <-- Vertex AI / Gemini SDK client & tool definitions
    │   │   ├── routes/        <-- API endpoints (/api/explore, /api/plan, /api/replan)
    │   │   └── data/          <-- Verified Peshawar local experience datasets
    │   ├── tsconfig.json
    │   └── package.json
    ├── client/                <-- React + Vite + Tailwind CSS Application
    │   ├── src/
    │   │   ├── main.tsx       <-- React root entry
    │   │   ├── App.tsx        <-- Page router (Home, Explore, Plan, Results, Journey)
    │   │   ├── pages/         <-- Route views
    │   │   ├── components/    <-- Shared UI components & cultural design tokens
    │   │   └── types/         <-- Shared TypeScript data models
    │   ├── index.html
    │   ├── vite.config.ts
    │   └── package.json
    ├── .gitignore
    └── package.json           <-- Root workspace runner (concurrently / scripts)
```

---

## 3. Quickstart & Local Development

### Prerequisites
- **Node.js**: v20+ (tested on v26.15.0)
- **npm**: v10+ (tested on 12.2.3)
- **Git**: configured with remote access

### Installation & Execution
```bash
cd D:\Projects\BuildSprint-2026\Rawaan

# Install all dependencies (root, server, and client)
npm run install:all

# Run backend and frontend concurrently in development mode
npm run dev

# Or run client/server independently:
npm run dev:server    # Starts backend at http://localhost:3001
npm run dev:client    # Starts Vite dev server at http://localhost:5173
```

### Testing & Verification
```bash
# Run comprehensive automated verification suite (87 deterministic tests)
npm test

# Run live acceptance test suite against real Google APIs & Open-Meteo
npm run test:live

# Build client and server production bundles
npm run build
```

### Environment Configuration (`server/.env`)
Copy `server/.env.example` to `server/.env` and configure your credentials:
```env
PORT=3001
# Option A: Gemini Developer API Key (Google AI Studio)
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL_ID=gemini-3.5-flash-lite

# Option B: Google Cloud Vertex AI (Application Default Credentials)
# GOOGLE_GENAI_USE_VERTEXAI=true
# GOOGLE_CLOUD_PROJECT=your-project-id
# GOOGLE_CLOUD_LOCATION=global

# Google Maps Platform APIs (Server-Side Only)
GOOGLE_PLACES_API_KEY=your_google_places_api_key
GOOGLE_ROUTES_API_KEY=your_google_routes_api_key
```

### Production Container & Google Cloud Run Deployment
Rawaan is packaged as a multi-stage, production-optimized Docker container that compiles the React client and Express server into a single stateless image, serving the Vite SPA statically with full client-side routing fallback:

```bash
# Build the production container
docker build -t rawaan .

# Run the container locally (mapped to port 8080)
docker run -p 8080:8080 \
  -e PORT=8080 \
  -e GOOGLE_GENAI_USE_VERTEXAI=true \
  -e GOOGLE_CLOUD_PROJECT=your-gcp-project-id \
  -e GOOGLE_CLOUD_LOCATION=asia-south1 \
  -e GOOGLE_PLACES_API_KEY=your_places_key \
  -e GOOGLE_ROUTES_API_KEY=your_routes_key \
  rawaan

# Deploy directly to Google Cloud Run:
gcloud run deploy rawaan \
  --source . \
  --region asia-south1 \
  --allow-unauthenticated \
  --set-env-vars GOOGLE_GENAI_USE_VERTEXAI=true,GOOGLE_CLOUD_PROJECT=your-gcp-project-id,GOOGLE_CLOUD_LOCATION=asia-south1
```

---

## 4. Stage Roadmap

1. **Stage 1: Project Foundation (Completed)** — Architecture, docs, stack scaffolding, build verification, and Git baseline.
2. **Stage 2: Core Functionality & AI (Completed)** — Structured Peshawar local dataset, Gemini function calling tools, deterministic itinerary generator & constraint validator.
3. **Stage 3: UI/UX & Visual Identity (Completed)** — Peshawar cultural design language, responsive multi-page layout, micro-interactions, and visual storytelling.
4. **Stage 4: Real Data Integration & Functional Completion (Completed)** — Live Google Places (New), Google Routes directions v2, Open-Meteo live weather, TransPeshawar Zu BRT July 2025 fare schedule, Gemini 3.5 multi-turn tool calling with thought signature preservation, and 87/87 verification pass.
5. **Stage 5: Final Implementation & Deployment Readiness (Completed)** — Multi-destination Explore preferences, plan customization API, full adaptive replanning with stale proposal protection, directions integration, multi-stage Dockerfile, Cloud Run readiness, and 84/84 tests passed (100%).
6. **Stage 5.1: Submission & Demo (Pending)** — Video walkthrough and final submission assets.
