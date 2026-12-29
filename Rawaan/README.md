# Rawaan (رواں) — Intelligent Local Experience Ecosystem for Peshawar

> **GDG Peshawar BuildSprint 2026** | Primary Category: **Category 4: Local Experiences**  
> **Status:** Stage 4 Real Data Integration & Functional Completion Complete (87/87 Tests Passed)  
> **Stack:** React 19 + TypeScript + Vite + Tailwind CSS v4 + Express backend (`@google/genai` Vertex AI / Gemini Developer API, Open-Meteo Weather, Google Places & Routes APIs)

---

## 1. Executive Overview

**Rawaan** is an intelligent local experience ecosystem designed for residents, students, families, friends, and visitors in Peshawar. Rather than functioning as a static travel directory or generic AI chatbot, Rawaan combines authentic cultural heritage with contemporary digital utility:
- **Intelligent Discovery:** Curated spots across food, heritage, craft, nature, and community spaces with verified details (accessibility, timings, price points, local perks).
- **Personalized Itinerary Engine:** Natural-language constraints (budget in PKR, mobility needs, family/group profile, available hours) mapped into deterministic plans.
- **Side-by-Side Comparison:** Compare two complete itineraries evaluating trade-offs, time distribution, budget breakdown, and local perks.
- **Active Journey & Dynamic Replanning:** Live timeline tracker, budget burn-down, and disruption handler (weather changes, unexpected venue closures) that replans remaining stops via Gemini function calling without exceeding the budget.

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

---

## 4. Stage Roadmap

1. **Stage 1: Project Foundation (Completed)** — Architecture, docs, stack scaffolding, build verification, and Git baseline.
2. **Stage 2: Core Functionality & AI (Completed)** — Structured Peshawar local dataset, Gemini function calling tools, deterministic itinerary generator & constraint validator.
3. **Stage 3: UI/UX & Visual Identity (Completed)** — Peshawar cultural design language, responsive multi-page layout, micro-interactions, and visual storytelling.
4. **Stage 4: Real Data Integration & Functional Completion (Completed)** — Live Google Places (New), Google Routes directions v2, Open-Meteo live weather, TransPeshawar Zu BRT July 2025 fare schedule, Gemini 3.5 multi-turn tool calling with thought signature preservation, and 87/87 verification pass.
5. **Stage 5: Deployment & Hackathon Submission (Pending)** — Containerization via Dockerfile, Google Cloud Run deployment, video walkthrough, and submission assets.
