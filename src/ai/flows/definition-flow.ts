
'use server';
/**
 * @fileOverview A flow for handling flashcard definition data.
 * - getDefinitionData - A function that handles translation and text-to-speech for the definition.
 * - DefinitionDataInput - The input type for the getDefinitionData function.
 * - DefinitionDataOutput - The return type for the getDefinitionData function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import wav from 'wav';

// Simple in-memory cache
const definitionCache = new Map<string, DefinitionDataOutput>();


// Zod schemas for input and output validation
const DefinitionDataInputSchema = z.object({
  englishDefinition: z.string().describe('The English definition to process.'),
});
export type DefinitionDataInput = z.infer<typeof DefinitionDataInputSchema>;

const DefinitionDataOutputSchema = z.object({
  definitionTranslation: z.string().describe('The translated Arabic definition.'),
  definitionAudioUri: z.string().describe('The generated audio for the Arabic definition as a data URI.'),
});
export type DefinitionDataOutput = z.infer<typeof DefinitionDataOutputSchema>;

// Exported wrapper function to be called from the client
export async function getDefinitionData(input: DefinitionDataInput): Promise<DefinitionDataOutput> {
  const cacheKey = `definition-${input.englishDefinition}`;
  if (definitionCache.has(cacheKey)) {
    return definitionCache.get(cacheKey)!;
  }
  const result = await definitionDataFlow(input);
  definitionCache.set(cacheKey, result);
  return result;
}

// Helper function to convert PCM buffer to WAV data URI
async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    const bufs: any[] = [];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(`data:audio/wav;base64,${Buffer.concat(bufs).toString('base64')}`);
    });

    writer.write(pcmData);
    writer.end();
  });
}

// Define the Genkit Flow
const definitionDataFlow = ai.defineFlow(
  {
    name: 'definitionDataFlow',
    inputSchema: DefinitionDataInputSchema,
    outputSchema: DefinitionDataOutputSchema,
  },
  async (input) => {
    // 1. Get translation
    const translationResult = await ai.generate({
        model: 'googleai/gemini-1.5-flash-latest',
        prompt: `
            You are an expert English to Arabic translator. Provide the Arabic translation for the given English definition.
            English Definition: ${input.englishDefinition}
        `,
        output: {
            schema: z.object({
                definitionTranslation: z.string().describe("The Arabic translation of the definition."),
            }),
        }
    });

    const definitionTranslation = translationResult.output?.definitionTranslation;
    if (!definitionTranslation) {
        throw new Error("Translation failed to return an output.");
    }
    
    // 2. Generate audio for the Arabic definition
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
            voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'autonoe' } // Arabic voice
            },
        },
      },
      prompt: definitionTranslation,
    });
    
    if (!media) {
        throw new Error('Audio generation for definition failed.');
    }

    const definitionAudioBuffer = Buffer.from(
        media.url.substring(media.url.indexOf(',') + 1),
        'base64'
    );

    const definitionAudioUri = await toWav(definitionAudioBuffer);

    // 3. Return all data
    return {
        definitionTranslation,
        definitionAudioUri,
    };
  }
);
