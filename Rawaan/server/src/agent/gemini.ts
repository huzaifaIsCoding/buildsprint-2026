import { GoogleGenAI, createPartFromFunctionResponse } from '@google/genai';
import { ALL_TOOL_DECLARATIONS, executeToolCall } from './tools';
import { PESHAWAR_EXPERIENCES } from '../data/experiences';
import { DisruptionEvent, GroupProfile, Itinerary, ItineraryStop } from '../types';
import { PeshawarWeather } from '../services/weather';

export interface AgentAuthStatus {
  engine: 'gemini-vertex' | 'deterministic-fallback';
  model: string;
  liveIntegration: boolean;
  credentialsDetected: boolean;
  statusMessage: string;
}

/**
 * Inspects environment for Google Cloud Vertex AI / Agent Platform configuration.
 * Note: Never claims live AI integration solely because environment variables are present.
 * liveIntegration is only true after a live request actually succeeds.
 */
export function detectAuthStatus(): AgentAuthStatus {
  const apiKey = process.env.GEMINI_API_KEY;
  const project = process.env.GOOGLE_CLOUD_PROJECT || (process.env.GOOGLE_GENAI_USE_VERTEXAI === 'true' ? 'gdp-event-reirus' : undefined);
  const location = process.env.GOOGLE_CLOUD_LOCATION || 'asia-south1';
  const modelId = process.env.GEMINI_MODEL_ID || 'gemini-3.5-flash-lite';

  const hasAdc =
    Boolean(process.env.GOOGLE_APPLICATION_CREDENTIALS) ||
    Boolean(process.env.CLOUDSDK_AUTH_ACCESS_TOKEN) ||
    Boolean(process.env.CLOUDSDK_AUTH_ACCESS_TOKEN_FILE) ||
    process.env.GOOGLE_GENAI_USE_VERTEXAI === 'true';

  if (apiKey && apiKey.trim().length > 0 && process.env.GOOGLE_GENAI_USE_VERTEXAI !== 'true') {
    return {
      engine: 'deterministic-fallback',
      model: modelId,
      liveIntegration: false,
      credentialsDetected: true,
      statusMessage: `Gemini Developer API key configured (Model: ${modelId}). Ready for live GenAI requests.`
    };
  }

  if (project && project.trim().length > 0 && hasAdc) {
    return {
      engine: 'deterministic-fallback', // Defaults to deterministic until live request confirms connectivity
      model: modelId,
      liveIntegration: false,
      credentialsDetected: true,
      statusMessage: `Google Cloud ADC & Project configured (Project: ${project}, Location: ${location}, Model: ${modelId}). Ready for live Agent Platform requests.`
    };
  }

  return {
    engine: 'deterministic-fallback',
    model: modelId,
    liveIntegration: false,
    credentialsDetected: false,
    statusMessage:
      'Google Cloud Application Default Credentials (ADC) or GEMINI_API_KEY not detected in environment. Running deterministic validation and curation engine.'
  };
}

export function initializeGenAIClient(): { client: GoogleGenAI | null; status: AgentAuthStatus } {
  const status = detectAuthStatus();

  if (!status.credentialsDetected) {
    return { client: null, status };
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    const project = process.env.GOOGLE_CLOUD_PROJECT || (process.env.GOOGLE_GENAI_USE_VERTEXAI === 'true' ? 'gdp-event-reirus' : undefined);
    const location = process.env.GOOGLE_CLOUD_LOCATION || 'asia-south1';

    let client: GoogleGenAI;
    if (apiKey && apiKey.trim().length > 0 && process.env.GOOGLE_GENAI_USE_VERTEXAI !== 'true') {
      client = new GoogleGenAI({ apiKey });
    } else {
      client = new GoogleGenAI({
        vertexai: true,
        project: project || 'gdp-event-reirus',
        location: location
      });
    }
    return { client, status };
  } catch (err: any) {
    console.warn('[Gemini Client Init Warning]:', err?.message || err);
    return {
      client: null,
      status: {
        engine: 'deterministic-fallback',
        model: status.model,
        liveIntegration: false,
        credentialsDetected: false,
        statusMessage: `Authentication initialization error: ${err?.message || 'Failed to initialize GoogleGenAI Vertex AI client'}. Using deterministic fallback.`
      }
    };
  }
}

export interface GeminiPlanProposal {
  optionA: {
    title: string;
    theme: 'cultural_heritage' | 'culinary_and_social' | 'family_comfort' | 'compact_explorer';
    summary: string;
    pacingNote: string;
    curatorNote: string;
    experienceIds: string[];
    pros: string[];
    cons: string[];
    bestFor: string;
  };
  optionB: {
    title: string;
    theme: 'cultural_heritage' | 'culinary_and_social' | 'family_comfort' | 'compact_explorer';
    summary: string;
    pacingNote: string;
    curatorNote: string;
    experienceIds: string[];
    pros: string[];
    cons: string[];
    bestFor: string;
  };
}

/**
 * Executes a generateContent call with automatic fallback across active Gemini models
 * if a model experiences high-demand 503 or 429 quota spikes.
 * Preserves thoughtSignature on Gemini 3+ models for seamless multi-turn tool execution.
 */
async function generateContentWithFallback(
  client: GoogleGenAI,
  preferredModel: string,
  params: {
    contents: any[];
    systemInstruction?: string;
    tools: any[];
    temperature?: number;
  }
): Promise<{ candidateContent: any; text: string; activeModel: string }> {
  const candidateModels = [
    preferredModel,
    'gemini-3.5-flash-lite',
    'gemini-3.5-flash'
  ].filter((v, i, a) => Boolean(v) && a.indexOf(v) === i);

  const apiKey = process.env.GEMINI_API_KEY;
  let lastError: any = null;

  for (const model of candidateModels) {
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        if (apiKey && apiKey.trim().length > 0 && process.env.GOOGLE_GENAI_USE_VERTEXAI !== 'true') {
          const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
          const body: any = {
            contents: params.contents,
            tools: params.tools,
            generationConfig: { temperature: params.temperature ?? 0.2 }
          };
          if (params.systemInstruction) {
            body.systemInstruction = { parts: [{ text: params.systemInstruction }] };
          }
          const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
          });
          const data = await res.json();
          if (!res.ok) {
            throw new Error(data.error?.message || `HTTP ${res.status}`);
          }
          const candidate = data.candidates?.[0];
          const text = candidate?.content?.parts?.filter((p: any) => p.text).map((p: any) => p.text).join('') || '';
          return {
            candidateContent: candidate?.content,
            text,
            activeModel: model
          };
        } else {
          // Vertex AI path via @google/genai SDK
          const response = await client.models.generateContent({
            model,
            contents: params.contents,
            config: {
              systemInstruction: params.systemInstruction ? { parts: [{ text: params.systemInstruction }] } : undefined,
              temperature: params.temperature ?? 0.2,
              tools: params.tools
            }
          });
          return {
            candidateContent: response.candidates?.[0]?.content,
            text: response.text || '',
            activeModel: model
          };
        }
      } catch (err: any) {
        lastError = err;
        const isNetworkDrop = err?.message?.includes('fetch failed') || err?.message?.includes('ECONNRESET');
        if (isNetworkDrop && attempt < 3) {
          console.warn(`[Gemini Connection Notice]: Network reset on attempt ${attempt}. Retrying in 1s...`);
          await new Promise((r) => setTimeout(r, 1000));
          continue;
        }
        console.warn(`[Gemini Model ${model} Warning]: ${err?.message || err}.`);
        break;
      }
    }
  }
  throw lastError || new Error('All candidate Gemini models failed.');
}

/**
 * Runs genuine function calling loop with Google GenAI SDK for planning
 */
export async function executeLiveGeminiFunctionCalling(
  client: GoogleGenAI,
  modelName: string,
  groupProfile: GroupProfile,
  mustIncludeExperienceId?: string,
  weather?: PeshawarWeather,
  selectedExperienceIds?: string[]
): Promise<{
  text: string;
  toolSummaries: string[];
  proposal?: GeminiPlanProposal;
  liveSuccess: boolean;
  activeModel?: string;
}> {
  const toolSummaries: string[] = [];
  let successfulModel = modelName;

  const interestsList = groupProfile.interests || (groupProfile as any).preferredCategories || [];

  const systemInstruction = `You are Rawaan's Lead Experience Curator for Peshawar, Pakistan (Google Cloud Agent Platform).
Your role is to design two distinct, feasible, culturally rich itineraries for Peshawar travelers based on their specific group profile, interests, and real-time weather.

CRITICAL RULES:
1. Always use your available tools:
   - discoverExperiences: to find spots matching the user's explicit interests (${interestsList.join(', ')}), mobility constraints, and budget.
   - checkVenueAvailability: to verify that candidate spots are open on ${groupProfile.dayOfWeek} at the intended arrival time.
   - validateOfferSavings: to check promotional discounts.
   - calculateTransitRoute: to verify transit duration and cost between consecutive stops.
2. Never hallucinate venue operating hours, pricing, or transit costs.
3. Personalization: If interests include food or social, emphasize Peshawar culinary landmarks (e.g. Qissa Khwani, Namak Mandi, Jan's Deli, Hayatabad Food Street) and use culinary keywords in titles. If interests emphasize heritage or crafts, emphasize Peshawar Museum, Gor Khatri, Sethi House, Deans Trade Center, Dabgari Pottery. If interests emphasize nature or recreation, emphasize green promenades, parks, and tree-lined heritage grounds (e.g. Shahi Bagh, Garrison Park, Bagh-e-Naran, Tatara Park, Islamia College lawns) and use words like 'Green', 'Garden', 'Oasis', 'Park', 'Promenade', or 'Outdoor' in the itinerary title.
4. If mobilityConstraint is true, strictly pick venues with step-free access and low exertion (reject Sethi House).
5. Weather-awareness: If rain is reported, prioritize indoor havelis, museums, and covered bazaars over open parks.
6. Ensure candidate sequences have at least 4-5 timed stops within the window ${groupProfile.startTime} to ${groupProfile.endTime}.

At the conclusion of your tool reasoning, output your recommended proposal as a valid JSON block enclosed in \`\`\`json ... \`\`\` matching this schema:
{
  "optionA": {
    "title": "...",
    "theme": "cultural_heritage" | "culinary_and_social" | "family_comfort" | "compact_explorer",
    "summary": "...",
    "pacingNote": "...",
    "curatorNote": "...",
    "experienceIds": ["exp_...", "exp_...", "exp_...", "exp_..."],
    "pros": ["..."],
    "cons": ["..."],
    "bestFor": "..."
  },
  "optionB": {
    "title": "...",
    "theme": "cultural_heritage" | "culinary_and_social" | "family_comfort" | "compact_explorer",
    "summary": "...",
    "pacingNote": "...",
    "curatorNote": "...",
    "experienceIds": ["exp_...", "exp_...", "exp_...", "exp_..."],
    "pros": ["..."],
    "cons": ["..."],
    "bestFor": "..."
  }
}`;

  const userPrompt = `Please design two personalized itineraries for:
- Group: ${groupProfile.adults} Adults, ${groupProfile.children} Children, ${groupProfile.seniors} Seniors
- Mobility constraints: ${groupProfile.mobilityConstraint ? 'YES (grandparent with limited mobility / needs step-free access & low exertion)' : 'NO'}
- Interests: ${interestsList.length > 0 ? interestsList.join(', ') : 'General cultural exploration'}
- Budget limit: PKR ${groupProfile.budgetLimitPKR}
- Planned window: ${groupProfile.startTime} to ${groupProfile.endTime} on ${groupProfile.dayOfWeek}
${groupProfile.plannedVisitDate ? `- Planned visit date: ${groupProfile.plannedVisitDate}` : ''}
${mustIncludeExperienceId ? `- MANDATORY ANCHOR VENUE: The traveler has pinned experience ID "${mustIncludeExperienceId}". You MUST include this venue in your generated candidate itinerary.` : ''}
${selectedExperienceIds && selectedExperienceIds.length > 0 ? `- MANDATORY SELECTED DESTINATIONS: The traveler has specifically selected destination IDs: ${selectedExperienceIds.join(', ')}. You MUST include these venues in candidate itineraries.` : ''}
${weather ? `- Live Peshawar Weather: ${weather.temperatureC}°C, ${weather.condition}. ${weather.advisory}` : ''}
${weather?.isRaining ? '- WEATHER ALERT: Rain is currently active in Peshawar. Please prioritize indoor/sheltered locations.' : ''}

Use your tools to discover options, check operating hours, check transit feasibility, and return Option A and Option B.`;

  const contents: any[] = [
    {
      role: 'user',
      parts: [{ text: userPrompt }]
    }
  ];

  let turns = 0;
  const maxTurns = 5;

  while (turns < maxTurns) {
    turns++;
    const { candidateContent, text, activeModel } = await generateContentWithFallback(client, successfulModel, {
      contents,
      systemInstruction,
      tools: [{ functionDeclarations: ALL_TOOL_DECLARATIONS }],
      temperature: 0.2
    });
    successfulModel = activeModel;

    if (!candidateContent) {
      break;
    }

    const functionCalls = candidateContent.parts?.filter((p: any) => p.functionCall);

    if (functionCalls && functionCalls.length > 0) {
      contents.push(candidateContent);
      const toolResponseParts: any[] = [];

      for (const part of functionCalls) {
        const fc = part.functionCall;
        if (!fc || !fc.name) continue;
        const toolName: string = fc.name;
        const toolArgs = fc.args || {};

        const execution = executeToolCall(toolName, toolArgs, groupProfile);
        toolSummaries.push(`[Gemini Tool Call] ${execution.summary}`);

        toolResponseParts.push({
          functionResponse: {
            name: toolName,
            id: fc.id,
            response: { result: execution.result }
          }
        });
      }

      contents.push({
        role: 'user',
        parts: toolResponseParts
      });
    } else {
      const proposal = parsePlanProposalJson(text);
      return { text, toolSummaries, proposal, liveSuccess: true, activeModel: successfulModel };
    }
  }

  // If max turns reached through continuous tool execution, request immediate final synthesis
  try {
    contents.push({
      role: 'user',
      parts: [
        {
          text: 'Based on all verified tool results above, output your final Option A and Option B proposal now as a strict JSON block matching the required schema.'
        }
      ]
    });
    const finalRes = await generateContentWithFallback(client, successfulModel, {
      contents,
      systemInstruction,
      tools: [],
      temperature: 0.1
    });
    const proposal = parsePlanProposalJson(finalRes.text);
    return {
      text: finalRes.text,
      toolSummaries,
      proposal,
      liveSuccess: true,
      activeModel: successfulModel
    };
  } catch {
    return {
      text: 'Completed function calling loop',
      toolSummaries,
      liveSuccess: true,
      activeModel: successfulModel
    };
  }
}

/**
 * Runs genuine function calling loop with Google GenAI SDK for adaptive replanning
 */
export async function executeLiveGeminiReplanning(
  client: GoogleGenAI,
  modelName: string,
  originalItinerary: Itinerary,
  groupProfile: GroupProfile,
  disruption: DisruptionEvent,
  completedStops: ItineraryStop[],
  remainingBudgetPKR: number,
  weather?: PeshawarWeather
): Promise<{
  text: string;
  toolSummaries: string[];
  suggestedReplacementIds?: string[];
  liveSuccess: boolean;
  activeModel?: string;
}> {
  const toolSummaries: string[] = [];
  let successfulModel = modelName;

  // Identify affected stops and experiences
  const affectedStopNums = new Set<number>();
  if (disruption.affectedStopNumber) affectedStopNums.add(disruption.affectedStopNumber);
  if (disruption.affectedStopNumbers) disruption.affectedStopNumbers.forEach((n) => affectedStopNums.add(n));

  const affectedExpIds = new Set<string>();
  if (disruption.affectedExperienceId) affectedExpIds.add(disruption.affectedExperienceId);
  if (disruption.affectedExperienceIds) disruption.affectedExperienceIds.forEach((id) => affectedExpIds.add(id));

  const affectedStops = originalItinerary.stops.filter(
    (s) => affectedStopNums.has(s.stopNumber) || affectedExpIds.has(s.experienceId)
  );

  const completedExpIds = new Set(completedStops.map((s) => s.experienceId));
  const unaffectedUpcomingStops = originalItinerary.stops.filter(
    (s) => !completedExpIds.has(s.experienceId) && !affectedStopNums.has(s.stopNumber) && !affectedExpIds.has(s.experienceId)
  );

  const excludeIds = Array.from(new Set([...completedStops.map((s) => s.experienceId), ...unaffectedUpcomingStops.map((s) => s.experienceId), ...Array.from(affectedExpIds)]));

  const systemInstruction = `You are Rawaan's Real-Time Disruption Recovery Agent for Peshawar, Pakistan.
An active journey has encountered a real-world disruption. Your mission is to recommend authentic, verified replacement stops from Peshawar's experiences catalog while strictly honoring travel constraints:
1. Always call discoverExperiences to search candidates, and checkVenueAvailability for validation.
2. Rain condition: Select ONLY indoor destinations.
3. Venue closure: Exclude the closed venue and recommend open, accessible alternatives.
4. Mobility constraints: If active, select elderly/child-friendly venues with low physical exertion.
5. Operating schedule: Venues must be open on ${groupProfile.dayOfWeek} and within remaining budget PKR ${remainingBudgetPKR}.
6. Return valid JSON containing the recommended experience IDs from Peshawar's registry (e.g. exp_deans_craft_hub, exp_dabgari_pottery, exp_jans_deli).`;

  const prompt = `Disruption Situation: ${disruption.type.toUpperCase()}
Details: ${disruption.description}
Current Time: ${disruption.currentTime}
Day of Week: ${groupProfile.dayOfWeek}
Group Profile: ${groupProfile.adults} adults${groupProfile.children ? `, ${groupProfile.children} children` : ''}${groupProfile.seniors ? `, ${groupProfile.seniors} seniors` : ''} (Mobility constraint: ${groupProfile.mobilityConstraint ? 'YES - Low exertion required' : 'None'})
Interests: ${groupProfile.interests.join(', ')}
${weather ? `Current Peshawar Weather: ${weather.temperatureC}°C, ${weather.condition} (Raining: ${weather.isRaining})` : ''}

Affected Destination(s): ${affectedStops.length > 0 ? affectedStops.map((s) => `Stop #${s.stopNumber} ${s.experienceName} (${s.experienceId})`).join(', ') : 'Current destination / route'}
Completed Destinations (Do not replace): ${completedStops.map((s) => `${s.experienceName} (Spent PKR ${s.netCostPKR})`).join(' -> ') || 'None yet'}
Actual Spent So Far: PKR ${disruption.actualSpentSoFarPKR}
Remaining Budget Limit: PKR ${remainingBudgetPKR}
Unaffected Planned Stops: ${unaffectedUpcomingStops.map((s) => `${s.experienceName} (${s.indoorOutdoor})`).join(', ') || 'None'}

Please use your tools to discover and validate suitable replacement destination(s) for the affected stops.
Do not recommend these already included or affected IDs: ${excludeIds.join(', ')}.

Respond with valid JSON:
{
  "suggestedReplacementIds": ["exp_..."],
  "reasoning": "..."
}`;

  const contents: any[] = [{ role: 'user', parts: [{ text: prompt }] }];
  let turns = 0;

  while (turns < 4) {
    turns++;
    const { candidateContent, text, activeModel } = await generateContentWithFallback(client, successfulModel, {
      contents,
      systemInstruction,
      tools: [{ functionDeclarations: ALL_TOOL_DECLARATIONS }],
      temperature: 0.2
    });
    successfulModel = activeModel;

    if (!candidateContent) break;

    const functionCalls = candidateContent.parts?.filter((p: any) => p.functionCall);
    if (functionCalls && functionCalls.length > 0) {
      contents.push(candidateContent);
      const toolResponseParts: any[] = [];

      for (const part of functionCalls) {
        const fc = part.functionCall;
        if (!fc || !fc.name) continue;
        const execution = executeToolCall(fc.name, fc.args || {}, groupProfile);
        toolSummaries.push(`[Gemini Replanning Tool] ${execution.summary}`);
        toolResponseParts.push({
          functionResponse: {
            name: fc.name,
            id: fc.id,
            response: { result: execution.result }
          }
        });
      }

      contents.push({ role: 'user', parts: toolResponseParts });
    } else {
      let suggestedReplacementIds: string[] | undefined;
      try {
        const match = text.match(/```json\s*([\s\S]*?)\s*```/) || text.match(/\{[\s\S]*\}/);
        if (match) {
          const parsed = JSON.parse(match[1] || match[0]);
          if (Array.isArray(parsed.suggestedReplacementIds)) {
            suggestedReplacementIds = parsed.suggestedReplacementIds;
          }
        }
      } catch {
        // ignore JSON parse error
      }

      if (!suggestedReplacementIds || suggestedReplacementIds.length === 0) {
        const idMatches = text.match(/exp_[a-z0-9_]+/gi);
        if (idMatches && idMatches.length > 0) {
          suggestedReplacementIds = Array.from(new Set(idMatches.map((id) => id.toLowerCase())));
        }
      }

      // If Gemini named landmarks in text rather than raw IDs, resolve by experience name
      if (!suggestedReplacementIds || suggestedReplacementIds.length === 0) {
        const lowerText = text.toLowerCase();
        const matchedByName: string[] = [];
        for (const exp of PESHAWAR_EXPERIENCES) {
          if (lowerText.includes(exp.name.toLowerCase()) && !excludeIds.includes(exp.id)) {
            matchedByName.push(exp.id);
          }
        }
        if (matchedByName.length > 0) {
          suggestedReplacementIds = matchedByName;
        }
      }

      return { text, toolSummaries, suggestedReplacementIds, liveSuccess: true, activeModel: successfulModel };
    }
  }

  return { text: 'Completed replanning loop', toolSummaries, liveSuccess: true, activeModel: successfulModel };
}

function parsePlanProposalJson(text: string): GeminiPlanProposal | undefined {
  try {
    const jsonMatch = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/) || text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return undefined;
    const jsonStr = (jsonMatch[1] || jsonMatch[0]).trim();
    const raw = JSON.parse(jsonStr);
    if (raw && (raw.optionA || raw.OptionA) && (raw.optionB || raw.OptionB)) {
      return {
        optionA: raw.optionA || raw.OptionA,
        optionB: raw.optionB || raw.OptionB
      } as GeminiPlanProposal;
    }
  } catch {
    // Ignore JSON parsing failure
  }
  return undefined;
}
