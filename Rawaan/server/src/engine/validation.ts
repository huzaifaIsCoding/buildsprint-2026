import {
  Experience,
  GroupProfile,
  Itinerary,
  ItineraryStop,
  OfferRule,
  AppliedOffer
} from '../types';

export function timeToMinutes(timeStr: string): number {
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + (minutes || 0);
}

export function minutesToTime(totalMinutes: number): string {
  const normalized = Math.max(0, Math.min(1439, totalMinutes));
  const hours = Math.floor(normalized / 60);
  const minutes = normalized % 60;
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
}

export interface CostBreakdown {
  baseActivityCostPKR: number;
  entryFeesPKR: number;
  grossTotalPKR: number;
  appliedOffer?: AppliedOffer;
  netCostPKR: number;
}

/**
 * Accurately computes group-level PKR cost for an experience
 */
export function calculateGroupExperienceCost(
  experience: Experience,
  groupProfile: GroupProfile,
  arrivalTime: string
): CostBreakdown {
  const adults = groupProfile.adults || 0;
  const children = groupProfile.children || 0;
  const seniors = groupProfile.seniors || 0;
  const totalPeople = adults + children + seniors;

  const pricing = experience.pricing;

  // Base activity cost (food, tea, workshops, materials)
  const adultActivity = adults * pricing.averageCostPerPerson;
  const childActivity = children * (pricing.childCostPerPerson ?? pricing.averageCostPerPerson * 0.6);
  const seniorActivity = seniors * (pricing.seniorCostPerPerson ?? pricing.averageCostPerPerson * 0.8);
  const baseActivityCostPKR = Math.round(adultActivity + childActivity + seniorActivity);

  // Entry fees per person
  const entryFeePerPerson = pricing.entryFeePerPerson || 0;
  // Many Peshawar heritage sites have senior/child concessions
  const adultEntry = adults * entryFeePerPerson;
  const childEntry = children * Math.round(entryFeePerPerson * 0.5);
  const seniorEntry = seniors * Math.round(entryFeePerPerson * 0.5);
  const entryFeesPKR = adultEntry + childEntry + seniorEntry;

  const grossTotalPKR = baseActivityCostPKR + entryFeesPKR;

  // Check applicable offers
  const appliedOffer = evaluateBestOffer(experience, groupProfile, arrivalTime, grossTotalPKR);
  const netCostPKR = appliedOffer ? appliedOffer.finalCostPKR : grossTotalPKR;

  return {
    baseActivityCostPKR,
    entryFeesPKR,
    grossTotalPKR,
    appliedOffer,
    netCostPKR
  };
}

/**
 * Validates and finds the single best applicable offer rule
 */
export function evaluateBestOffer(
  experience: Experience,
  groupProfile: GroupProfile,
  arrivalTime: string,
  grossCostPKR: number
): AppliedOffer | undefined {
  if (!experience.offers || experience.offers.length === 0) {
    return undefined;
  }

  const arrivalMinutes = timeToMinutes(arrivalTime);
  const totalGroupSize = groupProfile.adults + groupProfile.children + groupProfile.seniors;
  
  // Evaluate promotional eligibility against planned visit date rather than server's current date alone
  const targetDateStr = groupProfile.plannedVisitDate || new Date().toISOString().split('T')[0];
  const targetDate = new Date(targetDateStr);

  let bestOffer: AppliedOffer | undefined = undefined;
  let maxDiscount = 0;

  for (const offer of experience.offers) {
    // 1. Day of week check
    if (offer.validDays && offer.validDays.length > 0 && !offer.validDays.includes(groupProfile.dayOfWeek)) {
      continue;
    }

    // 2. Time window check
    const fromMinutes = timeToMinutes(offer.validFromHour);
    const toMinutes = timeToMinutes(offer.validToHour);
    if (arrivalMinutes < fromMinutes || arrivalMinutes > toMinutes) {
      continue;
    }

    // 3. Minimum group size check
    if (offer.applicableGroupSizeMin && totalGroupSize < offer.applicableGroupSizeMin) {
      continue;
    }

    // 4. Minimum spending threshold check
    if (grossCostPKR < offer.minimumSpendingPKR) {
      continue;
    }

    // 5. Expiration check evaluated against planned visit date
    const expDate = new Date(offer.expirationDate);
    if (expDate < targetDate) {
      continue; // Expired on the planned visit date!
    }

    // Calculate discount amount
    let discountAmount = 0;
    if (offer.discountType === 'percentage') {
      discountAmount = Math.round((grossCostPKR * offer.discountValue) / 100);
    } else if (offer.discountType === 'flat') {
      discountAmount = Math.min(grossCostPKR, offer.discountValue);
    } else if (offer.discountType === 'free_item') {
      discountAmount = Math.min(grossCostPKR, offer.discountValue);
    }

    if (discountAmount > maxDiscount) {
      maxDiscount = discountAmount;
      bestOffer = {
        offerId: offer.offerId,
        title: offer.title,
        originalCostPKR: grossCostPKR,
        discountPKR: discountAmount,
        finalCostPKR: Math.max(0, grossCostPKR - discountAmount),
        explanation: `${offer.title}: saved PKR ${discountAmount.toLocaleString()} (${offer.description})`
      };
    }
  }

  return bestOffer;
}

export interface OperatingHoursCheck {
  valid: boolean;
  reason?: string;
}

/**
 * Validates opening hours, closed days, and prayer/lunch breaks
 */
export function checkOperatingHours(
  experience: Experience,
  arrivalTime: string,
  durationMinutes: number,
  dayOfWeek: GroupProfile['dayOfWeek']
): OperatingHoursCheck {
  // 1. Closed day check
  if (experience.timing.closedDays.includes(dayOfWeek)) {
    return {
      valid: false,
      reason: `${experience.name} is closed on ${dayOfWeek}s (regular closure).`
    };
  }

  const arrivalMin = timeToMinutes(arrivalTime);
  const departureMin = arrivalMin + durationMinutes;
  const openMin = timeToMinutes(experience.timing.openHour);
  const closeMin = timeToMinutes(experience.timing.closeHour);

  if (arrivalMin < openMin) {
    return {
      valid: false,
      reason: `Arrival at ${arrivalTime} is prior to opening time (${experience.timing.openHour}).`
    };
  }

  if (departureMin > closeMin) {
    return {
      valid: false,
      reason: `Departure at ${minutesToTime(departureMin)} exceeds closing time (${experience.timing.closeHour}).`
    };
  }

  // 2. Special check: Friday Jummah prayer window (12:45 - 14:15) for bazaars and heritage shrines
  if (dayOfWeek === 'Friday' && experience.category !== 'nature') {
    const jummahStart = timeToMinutes('12:45');
    const jummahEnd = timeToMinutes('14:15');
    const hasOverlap = Math.max(arrivalMin, jummahStart) < Math.min(departureMin, jummahEnd);
    if (hasOverlap) {
      return {
        valid: false,
        reason: `${experience.name} suspends operations during Friday Jummah prayers (12:45 - 14:15).`
      };
    }
  }

  return { valid: true };
}

export interface AccessibilityCheck {
  valid: boolean;
  reason?: string;
  isWheelchairAccessible: boolean;
  isElderlyFriendly: boolean;
}

/**
 * Enforces strict accessibility verification for limited mobility / elderly members
 */
export function checkAccessibility(
  experience: Experience,
  groupProfile: GroupProfile
): AccessibilityCheck {
  const isWheelchair = experience.accessibility.wheelchairAccessible;
  const isElderly = experience.accessibility.elderlyFriendly;

  if (groupProfile.mobilityConstraint) {
    // If there is an elderly grandparent with limited mobility, site MUST either be wheelchair accessible or senior friendly with low physical exertion
    if (!isWheelchair && !isElderly) {
      return {
        valid: false,
        reason: `${experience.name} requires steep historic stairs/uneven terrain (${experience.accessibility.notes}) and does not accommodate limited-mobility visitors.`,
        isWheelchairAccessible: isWheelchair,
        isElderlyFriendly: isElderly
      };
    }

    if (experience.accessibility.physicalExertionLevel !== 'low') {
      return {
        valid: false,
        reason: `${experience.name} involves ${experience.accessibility.physicalExertionLevel} physical exertion incompatible with mobility constraints (${experience.accessibility.notes}).`,
        isWheelchairAccessible: isWheelchair,
        isElderlyFriendly: isElderly
      };
    }
  }

  return {
    valid: true,
    isWheelchairAccessible: isWheelchair,
    isElderlyFriendly: isElderly
  };
}

export interface ItineraryValidationReport {
  isValid: boolean;
  errors: string[];
  warnings: string[];
  totalActivitiesCostPKR: number;
  totalTransitCostPKR: number;
  totalCostPKR: number;
  totalSavingsPKR: number;
  remainingBudgetPKR: number;
}

/**
 * Deterministically validates an entire itinerary against constraints and budget limits
 */
export function validateItinerary(
  itinerary: Itinerary,
  groupProfile: GroupProfile
): ItineraryValidationReport {
  const errors: string[] = [];
  const warnings: string[] = [];

  // 1. Must contain at least four stops
  if (itinerary.stops.length < 4) {
    errors.push(
      `Itinerary has only ${itinerary.stops.length} stop(s); hackathon requirements specify at least 4 timed stops.`
    );
  }

  let totalActivitiesCostPKR = 0;
  let totalTransitCostPKR = 0;
  let totalSavingsPKR = 0;

  let lastDepartureMinutes = timeToMinutes(groupProfile.startTime);

  itinerary.stops.forEach((stop, index) => {
    totalActivitiesCostPKR += stop.netCostPKR;
    if (stop.appliedOffer) {
      totalSavingsPKR += stop.appliedOffer.discountPKR;
    }

    if (stop.transitFromPrevious) {
      totalTransitCostPKR += stop.transitFromPrevious.estimatedCostPKR;
    }

    // Sequence & timing check
    const arrivalMin = timeToMinutes(stop.arrivalTime);
    const departureMin = timeToMinutes(stop.departureTime);

    if (arrivalMin < lastDepartureMinutes) {
      errors.push(
        `Stop #${index + 1} (${stop.experienceName}) arrival time (${stop.arrivalTime}) is earlier than previous transit arrival (${minutesToTime(lastDepartureMinutes)}).`
      );
    }

    if (departureMin <= arrivalMin) {
      errors.push(
        `Stop #${index + 1} (${stop.experienceName}) has invalid duration (arrival: ${stop.arrivalTime}, departure: ${stop.departureTime}).`
      );
    }

    lastDepartureMinutes = departureMin;
  });

  const totalCostPKR = totalActivitiesCostPKR + totalTransitCostPKR;
  const remainingBudgetPKR = groupProfile.budgetLimitPKR - totalCostPKR;

  // 2. Budget Ceiling Enforcement
  if (totalCostPKR > groupProfile.budgetLimitPKR) {
    const overrun = totalCostPKR - groupProfile.budgetLimitPKR;
    errors.push(
      `Budget ceiling exceeded: Total estimated cost (PKR ${totalCostPKR.toLocaleString()}) exceeds limit (PKR ${groupProfile.budgetLimitPKR.toLocaleString()}) by PKR ${overrun.toLocaleString()}.`
    );
  }

  // 3. Time ceiling enforcement: Itinerary must not exceed traveler's requested end time
  const itineraryEndMin = lastDepartureMinutes;
  const profileEndMin = timeToMinutes(groupProfile.endTime);
  if (itineraryEndMin > profileEndMin) {
    errors.push(
      `Itinerary concludes at ${minutesToTime(itineraryEndMin)}, which is ${itineraryEndMin - profileEndMin} minutes after requested end time (${groupProfile.endTime}).`
    );
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
    totalActivitiesCostPKR,
    totalTransitCostPKR,
    totalCostPKR,
    totalSavingsPKR,
    remainingBudgetPKR
  };
}
