# Technical Architecture: Rawaan

## 1. Architecture Overview

Rawaan is architected as a lightweight, performant TypeScript monorepo designed for instant local development and seamless Google Cloud Run deployment.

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
│   POST /api/plan (generate dual itineraries)           │
│   POST /api/replan (adaptive journey disruption)       │
├────────────────────────────────────────────────────────┤
│             Deterministic Validation Engine            │
│   - Budget ceiling verification (PKR math)             │
│   - Opening hours & prayer/lunch break collision check │
│   - Route sequencing & transit distance estimation     │
│   - Accessibility constraint enforcement               │
├────────────────────────────────────────────────────────┤
│           Gemini Agent Layer (@google/genai)           │
│   - Model: gemini-2.5-flash / gemini-1.5-flash         │
│   - Structured Tool Declarations:                      │
│       * queryExperiences(category, maxCost, accessible)│
│       * calculateTransit(originId, destinationId)      │
│       * getActiveOffers(experienceIds)                 │
└──────────────────────────┬─────────────────────────────┘
                           │
┌──────────────────────────▼─────────────────────────────┐
│          Curated Local Dataset (Peshawar)              │
│   30+ verified spots (Heritage, Food, Craft, Social)   │
│   Geocoded clusters: Old City / Saddar / University /  │
│                      Hayatabad / Ring Road             │
└────────────────────────────────────────────────────────┘
```

## 2. Data Models (TypeScript Interfaces)

```typescript
export interface Experience {
  id: string;
  name: string;
  urduName?: string;
  category: 'heritage' | 'food' | 'craft' | 'nature' | 'social';
  location: {
    area: 'Old City' | 'Saddar' | 'University Road' | 'Hayatabad' | 'Cantt';
    address: string;
    lat: number;
    lng: number;
  };
  pricing: {
    averageCostPerPerson: number; // in PKR
    entryFee: number;             // in PKR
    tier: 'free' | 'budget' | 'moderate' | 'premium';
  };
  timing: {
    openHour: string;   // e.g. "09:00"
    closeHour: string;  // e.g. "18:00"
    bestTimeToVisit: 'morning' | 'afternoon' | 'evening' | 'night';
    typicalDurationMinutes: number;
  };
  accessibility: {
    wheelchairAccessible: boolean;
    elderlyFriendly: boolean;
    strollerFriendly: boolean;
    notes?: string;
  };
  culturalStory: string;
  perksAndOffers?: string[];
  tags: string[];
}

export interface ItineraryStop {
  stopNumber: number;
  experience: Experience;
  arrivalTime: string;
  departureTime: string;
  estimatedCostPKR: number;
  activityDescription: string;
  insiderTip?: string;
  transitFromPreviousMinutes: number;
}

export interface Itinerary {
  id: string;
  title: string;
  theme: 'cultural_depth' | 'culinary_and_social' | 'family_leisure';
  summary: string;
  stops: ItineraryStop[];
  totalEstimatedCostPKR: number;
  budgetCeilingPKR: number;
  totalDurationMinutes: number;
  accessibilityScore: number; // 0 - 100
  tradeOffs: {
    pros: string[];
    cons: string[];
  };
}
```

## 3. Gemini Function Calling Protocol
The Gemini agent operates with tool declarations bound to deterministic application data:
1. `search_experiences`: Filters local experiences based on exact constraints.
2. `check_route_feasibility`: Verifies travel duration between historical quarters (e.g. Sethi House to Namak Mandi is 10 mins walk; Old City to Hayatabad is 35 mins drive).
3. `replan_disrupted_itinerary`: Takes current state, disruption reason (e.g., heavy downpour, Gor Khatri closed), remaining time, and remaining budget, returning alternative valid stops with explanatory justification.

## 4. Cloud Run Readiness
- Multi-stage Dockerfile builds the Vite frontend and compiles the Express backend.
- Express server serves static client assets in production while exposing `/api` endpoints on the environment-provided `$PORT`.
