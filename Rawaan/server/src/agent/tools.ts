import { FunctionDeclaration, Type } from '@google/genai';
import { PESHAWAR_EXPERIENCES } from '../data/experiences';
import { calculateTransitOptions, selectBestTransit } from '../data/transit';
import {
  calculateGroupExperienceCost,
  checkOperatingHours,
  checkAccessibility,
  evaluateBestOffer
} from '../engine/validation';
import { GroupProfile, TransitOption } from '../types';

export const DISCOVER_EXPERIENCES_DECLARATION: FunctionDeclaration = {
  name: 'discoverExperiences',
  description:
    'Discovers and filters authentic Peshawar experiences based on category, area, budget tier, indoor/outdoor setting, and accessibility constraints.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      category: {
        type: Type.STRING,
        description: 'Optional category: heritage, food, craft, nature, social, recreation, or business'
      },
      area: {
        type: Type.STRING,
        description:
          'Optional area: "Old City (Andar Shehr)", "Saddar Cantonment", "University Road", "Hayatabad", "Khyber Pass Corridor", "Ring Road & Charsadda Road"'
      },
      maxCostPerPerson: {
        type: Type.NUMBER,
        description: 'Maximum average cost per person in PKR'
      },
      indoorOnly: {
        type: Type.BOOLEAN,
        description: 'Whether to restrict to indoor spaces only (e.g. for rainy weather)'
      },
      requireElderlyFriendly: {
        type: Type.BOOLEAN,
        description: 'Whether the venue must be elderly friendly with gentle physical exertion'
      },
      requireWheelchairAccessible: {
        type: Type.BOOLEAN,
        description: 'Whether the venue must have step-free wheelchair accessibility'
      }
    }
  }
};

export const CHECK_VENUE_AVAILABILITY_DECLARATION: FunctionDeclaration = {
  name: 'checkVenueAvailability',
  description:
    'Verifies operating hours, closed days, and prayer break windows for a specified Peshawar experience.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      experienceId: {
        type: Type.STRING,
        description: 'Unique experience ID (e.g., exp_sethi_house, exp_peshawar_museum)'
      },
      arrivalTime: {
        type: Type.STRING,
        description: 'Arrival time in HH:MM format (e.g., "10:30")'
      },
      durationMinutes: {
        type: Type.NUMBER,
        description: 'Anticipated visit duration in minutes'
      },
      dayOfWeek: {
        type: Type.STRING,
        description: 'Day of week: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday'
      }
    },
    required: ['experienceId', 'arrivalTime', 'dayOfWeek']
  }
};

export const VALIDATE_OFFER_SAVINGS_DECLARATION: FunctionDeclaration = {
  name: 'validateOfferSavings',
  description:
    'Evaluates applicable promotional discounts, family bundles, and group concessions for an experience under structured rules.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      experienceId: {
        type: Type.STRING,
        description: 'Unique experience ID'
      },
      grossCostPKR: {
        type: Type.NUMBER,
        description: 'Gross cost in PKR before discounts'
      },
      arrivalTime: {
        type: Type.STRING,
        description: 'Arrival time in HH:MM format'
      },
      dayOfWeek: {
        type: Type.STRING,
        description: 'Day of week'
      },
      groupSize: {
        type: Type.NUMBER,
        description: 'Total number of people in the group'
      }
    },
    required: ['experienceId', 'grossCostPKR', 'arrivalTime', 'dayOfWeek']
  }
};

export const CALCULATE_TRANSIT_ROUTE_DECLARATION: FunctionDeclaration = {
  name: 'calculateTransitRoute',
  description:
    'Calculates route distance, travel duration, and group PKR cost between two Peshawar experiences using Zu Peshawar BRT, ride-hailing (rickshaw/cab), or walking.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      originExperienceId: {
        type: Type.STRING,
        description: 'Origin experience ID'
      },
      destinationExperienceId: {
        type: Type.STRING,
        description: 'Destination experience ID'
      },
      mobilityConstraint: {
        type: Type.BOOLEAN,
        description: 'Whether someone has limited mobility requiring step-free transit or vehicle drop-off'
      },
      preferBrt: {
        type: Type.BOOLEAN,
        description: 'Whether to prioritize Zu Peshawar BRT for cost efficiency'
      }
    },
    required: ['originExperienceId', 'destinationExperienceId']
  }
};

export const ALL_TOOL_DECLARATIONS = [
  DISCOVER_EXPERIENCES_DECLARATION,
  CHECK_VENUE_AVAILABILITY_DECLARATION,
  VALIDATE_OFFER_SAVINGS_DECLARATION,
  CALCULATE_TRANSIT_ROUTE_DECLARATION
];

// Tool Execution Dispatcher
export function executeToolCall(
  name: string,
  args: Record<string, any>,
  groupProfile: GroupProfile
): { result: any; summary: string } {
  switch (name) {
    case 'discoverExperiences': {
      let matches = [...PESHAWAR_EXPERIENCES];

      if (args.category) {
        matches = matches.filter((exp) => exp.category === args.category);
      }
      if (args.area) {
        matches = matches.filter((exp) => exp.location.area === args.area);
      }
      if (args.maxCostPerPerson) {
        matches = matches.filter(
          (exp) => exp.pricing.averageCostPerPerson <= args.maxCostPerPerson
        );
      }
      if (args.indoorOnly) {
        matches = matches.filter((exp) => exp.location.indoorOutdoor === 'indoor');
      }
      if (args.requireElderlyFriendly) {
        matches = matches.filter((exp) => exp.accessibility.elderlyFriendly);
      }
      if (args.requireWheelchairAccessible) {
        matches = matches.filter((exp) => exp.accessibility.wheelchairAccessible);
      }

      const summaryList = matches.map((m) => ({
        id: m.id,
        name: m.name,
        category: m.category,
        area: m.location.area,
        costPerPersonPKR: m.pricing.averageCostPerPerson,
        entryFeePKR: m.pricing.entryFeePerPerson,
        timing: `${m.timing.openHour} - ${m.timing.closeHour}`,
        closedDays: m.timing.closedDays,
        indoorOutdoor: m.location.indoorOutdoor,
        wheelchairAccessible: m.accessibility.wheelchairAccessible,
        elderlyFriendly: m.accessibility.elderlyFriendly,
        activeOffersCount: m.offers.length
      }));

      return {
        result: {
          count: matches.length,
          experiences: summaryList
        },
        summary: `Discovered ${matches.length} experience(s) matching criteria [category: ${args.category || 'any'}, indoorOnly: ${!!args.indoorOnly}, accessible: ${!!args.requireElderlyFriendly}]`
      };
    }

    case 'checkVenueAvailability': {
      const exp = PESHAWAR_EXPERIENCES.find((e) => e.id === args.experienceId);
      if (!exp) {
        return {
          result: { available: false, error: `Experience ${args.experienceId} not found.` },
          summary: `Failed availability check: Experience ID ${args.experienceId} not found.`
        };
      }

      const duration = args.durationMinutes || exp.timing.typicalDurationMinutes;
      const hoursCheck = checkOperatingHours(exp, args.arrivalTime, duration, args.dayOfWeek);
      const accessCheck = checkAccessibility(exp, groupProfile);

      return {
        result: {
          experienceId: exp.id,
          name: exp.name,
          available: hoursCheck.valid && accessCheck.valid,
          hoursValid: hoursCheck.valid,
          hoursReason: hoursCheck.reason,
          accessibilityValid: accessCheck.valid,
          accessibilityReason: accessCheck.reason,
          openHour: exp.timing.openHour,
          closeHour: exp.timing.closeHour,
          closedDays: exp.timing.closedDays
        },
        summary: `Checked availability for "${exp.name}" at ${args.arrivalTime}: ${hoursCheck.valid && accessCheck.valid ? 'Verified Open & Accessible' : 'Constraint Conflict: ' + (hoursCheck.reason || accessCheck.reason)}`
      };
    }

    case 'validateOfferSavings': {
      const exp = PESHAWAR_EXPERIENCES.find((e) => e.id === args.experienceId);
      if (!exp) {
        return {
          result: { applicable: false, error: 'Experience not found' },
          summary: `No offer check possible for missing experience ${args.experienceId}`
        };
      }

      const offer = evaluateBestOffer(exp, groupProfile, args.arrivalTime, args.grossCostPKR);
      if (offer) {
        return {
          result: {
            applicable: true,
            offerTitle: offer.title,
            originalCostPKR: offer.originalCostPKR,
            discountPKR: offer.discountPKR,
            finalCostPKR: offer.finalCostPKR,
            explanation: offer.explanation
          },
          summary: `Validated active offer for "${exp.name}": Saved PKR ${offer.discountPKR.toLocaleString()} via "${offer.title}"`
        };
      }

      return {
        result: {
          applicable: false,
          reason: 'No qualifying active promotional offer or minimum spending threshold not met'
        },
        summary: `Checked offers for "${exp.name}": Standard pricing applies (no qualifying promotional bundle)`
      };
    }

    case 'calculateTransitRoute': {
      const origin = PESHAWAR_EXPERIENCES.find((e) => e.id === args.originExperienceId);
      const dest = PESHAWAR_EXPERIENCES.find((e) => e.id === args.destinationExperienceId);

      if (!origin || !dest) {
        return {
          result: { error: 'Invalid origin or destination experience ID' },
          summary: `Transit error: Invalid IDs (${args.originExperienceId} -> ${args.destinationExperienceId})`
        };
      }

      const options = calculateTransitOptions(
        { lat: origin.location.lat, lng: origin.location.lng, area: origin.location.area, name: origin.name },
        { lat: dest.location.lat, lng: dest.location.lng, area: dest.location.area, name: dest.name },
        groupProfile
      );

      const best = selectBestTransit(options, groupProfile, args.preferBrt ?? true);

      return {
        result: {
          origin: origin.name,
          destination: dest.name,
          distanceKm: best.distanceKm,
          selectedMode: best.mode,
          modeName: best.modeName,
          durationMinutes: best.durationMinutes,
          groupCostPKR: best.estimatedCostPKR,
          allOptions: options
        },
        summary: `Calculated transit from "${origin.name}" to "${dest.name}": ${best.modeName} (${best.distanceKm} km, ~${best.durationMinutes} min, PKR ${best.estimatedCostPKR} group fare)`
      };
    }

    default:
      return {
        result: { error: `Unknown tool name ${name}` },
        summary: `Unrecognized tool call: ${name}`
      };
  }
}
