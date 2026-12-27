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
}
```

### Planning Response (`PlanResponse`)
```typescript
export interface PlanResponse {
  success: boolean;
  options: Itinerary[];
  toolActivitySummary: string[];
  aiAttribution: {
    engine: 'gemini-vertex' | 'deterministic-fallback';
    model: string;
    liveIntegration: boolean;
    credentialsDetected: boolean;
    statusMessage: string;
  };
  validationReport: {
    allStopsVerified: boolean;
    budgetAdhered: boolean;
    openingHoursChecked: boolean;
    accessibilityPassed: boolean;
  };
  message?: string;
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
  aiAttribution: {
    engine: 'gemini-vertex' | 'deterministic-fallback';
    model: string;
    liveIntegration: boolean;
    credentialsDetected: boolean;
    statusMessage: string;
  };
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
