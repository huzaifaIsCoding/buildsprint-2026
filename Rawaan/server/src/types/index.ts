export type ExperienceCategory =
  | 'heritage'
  | 'food'
  | 'craft'
  | 'nature'
  | 'social'
  | 'recreation'
  | 'business';

export type AreaCluster =
  | 'Old City (Andar Shehr)'
  | 'Saddar Cantonment'
  | 'University Road'
  | 'Hayatabad'
  | 'Khyber Pass Corridor'
  | 'Ring Road & Charsadda Road';

export type PriceTier = 'free' | 'budget' | 'moderate' | 'premium';

export type IndoorOutdoorType = 'indoor' | 'outdoor' | 'mixed';

export interface OfferRule {
  offerId: string;
  title: string;
  description: string;
  discountType: 'percentage' | 'flat' | 'free_item';
  discountValue: number; // e.g. 15 for 15% or 500 for PKR 500 flat
  minimumSpendingPKR: number;
  validDays: ('Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday')[];
  validFromHour: string; // "12:00"
  validToHour: string;   // "17:00"
  expirationDate: string; // ISO date e.g. "2027-12-31"
  applicableGroupSizeMin?: number;
  simulatedOffer: true;
}

export interface GooglePlaceMetadata {
  placeId: string;
  verifiedName: string;
  formattedAddress: string;
  businessStatus: 'OPERATIONAL' | 'CLOSED_TEMPORARILY' | 'CLOSED_PERMANENTLY';
  rating?: number;
  userRatingCount?: number;
  googleMapsUrl: string;
  isLive: boolean;
  sourceNote: string;
  photoReference?: string;
  photoUri?: string;
  photoAttribution?: {
    name: string;
    authorName?: string;
    authorUri?: string;
  };
}

export interface Experience {
  id: string;
  name: string;
  urduName: string;
  category: ExperienceCategory;
  location: {
    area: AreaCluster;
    address: string;
    lat: number;
    lng: number;
    indoorOutdoor: IndoorOutdoorType;
    nearestBrtStation?: string;
  };
  googlePlaceMetadata?: GooglePlaceMetadata;
  pricing: {
    averageCostPerPerson: number; // in PKR
    childCostPerPerson: number;   // in PKR (often discounted or 0)
    seniorCostPerPerson: number;  // in PKR
    entryFeePerPerson: number;    // in PKR
    familyComboPricePKR?: number; // Package if applicable
    tier: PriceTier;
    pricingNote?: string;
  };
  timing: {
    openHour: string;   // e.g. "09:00"
    closeHour: string;  // e.g. "18:00"
    closedDays: ('Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday')[];
    bestTimeToVisit: 'morning' | 'afternoon' | 'evening' | 'night';
    typicalDurationMinutes: number;
  };
  accessibility: {
    wheelchairAccessible: boolean;
    elderlyFriendly: boolean;
    strollerFriendly: boolean;
    physicalExertionLevel: 'low' | 'moderate' | 'high';
    notes: string;
  };
  culturalStory: string;
  insiderTip: string;
  offers: OfferRule[];
  tags: string[];
  operationalDataDisclaimer: string;
}

export type TransitMode = 'brt' | 'ride_hailing' | 'walking';

export interface TransitOption {
  mode: TransitMode;
  modeName: string;
  durationMinutes: number;
  estimatedCostPKR: number; // Group cost
  distanceKm: number;
  notes: string;
  brtBoardingStation?: string;
  brtAlightingStation?: string;
  routingSource?: 'google-routes-live' | 'zu-brt-verified' | 'modeled-estimate';
}

export interface GroupProfile {
  adults: number;
  children: number;
  seniors: number;
  mobilityConstraint: boolean;
  interests: ExperienceCategory[];
  budgetLimitPKR: number;
  startTime: string; // e.g. "09:30"
  endTime: string;   // e.g. "18:00"
  dayOfWeek: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  plannedVisitDate?: string; // ISO format e.g. "2026-12-28"
}

export interface AppliedOffer {
  offerId: string;
  title: string;
  originalCostPKR: number;
  discountPKR: number;
  finalCostPKR: number;
  explanation: string;
}

export interface ItineraryStop {
  stopNumber: number;
  experienceId: string;
  experienceName: string;
  urduName: string;
  category: ExperienceCategory;
  area: AreaCluster;
  arrivalTime: string;
  departureTime: string;
  durationMinutes: number;
  baseCostPKR: number;
  entryFeesPKR: number;
  appliedOffer?: AppliedOffer;
  netCostPKR: number;
  indoorOutdoor: IndoorOutdoorType;
  accessibilityNotes: string;
  isWheelchairAccessible?: boolean;
  isElderlyFriendly?: boolean;
  activityDescription: string;
  insiderTip: string;
  transitFromPrevious?: TransitOption;
  status?: 'completed' | 'in_progress' | 'upcoming' | 'skipped' | 'replaced';
}

export interface Itinerary {
  id: string;
  title: string;
  theme: 'cultural_heritage' | 'culinary_and_social' | 'family_comfort' | 'compact_explorer';
  summary: string;
  pacingNote: string;
  stops: ItineraryStop[];
  totalActivitiesCostPKR: number;
  totalTransitCostPKR: number;
  totalEstimatedCostPKR: number;
  totalSavingsPKR: number;
  budgetCeilingPKR: number;
  remainingBudgetPKR: number;
  totalDurationMinutes: number;
  accessibilityVerified: boolean;
  isStepFree?: boolean;
  accessibilitySummary: string;
  tradeOffs: {
    pros: string[];
    cons: string[];
    bestFor: string;
  };
  curatorNote: string;
  disclaimer: string;
  allowBrt?: boolean;
}

export interface PlanRequest {
  groupProfile: GroupProfile;
  preferredTheme?: 'heritage' | 'food' | 'balanced';
  allowBrt?: boolean;
  mustIncludeExperienceId?: string;
  selectedExperienceIds?: string[];
}

export type AiEngineType =
  | 'gemini-vertex'
  | 'mixed-gemini-deterministic'
  | 'deterministic-fallback';

export interface AiAttribution {
  engine: AiEngineType;
  model: string;
  liveIntegration: boolean;
  credentialsDetected: boolean;
  statusMessage: string;
  geminiCallSucceeded?: boolean;
  geminiSuggestionsUsed?: boolean;
}

export interface JourneySession {
  sessionId: string;
  itinerary: Itinerary;
  currentStopIndex: number;
  actualSpentSoFar: number;
  startedAt: number;
  closedExperienceIds?: string[];
  stopSpendings?: Record<number, number>;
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
  weatherContext?: {
    temperatureC: number;
    condition: string;
    isRaining: boolean;
    advisory: string;
    source: 'open-meteo-live' | 'seasonal-fallback';
  };
  message?: string;
}

export type DisruptionType =
  | 'rain'
  | 'venue_closure'
  | 'expired_offer'
  | 'traffic_congestion'
  | 'combined_rain_and_closure';

export interface DisruptionEvent {
  type: DisruptionType;
  description: string;
  affectedStopNumber?: number;
  affectedExperienceId?: string;
  affectedStopNumbers?: number[];
  affectedExperienceIds?: string[];
  currentStopNumber: number; // 1-based index of current/active stop
  completedStopCount?: number; // Count of stops already completed
  actualSpentSoFarPKR: number;
  currentTime: string; // e.g. "13:30"
}

export interface ReplanDiffStop {
  stopNumber: number;
  experienceId: string;
  experienceName: string;
  area: string;
  category: string;
  timing?: string;
  costPKR?: number;
  reason?: string;
  photoUrl?: string;
  author?: string;
}

export interface ReplanTimingDiff {
  stopNumber: number;
  experienceName: string;
  originalArrival: string;
  revisedArrival: string;
  originalDeparture: string;
  revisedDeparture: string;
  transitSummary?: string;
}

export interface ReplanPreservedStop {
  stopNumber: number;
  experienceName: string;
  spentPKR: number;
  departureTime: string;
}

export interface ReplanDisruptionSummary {
  disruptionType: DisruptionType;
  trigger: string;
  whyChanged: string;
  changesSummary: string[];
  costImpactPKR: number; // Difference (+ or -)
  timeImpactMinutes: number;
  removedStops?: ReplanDiffStop[];
  replacementStops?: ReplanDiffStop[];
  timingAdjustments?: ReplanTimingDiff[];
  preservedCompletedStops?: ReplanPreservedStop[];
  revisedEstimatedTotalPKR?: number;
  remainingBudgetPKR?: number;
  actualSpentSoFarPKR?: number;
}

export interface ReplanRequest {
  originalItinerary: Itinerary;
  groupProfile: GroupProfile;
  disruption: DisruptionEvent;
  allowBrt?: boolean;
}

export interface ReplanResponse {
  success: boolean;
  originalItineraryId: string;
  revisedItinerary?: Itinerary;
  disruptionSummary: ReplanDisruptionSummary;
  requiresUserApproval: boolean;
  userPrompt: string;
  toolActivitySummary: string[];
  aiAttribution: AiAttribution;
  message?: string;
}
