import path from 'path';
import dotenv from 'dotenv';
dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config();

import { GoogleGenAI } from '@google/genai';
import { getPeshawarWeather } from './services/weather';
import { computeRoute } from './services/routes';
import { getExperiencePlaceMetadata, getPlacePhotoMediaUri } from './services/places';
import { executeLiveGeminiFunctionCalling, initializeGenAIClient } from './agent/gemini';
import { calculateTransitOptions } from './data/transit';
import { GroupProfile } from './types';

async function runLiveAcceptance() {
  console.log('================================================================');
  console.log('         RAWAAN STAGE 4 MANDATORY LIVE API ACCEPTANCE           ');
  console.log('================================================================\n');

  const report: {
    service: string;
    target: string;
    configured: boolean;
    liveRequestResult: string;
    status: 'VERIFIED' | 'FAILED';
    telemetry: any;
  }[] = [];

  // 1. Open-Meteo Live Weather
  console.log('Testing 1/6: Open-Meteo Real Weather Forecast API...');
  try {
    const weather = await getPeshawarWeather(true);
    const isLive = weather.source === 'open-meteo-live';
    report.push({
      service: 'Open-Meteo Weather API',
      target: 'api.open-meteo.com/v1/forecast (Peshawar: 34.0151, 71.5249)',
      configured: true,
      liveRequestResult: isLive
        ? `HTTP 200 OK — Temp: ${weather.temperatureC}°C, ${weather.condition}, Raining: ${weather.isRaining}`
        : `Non-live fallback received: ${weather.source}`,
      status: isLive ? 'VERIFIED' : 'FAILED',
      telemetry: {
        source: weather.source,
        temperatureC: weather.temperatureC,
        condition: weather.condition,
        advisory: weather.advisory,
        timestamp: weather.timestamp
      }
    });
    console.log(`  -> Open-Meteo Result: ${weather.temperatureC}°C, ${weather.condition} (Source: ${weather.source})\n`);
  } catch (err: any) {
    report.push({
      service: 'Open-Meteo Weather API',
      target: 'api.open-meteo.com/v1/forecast',
      configured: true,
      liveRequestResult: `Error: ${err?.message}`,
      status: 'FAILED',
      telemetry: null
    });
  }

  // 2. Google Places API (New)
  console.log('Testing 2/6: Google Places API (New)...');
  try {
    const sethi = await getExperiencePlaceMetadata('exp_sethi_house');
    const isLive = Boolean(sethi?.isLive);
    report.push({
      service: 'Google Places API (New)',
      target: 'places.googleapis.com/v1/places (Sethi House: ChIJ3TM5DK092TgR1l33cbacjbY)',
      configured: Boolean(process.env.GOOGLE_PLACES_API_KEY || process.env.GOOGLE_MAPS_API_KEY),
      liveRequestResult: isLive
        ? `HTTP 200 OK — Place: "${sethi?.verifiedName}", Status: ${sethi?.businessStatus}, Rating: ${sethi?.rating} (${sethi?.userRatingCount} reviews)`
        : `Failed to receive live API response (Source: ${sethi?.sourceNote})`,
      status: isLive ? 'VERIFIED' : 'FAILED',
      telemetry: {
        placeId: sethi?.placeId,
        verifiedName: sethi?.verifiedName,
        address: sethi?.formattedAddress,
        businessStatus: sethi?.businessStatus,
        rating: sethi?.rating,
        userRatingCount: sethi?.userRatingCount,
        sourceNote: sethi?.sourceNote,
        isLive: sethi?.isLive
      }
    });
    console.log(`  -> Places API Result: ${sethi?.verifiedName} (Rating: ${sethi?.rating}, Reviews: ${sethi?.userRatingCount}, Live: ${isLive})\n`);
  } catch (err: any) {
    report.push({
      service: 'Google Places API (New)',
      target: 'places.googleapis.com/v1/places',
      configured: false,
      liveRequestResult: `Error: ${err?.message}`,
      status: 'FAILED',
      telemetry: null
    });
  }

  // 3. Google Places Photos API (New)
  console.log('Testing 3/6: Google Places Photos API (New)...');
  try {
    const sethi = await getExperiencePlaceMetadata('exp_sethi_house');
    let photoUri = sethi.photoUri;
    if (!photoUri && sethi.photoReference) {
      photoUri = await getPlacePhotoMediaUri(sethi.photoReference);
    }

    const hasLivePhoto = Boolean(photoUri && photoUri.startsWith('https://'));
    report.push({
      service: 'Google Places Photos API (New)',
      target: 'places.googleapis.com/v1/{photo.name}/media (skipHttpRedirect=true)',
      configured: Boolean(process.env.GOOGLE_PLACES_API_KEY || process.env.GOOGLE_MAPS_API_KEY),
      liveRequestResult: hasLivePhoto
        ? `HTTP 200 OK — Media URI: ${photoUri?.slice(0, 48)}..., Attribution: "${sethi.photoAttribution?.authorName || 'Verified'}"`
        : 'Failed to retrieve live photo media URI',
      status: hasLivePhoto ? 'VERIFIED' : 'FAILED',
      telemetry: {
        photoReference: sethi.photoReference,
        photoUri: photoUri?.slice(0, 100),
        authorName: sethi.photoAttribution?.authorName,
        authorUri: sethi.photoAttribution?.authorUri
      }
    });
    console.log(`  -> Places Photos API Result: Photo URI resolved: ${hasLivePhoto}, Author: ${sethi.photoAttribution?.authorName}\n`);
  } catch (err: any) {
    report.push({
      service: 'Google Places Photos API (New)',
      target: 'places.googleapis.com/v1/media',
      configured: false,
      liveRequestResult: `Error: ${err?.message}`,
      status: 'FAILED',
      telemetry: null
    });
  }

  // 4. Google Routes API (Directions V2 ComputeRoutes)
  console.log('Testing 4/6: Google Routes API (Directions V2 ComputeRoutes)...');
  try {
    // Peshawar Museum (Saddar) -> Sethi House (Old City)
    const route = await computeRoute(
      { lat: 34.0084, lng: 71.5582 },
      { lat: 34.0125, lng: 71.5786 },
      'DRIVE'
    );
    const isLiveRoute = route.source === 'google-routes-live';
    report.push({
      service: 'Google Routes API',
      target: 'routes.googleapis.com/directions/v2:computeRoutes (Saddar -> Old City)',
      configured: Boolean(process.env.GOOGLE_ROUTES_API_KEY || process.env.GOOGLE_MAPS_API_KEY),
      liveRequestResult: isLiveRoute
        ? `HTTP 200 OK — Distance: ${route.distanceMeters}m (${route.distanceKm} km), Duration: ${route.durationMinutes} min (${route.durationSeconds}s), Source: ${route.source}`
        : `Modeled fallback returned: ${route.source}`,
      status: isLiveRoute ? 'VERIFIED' : 'FAILED',
      telemetry: route
    });
    console.log(`  -> Routes API Result: ${route.distanceKm} km in ${route.durationMinutes} mins (Source: ${route.source})\n`);
  } catch (err: any) {
    report.push({
      service: 'Google Routes API',
      target: 'routes.googleapis.com/directions/v2:computeRoutes',
      configured: false,
      liveRequestResult: `Error: ${err?.message}`,
      status: 'FAILED',
      telemetry: null
    });
  }

  // 5. Google Cloud Vertex AI with ADC
  console.log('Testing 5/6: Google Cloud Vertex AI / Gemini Function Calling with ADC...');
  try {
    const vertexClient = new GoogleGenAI({
      vertexai: true,
      project: process.env.GOOGLE_CLOUD_PROJECT || 'gdp-event-reirus',
      location: process.env.GOOGLE_CLOUD_LOCATION || 'asia-south1'
    });

    const sampleProfile: GroupProfile = {
      adults: 2,
      children: 2,
      seniors: 1,
      mobilityConstraint: true,
      interests: ['heritage', 'food'],
      budgetLimitPKR: 8000,
      startTime: '10:00',
      endTime: '18:00',
      dayOfWeek: 'Saturday'
    };

    const geminiResult = await executeLiveGeminiFunctionCalling(
      vertexClient,
      process.env.GEMINI_MODEL_ID || 'gemini-3.5-flash-lite',
      sampleProfile
    );

    const isLiveAi = geminiResult.liveSuccess && Boolean(geminiResult.proposal);
    report.push({
      service: 'Google Cloud Vertex AI (ADC)',
      target: `projects/${process.env.GOOGLE_CLOUD_PROJECT || 'gdp-event-reirus'}/locations/${process.env.GOOGLE_CLOUD_LOCATION || 'asia-south1'}/models/gemini-3.5-flash-lite`,
      configured: true,
      liveRequestResult: isLiveAi
        ? `Vertex AI Function Calling Succeeded: ${geminiResult.toolSummaries.length} tools executed, Option A & B generated.`
        : 'Vertex AI did not return a valid proposal',
      status: isLiveAi ? 'VERIFIED' : 'FAILED',
      telemetry: {
        activeModel: geminiResult.activeModel,
        toolCallsCount: geminiResult.toolSummaries.length,
        optionATitle: geminiResult.proposal?.optionA?.title,
        optionBTitle: geminiResult.proposal?.optionB?.title,
        liveSuccess: geminiResult.liveSuccess
      }
    });
    console.log(`  -> Vertex AI Result: Model ${geminiResult.activeModel} executed ${geminiResult.toolSummaries.length} tools. Option A: "${geminiResult.proposal?.optionA?.title}"\n`);
  } catch (err: any) {
    report.push({
      service: 'Google Cloud Vertex AI (ADC)',
      target: 'asia-south1-aiplatform.googleapis.com',
      configured: true,
      liveRequestResult: `Error: ${err?.message}`,
      status: 'FAILED',
      telemetry: null
    });
  }

  // 6. TransPeshawar Zu BRT Official Route & Fare Model
  console.log('Testing 6/6: TransPeshawar Zu BRT Published Fare Rules (July 2025 Tariff)...');
  try {
    const transitSaddarToOldCity = calculateTransitOptions(
      { lat: 34.0084, lng: 71.5582, area: 'Saddar Cantonment', name: 'Saddar Station' },
      { lat: 34.0125, lng: 71.5786, area: 'Old City (Andar Shehr)', name: 'Malik Saad Station' },
      {
        adults: 2,
        children: 2,
        seniors: 1,
        mobilityConstraint: true,
        interests: [],
        budgetLimitPKR: 8000,
        startTime: '10:00',
        endTime: '18:00',
        dayOfWeek: 'Saturday'
      }
    );
    const brtOption = transitSaddarToOldCity.find((t) => t.mode === 'brt');
    // 2 adults @ PKR 40 (2 zones) + 2 children @ PKR 20 + 1 senior @ PKR 20 = PKR 140
    const fareCorrect = Boolean(brtOption && brtOption.estimatedCostPKR === 140);

    report.push({
      service: 'TransPeshawar Zu BRT Engine',
      target: 'Official KP Urban Mobility Authority Published Tariff (PKR 30 base + PKR 5/zone, max PKR 60)',
      configured: true,
      liveRequestResult: fareCorrect
        ? `Tariff Validated — 5 passengers across 2 zones: PKR ${brtOption?.estimatedCostPKR} (Adults: PKR 40, Concessions: PKR 20), Duration: ${brtOption?.durationMinutes}m`
        : `Unexpected fare calculation: ${brtOption?.estimatedCostPKR}`,
      status: fareCorrect ? 'VERIFIED' : 'FAILED',
      telemetry: brtOption
    });
    console.log(`  -> Zu BRT Tariff Result: Verified 5-passenger fare = PKR ${brtOption?.estimatedCostPKR} (Duration: ${brtOption?.durationMinutes} min)\n`);
  } catch (err: any) {
    report.push({
      service: 'TransPeshawar Zu BRT Engine',
      target: 'KP Urban Mobility Authority',
      configured: true,
      liveRequestResult: `Error: ${err?.message}`,
      status: 'FAILED',
      telemetry: null
    });
  }

  // Summary Table
  console.log('================================================================');
  console.log('                   LIVE ACCEPTANCE MATRIX                       ');
  console.log('================================================================');
  console.table(
    report.map((r) => ({
      Service: r.service,
      Status: r.status,
      Configured: r.configured ? 'YES' : 'NO',
      Result: r.liveRequestResult.slice(0, 75)
    }))
  );
  console.log('================================================================\n');

  const allVerified = report.every((r) => r.status === 'VERIFIED');
  if (allVerified) {
    console.log('ALL 6/6 MANDATORY SERVICES OPERATIONAL AND DEMONSTRATED LIVE.');
    process.exit(0);
  } else {
    console.error('VERIFICATION FAILED: One or more mandatory services failed live testing.');
    process.exit(1);
  }
}

runLiveAcceptance().catch((err) => {
  console.error('Acceptance run error:', err);
  process.exit(1);
});
