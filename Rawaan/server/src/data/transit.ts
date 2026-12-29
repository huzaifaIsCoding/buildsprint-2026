import { AreaCluster, GroupProfile, TransitMode, TransitOption } from '../types';
import { computeRoute } from '../services/routes';

/**
 * Official Zu Peshawar BRT Fare Structure (TransPeshawar Official July 2025 Revision):
 * - Minimum baseline fare: PKR 30 (effective July 2025, increased from legacy PKR 20)
 * - Incremental zone bracket fare: PKR 5 per zone traveled
 * - Children (under 12) & Seniors (60+): 50% concession fare rounded
 */
export const ZU_BRT_FARE_BASELINE_PKR = 30;
export const ZU_BRT_FARE_PER_ZONE_PKR = 5;

export interface BrtStation {
  id: string;
  name: string;
  urduName: string;
  zone: number; // 1 to 8 from Chamkani to Karkhano
  area: AreaCluster;
  lat: number;
  lng: number;
  hasElevatorAndRamps: boolean;
}

export const ZU_PESHAWAR_BRT_STATIONS: BrtStation[] = [
  {
    id: 'brt_chamkani',
    name: 'Chamkani Station',
    urduName: 'چمکنی اسٹیشن',
    zone: 1,
    area: 'Ring Road & Charsadda Road',
    lat: 34.0125,
    lng: 71.6421,
    hasElevatorAndRamps: true
  },
  {
    id: 'brt_malik_saad',
    name: 'Malik Saad Shaheed Station',
    urduName: 'ملک سعد شہید اسٹیشن',
    zone: 2,
    area: 'Old City (Andar Shehr)',
    lat: 34.0152,
    lng: 71.5821,
    hasElevatorAndRamps: true
  },
  {
    id: 'brt_khyber_bazaar',
    name: 'Khyber Bazaar Station',
    urduName: 'خیبر بازار اسٹیشن',
    zone: 3,
    area: 'Old City (Andar Shehr)',
    lat: 34.0092,
    lng: 71.5711,
    hasElevatorAndRamps: true
  },
  {
    id: 'brt_railway_saddar',
    name: 'Saddar / Railway Station',
    urduName: 'صدر ریلوے اسٹیشن',
    zone: 4,
    area: 'Saddar Cantonment',
    lat: 34.0068,
    lng: 71.5615,
    hasElevatorAndRamps: true
  },
  {
    id: 'brt_saddar',
    name: 'Saddar Station',
    urduName: 'صدر اسٹیشن',
    zone: 4,
    area: 'Saddar Cantonment',
    lat: 34.0028,
    lng: 71.5524,
    hasElevatorAndRamps: true
  },
  {
    id: 'brt_cantt',
    name: 'Cantonment Station',
    urduName: 'کینٹ اسٹیشن',
    zone: 4,
    area: 'Saddar Cantonment',
    lat: 34.0041,
    lng: 71.5431,
    hasElevatorAndRamps: true
  },
  {
    id: 'brt_tehkal',
    name: 'Tehkal Station',
    urduName: 'تہکال اسٹیشن',
    zone: 5,
    area: 'University Road',
    lat: 33.9958,
    lng: 71.5034,
    hasElevatorAndRamps: true
  },
  {
    id: 'brt_university',
    name: 'University of Peshawar Station',
    urduName: 'یونیورسٹی آف پشاور اسٹیشن',
    zone: 6,
    area: 'University Road',
    lat: 33.9978,
    lng: 71.4825,
    hasElevatorAndRamps: true
  },
  {
    id: 'brt_bab_e_peshawar',
    name: 'Bab-e-Peshawar Station',
    urduName: 'بابِ پشاور اسٹیشن',
    zone: 7,
    area: 'Hayatabad',
    lat: 33.9841,
    lng: 71.4412,
    hasElevatorAndRamps: true
  },
  {
    id: 'brt_karkhano',
    name: 'Karkhano Market Station',
    urduName: 'کارخانو مارکیٹ اسٹیشن',
    zone: 8,
    area: 'Khyber Pass Corridor',
    lat: 33.9982,
    lng: 71.4012,
    hasElevatorAndRamps: true
  }
];

// Haversine formula to calculate straight-line distance in km
export function calculateDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const directDistance = R * c;
  // Road routing multiplier for urban Peshawar turns (approx 1.3x)
  return Math.round(directDistance * 1.3 * 10) / 10;
}

export function findNearestBrtStation(lat: number, lng: number): BrtStation {
  let closest = ZU_PESHAWAR_BRT_STATIONS[0];
  let minDistance = Infinity;

  for (const station of ZU_PESHAWAR_BRT_STATIONS) {
    const dist = calculateDistanceKm(lat, lng, station.lat, station.lng);
    if (dist < minDistance) {
      minDistance = dist;
      closest = station;
    }
  }

  return closest;
}

/**
 * Calculates transit options between two geographical coordinates
 * Evaluates Zu Peshawar BRT, ride-hailing (rickshaw/cab), and walking.
 */
export function calculateTransitOptions(
  origin: { lat: number; lng: number; area: AreaCluster; name: string },
  destination: { lat: number; lng: number; area: AreaCluster; name: string },
  groupProfile: GroupProfile
): TransitOption[] {
  const roadDistanceKm = calculateDistanceKm(origin.lat, origin.lng, destination.lat, destination.lng);
  const options: TransitOption[] = [];

  const totalPeople = groupProfile.adults + groupProfile.children + groupProfile.seniors;

  // 1. Walking option (feasible only for short distances and if mobility constraints allow)
  if (roadDistanceKm <= 1.2) {
    // If mobility constrained (e.g. wheelchair/grandparent), walking > 0.4 km is strenuous
    const isFeasibleWalk = !groupProfile.mobilityConstraint || roadDistanceKm <= 0.4;
    const walkMinutes = Math.round(roadDistanceKm * (groupProfile.mobilityConstraint ? 20 : 14));

    if (isFeasibleWalk) {
      options.push({
        mode: 'walking',
        modeName: 'Walking',
        distanceKm: roadDistanceKm,
        durationMinutes: Math.max(5, walkMinutes),
        estimatedCostPKR: 0,
        routingSource: 'modeled-estimate',
        notes:
          groupProfile.mobilityConstraint && roadDistanceKm <= 0.4
            ? 'Short level pedestrian heritage walk with smooth paving; suitable for seniors at a gentle pace.'
            : 'Scenic walk through historic Old City / Saddar streets with no transit cost.'
      });
    }
  }

  // 2. Zu Peshawar BRT Option (Only feasible when boarding and alighting stations are distinct)
  const originStation = findNearestBrtStation(origin.lat, origin.lng);
  const destStation = findNearestBrtStation(destination.lat, destination.lng);

  const walkToOriginBrt = calculateDistanceKm(origin.lat, origin.lng, originStation.lat, originStation.lng);
  const walkFromDestBrt = calculateDistanceKm(destination.lat, destination.lng, destStation.lat, destStation.lng);

  // BRT makes sense if stations are distinct AND distance is over 1.2 km or crosses clusters
  if (originStation.id !== destStation.id && (roadDistanceKm >= 1.2 || origin.area !== destination.area)) {
    const zonesTraveled = Math.abs(destStation.zone - originStation.zone);
    const brtRideMinutes = Math.max(10, zonesTraveled * 4 + 6);
    const accessMinutes = Math.round((walkToOriginBrt + walkFromDestBrt) * 12) + 5; // buffer for boarding
    const totalBrtTime = brtRideMinutes + accessMinutes;

    // Zu Peshawar Fare formula (TransPeshawar July 2025 Revision: PKR 30 base + PKR 5 per zone)
    const adultFare = Math.min(60, ZU_BRT_FARE_BASELINE_PKR + zonesTraveled * ZU_BRT_FARE_PER_ZONE_PKR);
    const childFare = Math.round(adultFare * 0.5);
    const seniorFare = Math.round(adultFare * 0.5);

    const totalGroupFare =
      groupProfile.adults * adultFare +
      groupProfile.children * childFare +
      groupProfile.seniors * seniorFare;

    options.push({
      mode: 'brt',
      modeName: 'Zu BRT',
      distanceKm: roadDistanceKm,
      durationMinutes: totalBrtTime,
      estimatedCostPKR: totalGroupFare,
      brtBoardingStation: originStation.name,
      brtAlightingStation: destStation.name,
      routingSource: 'zu-brt-verified',
      notes: `Board at ${originStation.name}, alight at ${destStation.name}. Fully climate-controlled with elevators, priority wheelchair bays, and step-free level boarding at every station.`
    });
  }

  // 3. Ride-Hailing / Auto-Rickshaw Option (Door-to-door direct)
  const baseRideFare = 150;
  const perKmRate = 45;
  const vehicleMultiplier = totalPeople > 4 ? 1.2 : 1.0;
  const directRideMinutes = Math.round(roadDistanceKm * 3.2 + 8); // Peshawar traffic buffer
  const rideCost = Math.round((baseRideFare + roadDistanceKm * perKmRate) * vehicleMultiplier);

  options.push({
    mode: 'ride_hailing',
    modeName: 'Rickshaw',
    distanceKm: roadDistanceKm,
    durationMinutes: directRideMinutes,
    estimatedCostPKR: rideCost,
    routingSource: 'modeled-estimate',
    notes:
      groupProfile.mobilityConstraint
        ? 'Direct vehicle drop-off at entrance; zero walking required between stops, ideal for elderly or limited mobility.'
        : 'Convenient direct hop without station transit.'
  });

  return options;
}

/**
 * Async version of calculateTransitOptions that queries Google Routes API
 * for live driving and walking route telemetry when available.
 */
export async function calculateTransitOptionsAsync(
  origin: { lat: number; lng: number; area: AreaCluster; name: string },
  destination: { lat: number; lng: number; area: AreaCluster; name: string },
  groupProfile: GroupProfile
): Promise<TransitOption[]> {
  const [driveRoute, walkRoute] = await Promise.all([
    computeRoute(origin, destination, 'DRIVE'),
    computeRoute(origin, destination, 'WALK')
  ]);

  const roadDistanceKm = driveRoute.distanceKm;
  const totalPeople = groupProfile.adults + groupProfile.children + groupProfile.seniors;
  const options: TransitOption[] = [];

  // 1. Walking option
  if (walkRoute.distanceKm <= 1.2) {
    const isFeasibleWalk = !groupProfile.mobilityConstraint || walkRoute.distanceKm <= 0.4;
    const walkMinutes = groupProfile.mobilityConstraint
      ? Math.round(walkRoute.durationMinutes * 1.3)
      : walkRoute.durationMinutes;

    if (isFeasibleWalk) {
      options.push({
        mode: 'walking',
        modeName: 'Walking',
        distanceKm: walkRoute.distanceKm,
        durationMinutes: Math.max(5, walkMinutes),
        estimatedCostPKR: 0,
        routingSource: walkRoute.source,
        notes:
          groupProfile.mobilityConstraint && walkRoute.distanceKm <= 0.4
            ? 'Short level pedestrian heritage walk with smooth paving; suitable for seniors at a gentle pace.'
            : 'Scenic walk through historic Old City / Saddar streets with no transit cost.'
      });
    }
  }

  // 2. Zu Peshawar BRT Option (Only feasible when boarding and alighting stations are distinct)
  const originStation = findNearestBrtStation(origin.lat, origin.lng);
  const destStation = findNearestBrtStation(destination.lat, destination.lng);
  const walkToOriginBrt = calculateDistanceKm(origin.lat, origin.lng, originStation.lat, originStation.lng);
  const walkFromDestBrt = calculateDistanceKm(destination.lat, destination.lng, destStation.lat, destStation.lng);

  if (originStation.id !== destStation.id && (roadDistanceKm >= 1.2 || origin.area !== destination.area)) {
    const zonesTraveled = Math.abs(destStation.zone - originStation.zone);
    const brtRideMinutes = Math.max(10, zonesTraveled * 4 + 6);
    const accessMinutes = Math.round((walkToOriginBrt + walkFromDestBrt) * 12) + 5;
    const totalBrtTime = brtRideMinutes + accessMinutes;

    // Zu Peshawar Fare formula (TransPeshawar July 2025 Revision: PKR 30 base + PKR 5 per zone)
    const adultFare = Math.min(60, ZU_BRT_FARE_BASELINE_PKR + zonesTraveled * ZU_BRT_FARE_PER_ZONE_PKR);
    const childFare = Math.round(adultFare * 0.5);
    const seniorFare = Math.round(adultFare * 0.5);

    const totalGroupFare =
      groupProfile.adults * adultFare +
      groupProfile.children * childFare +
      groupProfile.seniors * seniorFare;

    options.push({
      mode: 'brt',
      modeName: 'Zu BRT',
      distanceKm: roadDistanceKm,
      durationMinutes: totalBrtTime,
      estimatedCostPKR: totalGroupFare,
      brtBoardingStation: originStation.name,
      brtAlightingStation: destStation.name,
      routingSource: 'zu-brt-verified',
      notes: `Board at ${originStation.name}, alight at ${destStation.name}. Fully climate-controlled with elevators, priority wheelchair bays, and step-free level boarding at every station.`
    });
  }

  // 3. Ride-Hailing / Auto-Rickshaw Option
  const baseRideFare = 150;
  const perKmRate = 45;
  const vehicleMultiplier = totalPeople > 4 ? 1.2 : 1.0;
  const rideCost = Math.round((baseRideFare + roadDistanceKm * perKmRate) * vehicleMultiplier);

  options.push({
    mode: 'ride_hailing',
    modeName: 'Rickshaw',
    distanceKm: roadDistanceKm,
    durationMinutes: driveRoute.durationMinutes,
    estimatedCostPKR: rideCost,
    routingSource: driveRoute.source,
    notes:
      groupProfile.mobilityConstraint
        ? 'Direct vehicle drop-off at entrance; zero walking required between stops, ideal for elderly or limited mobility.'
        : 'Convenient direct hop without station transit.'
  });

  return options;
}

/**
 * Selects the optimal transit option based on group preferences and accessibility
 */
export function selectBestTransit(
  options: TransitOption[],
  groupProfile: GroupProfile,
  preferBrt: boolean = true
): TransitOption {
  // When BRT is disabled, strictly exclude BRT from candidate options and fallbacks
  const availableOptions = preferBrt
    ? options
    : options.filter((o) => o.mode !== 'brt');

  if (availableOptions.length === 0) {
    return {
      mode: 'walking',
      modeName: 'Walking',
      distanceKm: 0.2,
      durationMinutes: 5,
      estimatedCostPKR: 0,
      notes: 'Direct pedestrian transition'
    };
  }

  // If there is an easy short walk (< 0.4 km) and no severe mobility issue, prefer walk
  const walk = availableOptions.find((o) => o.mode === 'walking');
  if (walk && walk.distanceKm <= 0.4) {
    return walk;
  }

  // If mobility constraint is strict, prefer ride-hailing for door-to-door ease unless BRT is requested and budget is tight
  if (groupProfile.mobilityConstraint) {
    const brt = preferBrt ? availableOptions.find((o) => o.mode === 'brt') : undefined;
    const ride = availableOptions.find((o) => o.mode === 'ride_hailing');

    if (preferBrt && brt) {
      return brt;
    }
    return ride || walk || availableOptions[0];
  }

  // Default: if BRT requested and available, use BRT; else ride; else walk
  const brt = preferBrt ? availableOptions.find((o) => o.mode === 'brt') : undefined;
  if (preferBrt && brt) {
    return brt;
  }

  const ride = availableOptions.find((o) => o.mode === 'ride_hailing');
  return ride || walk || availableOptions[0];
}
