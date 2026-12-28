import { GoogleGenAI, Modality } from '@google/genai';
import * as fs from 'node:fs';
import * as path from 'node:path';

/**
 * Development Utility: Independent Image-Generation for Rawaan Visual Assets
 * Uses official Google GenAI SDK with Google Cloud Vertex AI (Gemini Flash Image).
 *
 * Model: gemini-3.1-flash-image (Nano Banana 2 - Active GA Multimodal Image Generation Model)
 * Endpoint: global (https://global-aiplatform.googleapis.com/)
 * Pricing: 1,120 tokens (~$0.067) per 1K resolution image output (strictly <= $0.10 ceiling)
 *
 * SAFETY CONTROLS:
 * 1. Live generation strictly requires an explicit asset key (no accidental batch).
 * 2. Non-zero exit code (1) is returned on any failure or missing image bytes.
 * 3. Validation of returned image MIME type and binary format signature (PNG/JPEG/WebP).
 * 4. Deep error diagnostics: captures full error cause, status, response, and stack.
 *
 * NOTE: This is strictly a development-time script and is never bundled
 * or executed in production.
 */

interface AssetConfig {
  filename: string;
  title: string;
  description: string;
  prompt: string;
  aspectRatio: '1:1' | '16:9' | '4:3' | '3:4' | '21:9';
}

export const ASSET_CATALOG: Record<string, AssetConfig> = {
  'namak-mandi': {
    filename: 'namak-mandi.png',
    title: 'Namak Mandi Culinary Heritage',
    description: 'Traditional Shinwari karahi and local Peshawar gastronomy',
    prompt:
      'Editorial cultural photograph of authentic Peshawar gastronomy: a sizzling Shinwari lamb karahi cooked with fresh tomatoes in a rustic seasoned black iron wok, garnished with whole green chilies and fine julienned ginger, accompanied by warm charred tandoori naan bread on craft paper and a traditional steaming brass cup of green cardamom kahwa tea, set on a dark textured walnut table, warm cinematic golden hour sidelight, editorial food magazine style, rich tactile textures, zero artificial plastic sheen.',
    aspectRatio: '16:9'
  },
  'sethi-house': {
    filename: 'sethi-house.png',
    title: 'Sethi House Regional Craftsmanship',
    description: "Peshawar's architectural heritage and intricate timber craftsmanship",
    prompt:
      'Architectural editorial composition of historic Sethi House in Mohallah Sethian, Peshawar: intricately hand-carved deodar cedar timber jharoka balcony with delicate geometric wooden latticework, sunlight streaming through colored stained-glass fanlights casting ruby and amber patterns across weathered terracotta brick walls and high decorative plasterwork, atmospheric dust motes, warm historical documentary aesthetic, tactile architectural textures.',
    aspectRatio: '16:9'
  },
  'bazaar-craft': {
    filename: 'bazaar-craft.png',
    title: 'Ancient Brass & Copper Artisanship',
    description: 'Traditional metalcraft and master artisans in the historic bazaar',
    prompt:
      'Close-up editorial documentary portrait of a master Pashtun coppersmith in the ancient Qissa Khwani metalcraft bazaar of Peshawar: weathered skilled hands carefully hand-hammering delicate floral relief patterns into an ornate brass tea samovar using traditional steel chisels, fine metallic copper dust illuminated by warm directional window light, background filled with hanging copper trays and hand-engraved brass vessels, deep terracotta and aged copper patina, soulful craftsmanship.',
    aspectRatio: '16:9'
  },
  'zu-transit': {
    filename: 'zu-transit.png',
    title: 'Contemporary Peshawar & Zu Transit',
    description: 'Modern urban mobility and contemporary Peshawar in motion',
    prompt:
      'Contemporary editorial urban photograph of Peshawar in motion: a sleek modern hybrid Zu Peshawar BRT transit bus gracefully moving along an elevated transit overpass during dusk, motion blur conveying progressive mobility, with the distant historic silhouette of Peshawar and dusk twilight sky in terracotta and deep indigo, warm street lamps beginning to glow below, clean balanced composition, celebrating contemporary urban Pakistan.',
    aspectRatio: '16:9'
  }
};

interface ImageValidationResult {
  valid: boolean;
  detectedFormat: 'png' | 'jpeg' | 'webp' | 'unknown';
  error?: string;
}

function validateImageFormat(buffer: Buffer, mimeType?: string): ImageValidationResult {
  if (!buffer || buffer.length === 0) {
    return { valid: false, detectedFormat: 'unknown', error: 'Buffer is empty (0 bytes)' };
  }

  // Validate declared MIME type if provided by API
  if (mimeType && !mimeType.startsWith('image/')) {
    return {
      valid: false,
      detectedFormat: 'unknown',
      error: `Invalid MIME type: "${mimeType}". Expected image/* (e.g. image/png, image/jpeg).`
    };
  }

  // Check PNG signature: \x89PNG\r\n\x1a\n (89 50 4E 47 0D 0A 1A 0A)
  if (
    buffer.length >= 8 &&
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return { valid: true, detectedFormat: 'png' };
  }

  // Check JPEG signature: FF D8 FF
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { valid: true, detectedFormat: 'jpeg' };
  }

  // Check WebP signature: RIFF....WEBP
  if (
    buffer.length >= 12 &&
    buffer.toString('ascii', 0, 4) === 'RIFF' &&
    buffer.toString('ascii', 8, 12) === 'WEBP'
  ) {
    return { valid: true, detectedFormat: 'webp' };
  }

  return {
    valid: false,
    detectedFormat: 'unknown',
    error: `Unrecognized image binary signature (first 8 bytes: ${buffer.subarray(0, Math.min(8, buffer.length)).toString('hex')})`
  };
}

function parsePngDimensions(buffer: Buffer): { width: number; height: number } | null {
  try {
    // Check PNG signature: \x89PNG\r\n\x1a\n
    if (buffer.length >= 24 && buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47) {
      const width = buffer.readUInt32BE(16);
      const height = buffer.readUInt32BE(20);
      return { width, height };
    }
  } catch {
    // ignore
  }
  return null;
}

async function main() {
  const args = process.argv.slice(2);
  const isDryRun = args.includes('--dry-run');
  const showHelp = args.includes('--help') || args.includes('-h');
  const assetArgIndex = args.indexOf('--asset');
  const assetKey = assetArgIndex !== -1 ? args[assetArgIndex + 1] : null;
  const modelArgIndex = args.indexOf('--model');
  const model = modelArgIndex !== -1 ? args[modelArgIndex + 1] : 'gemini-3.1-flash-image';

  if (showHelp) {
    console.log(`
Rawaan Visual Asset Generator (Vertex AI Gemini Flash Image)
Usage:
  npx tsx scripts/generate-artwork.ts [options]

Options:
  --dry-run          Preview catalog, prompts, target paths, model and cost without calling API
  --asset <name>     [REQUIRED for live generation] Specific asset: namak-mandi | sethi-house | bazaar-craft | zu-transit
  --model <id>       Model ID (default: gemini-3.1-flash-image)
  --help, -h         Show this help message
    `);
    return;
  }

  // Safety Requirement 1: Require explicit asset selection for live generation
  if (!isDryRun) {
    if (!assetKey || assetKey === 'all') {
      console.error('SAFETY BLOCKER: Live generation requires an explicit single asset key to prevent accidental batch generation.');
      console.error(`Please provide: --asset <name> where <name> is one of: ${Object.keys(ASSET_CATALOG).join(', ')}`);
      process.exit(1);
    }
  }

  const project = process.env.GOOGLE_CLOUD_PROJECT || 'gdp-event-reirus';
  const location = process.env.GOOGLE_CLOUD_LOCATION || 'global';

  console.log('====================================================');
  console.log('Rawaan — Independent Image Generation Utility');
  console.log(`Project:  ${project}`);
  console.log(`Location: ${location}`);
  console.log(`Model:    ${model} (Gemini Multimodal Image Generation)`);
  console.log(`Mode:     ${isDryRun ? 'DRY-RUN (No API Calls)' : 'LIVE GENERATION'}`);
  console.log('====================================================\n');

  const targets = isDryRun && (!assetKey || assetKey === 'all') ? Object.keys(ASSET_CATALOG) : [assetKey!];

  for (const key of targets) {
    const asset = ASSET_CATALOG[key];
    if (!asset) {
      console.error(`Unknown asset key: "${key}". Available keys: ${Object.keys(ASSET_CATALOG).join(', ')}`);
      process.exit(1);
    }

    const outputDir = path.resolve(process.cwd(), 'client', 'public', 'assets');
    const outputPath = path.join(outputDir, asset.filename);

    console.log(`[Asset] ${asset.title} (${key})`);
    console.log(`  Target File:  ${outputPath}`);
    console.log(`  Aspect Ratio: ${asset.aspectRatio}`);
    console.log(`  Est. Cost:    ~$0.067 (1,120 tokens for 1K resolution; <= $0.10 ceiling)`);
    console.log(`  Prompt:       "${asset.prompt.slice(0, 100)}..."\n`);

    if (isDryRun) {
      console.log('  [Dry-run active]: Skipping live Vertex AI call.\n');
      continue;
    }

    // Live Generation Execution using Gemini 3.1 Flash Image via generateContent
    const startTime = Date.now();
    try {
      console.log(`  Calling Vertex AI Gemini Image API (${model}) on endpoint [${location}]...`);
      const ai = new GoogleGenAI({
        vertexai: true,
        project,
        location
      });

      const response = await ai.models.generateContent({
        model,
        contents: asset.prompt,
        config: {
          responseModalities: [Modality.TEXT, Modality.IMAGE],
          imageConfig: {
            aspectRatio: asset.aspectRatio
          }
        }
      });

      const durationMs = Date.now() - startTime;
      console.log(`  API call finished in ${(durationMs / 1000).toFixed(2)}s`);

      let imageBuffer: Buffer | null = null;
      let returnedMimeType: string | undefined = undefined;
      let textNote: string = '';

      const candidates = response.candidates || [];
      for (const candidate of candidates) {
        const parts = candidate.content?.parts || [];
        for (const part of parts) {
          if (part.text) {
            textNote += part.text;
          }
          if (part.inlineData && part.inlineData.data) {
            imageBuffer = Buffer.from(part.inlineData.data, 'base64');
            returnedMimeType = part.inlineData.mimeType;
            break;
          }
        }
        if (imageBuffer) break;
      }

      // Safety Requirement 2: Return non-zero exit code if generation fails or no image is returned
      if (!imageBuffer) {
        console.error(`  [FAILED] No image bytes returned for ${key}.`);
        if (textNote) {
          console.error(`  Model text note: ${textNote}`);
        }
        console.error('  Raw response structure:', JSON.stringify({
          candidatesCount: candidates.length,
          promptFeedback: response.promptFeedback,
          usageMetadata: response.usageMetadata
        }, null, 2));
        process.exit(1);
      }

      // Safety Requirement 3: Validate MIME type and binary file format before saving
      console.log(`  MIME Type reported by API: ${returnedMimeType || 'unspecified'}`);
      const validation = validateImageFormat(imageBuffer, returnedMimeType);
      if (!validation.valid) {
        console.error(`  [VALIDATION FAILED] Returned payload is not a valid image: ${validation.error}`);
        process.exit(1);
      }
      console.log(`  [VALIDATION PASSED] Detected format: ${validation.detectedFormat.toUpperCase()} (${imageBuffer.length} bytes)`);

      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }

      fs.writeFileSync(outputPath, imageBuffer);
      console.log(`  [SUCCESS] Wrote ${imageBuffer.length} bytes to ${outputPath}`);
      console.log(`  Generation Duration: ${(durationMs / 1000).toFixed(2)}s`);

      if (validation.detectedFormat === 'png') {
        const dims = parsePngDimensions(imageBuffer);
        if (dims) {
          console.log(`  Output Dimensions: ${dims.width}x${dims.height} px`);
        }
      }

      if (response.usageMetadata) {
        console.log('  Usage Metadata:', JSON.stringify(response.usageMetadata, null, 2));
      }

      if (textNote) {
        console.log(`  Model note: ${textNote.trim()}`);
      }
      console.log('');
    } catch (err: any) {
      console.error(`  [ERROR] Failed to generate ${key}:`, err?.message || err);
      if (err?.status) console.error('  HTTP Status:', err.status);
      if (err?.statusCode) console.error('  HTTP StatusCode:', err.statusCode);
      if (err?.code) console.error('  Error Code:', err.code);
      if (err?.cause) {
        console.error('  Underlying Cause:');
        console.dir(err.cause, { depth: null });
      }
      if (err?.response) {
        console.error('  API Response:');
        console.dir(err.response, { depth: null });
      }
      if (err?.stack) {
        console.error('  Stack Trace:\n', err.stack);
      }
      try {
        console.error('  Full Serialized Error:\n', JSON.stringify(err, Object.getOwnPropertyNames(err), 2));
      } catch {
        // ignore
      }
      process.exit(1);
    }
  }
}

main().catch((err) => {
  console.error('Fatal execution error:', err);
  process.exit(1);
});
