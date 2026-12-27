import { GoogleGenAI, createPartFromFunctionResponse } from '@google/genai';
import { ALL_TOOL_DECLARATIONS, executeToolCall } from './tools';
import { GroupProfile, Itinerary, PlanResponse, ReplanResponse } from '../types';

export interface AgentAuthStatus {
  engine: 'gemini-vertex' | 'gemini-developer-api' | 'deterministic-fallback';
  model: string;
  liveIntegration: boolean;
  credentialsDetected: boolean;
  statusMessage: string;
}

export function detectAuthStatus(): AgentAuthStatus {
  const isVertex =
    process.env.GOOGLE_GENAI_USE_VERTEXAI === 'true' ||
    Boolean(process.env.GOOGLE_CLOUD_PROJECT && !process.env.GEMINI_API_KEY);
  const modelId = process.env.GEMINI_MODEL_ID || 'gemini-2.5-flash';

  const hasAdc =
    Boolean(process.env.GOOGLE_APPLICATION_CREDENTIALS) ||
    Boolean(process.env.CLOUDSDK_AUTH_ACCESS_TOKEN) ||
    Boolean(process.env.CLOUDSDK_AUTH_ACCESS_TOKEN_FILE);

  const project = process.env.GOOGLE_CLOUD_PROJECT;
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;

  if (isVertex && project && (hasAdc || process.env.GOOGLE_GENAI_USE_VERTEXAI === 'true')) {
    return {
      engine: 'gemini-vertex',
      model: modelId,
      liveIntegration: true,
      credentialsDetected: true,
      statusMessage: `Authenticated via Google Cloud Vertex AI / Agent Platform (Project: ${project}, Model: ${modelId})`
    };
  }

  if (apiKey && apiKey.trim().length > 0) {
    return {
      engine: 'gemini-developer-api',
      model: modelId,
      liveIntegration: true,
      credentialsDetected: true,
      statusMessage: `Authenticated via Gemini Developer API key (Model: ${modelId})`
    };
  }

  return {
    engine: 'deterministic-fallback',
    model: modelId,
    liveIntegration: false,
    credentialsDetected: false,
    statusMessage:
      'No Google Cloud Application Default Credentials (ADC) or GEMINI_API_KEY detected in environment. Running deterministic validation and function calling engine.'
  };
}

export function initializeGenAIClient(): { client: GoogleGenAI | null; status: AgentAuthStatus } {
  const status = detectAuthStatus();

  if (!status.credentialsDetected) {
    return { client: null, status };
  }

  try {
    if (status.engine === 'gemini-vertex') {
      const client = new GoogleGenAI({
        vertexai: true,
        project: process.env.GOOGLE_CLOUD_PROJECT,
        location: process.env.GOOGLE_CLOUD_LOCATION || 'us-central1'
      });
      return { client, status };
    }

    if (status.engine === 'gemini-developer-api') {
      const client = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY
      });
      return { client, status };
    }
  } catch (err: any) {
    console.warn('[Gemini Client Init Warning]:', err?.message || err);
    return {
      client: null,
      status: {
        engine: 'deterministic-fallback',
        model: status.model,
        liveIntegration: false,
        credentialsDetected: false,
        statusMessage: `Authentication initialization error: ${err?.message || 'Failed to initialize GoogleGenAI'}. Using deterministic fallback.`
      }
    };
  }

  return { client: null, status };
}

/**
 * Runs genuine function calling loop with Google GenAI SDK
 */
export async function executeLiveGeminiFunctionCalling(
  client: GoogleGenAI,
  modelName: string,
  userPrompt: string,
  groupProfile: GroupProfile
): Promise<{ text: string; toolSummaries: string[]; rawOutput?: any }> {
  const toolSummaries: string[] = [];

  const systemInstruction = `You are Rawaan's AI Experience Curator for Peshawar, Pakistan.
Your goal is to design realistic, culturally authentic itineraries.
Always use your tools (discoverExperiences, checkVenueAvailability, validateOfferSavings, calculateTransitRoute) to verify operational reality before recommending stops.
Strict rules:
1. Never hallucinate venue hours, ticket prices, or transit costs. Rely solely on tool outputs.
2. Ensure every stop is open on the requested day and time.
3. If mobility constraint is true, strictly pick elderly/wheelchair friendly venues.
4. Keep budget under the specified PKR ceiling.
Return your curated plan as structured JSON with stops, trade-offs, and narrative explanation.`;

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
    const response = await client.models.generateContent({
      model: modelName,
      contents,
      config: {
        systemInstruction: { parts: [{ text: systemInstruction }] },
        temperature: 0.2,
        tools: [{ functionDeclarations: ALL_TOOL_DECLARATIONS }]
      }
    });

    const candidate = response.candidates?.[0];
    if (!candidate) {
      break;
    }

    const functionCalls = candidate.content?.parts?.filter((p: any) => p.functionCall);

    if (functionCalls && functionCalls.length > 0) {
      // Append model's turn
      contents.push(candidate.content);

      const toolResponseParts: any[] = [];

      for (const part of functionCalls) {
        const fc = part.functionCall;
        if (!fc || !fc.name) continue;
        const toolName: string = fc.name;
        const toolArgs = fc.args || {};

        const execution = executeToolCall(toolName, toolArgs, groupProfile);
        toolSummaries.push(`[Gemini Tool Call] ${execution.summary}`);

        toolResponseParts.push(
          createPartFromFunctionResponse(fc.id || 'call_id', toolName, execution.result)
        );
      }

      contents.push({
        role: 'tool',
        parts: toolResponseParts
      });
    } else {
      // Final response text
      const text = response.text || '';
      return { text, toolSummaries };
    }
  }

  return { text: 'Function calling loop completed maximum iterations', toolSummaries };
}
