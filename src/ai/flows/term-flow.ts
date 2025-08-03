
'use server';
/**
 * @fileOverview A flow for handling flashcard term data.
 * - getTermData - A function that handles translation and text-to-speech for the term.
 * - TermDataInput - The input type for the getTermData function.
 * - TermDataOutput - The return type for the getTermData function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import wav from 'wav';

// Simple in-memory cache
const termCache = new Map<string, TermDataOutput>();

// Zod schemas for input and output validation
const TermDataInputSchema = z.object({
  englishTerm: z.string().describe('The English term to process.'),
});
export type TermDataInput = z.infer<typeof TermDataInputSchema>;

const TermDataOutputSchema = z.object({
  termTranslation: z.string().describe('The translated Arabic term.'),
  termAudioUri: z.string().describe('The generated audio for the English term as a data URI.'),
});
export type TermDataOutput = z.infer<typeof TermDataOutputSchema>;

// Exported wrapper function to be called from the client
export async function getTermData(input: TermDataInput): Promise<TermDataOutput> {
  const cacheKey = `term-${input.englishTerm}`;
  if (termCache.has(cacheKey)) {
    return termCache.get(cacheKey)!;
  }
  const result = await termDataFlow(input);
  termCache.set(cacheKey, result);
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
const termDataFlow = ai.defineFlow(
  {
    name: 'termDataFlow',
    inputSchema: TermDataInputSchema,
    outputSchema: TermDataOutputSchema,
  },
  async (input) => {
    // 1. Get translation
    const translationResult = await ai.generate({
        prompt: `
            You are an expert English to Arabic translator. Provide the Arabic translation for the given English term.
            English Term: ${input.englishTerm}
        `,
        output: {
            schema: z.object({
                termTranslation: z.string().describe("The Arabic translation of the term."),
            }),
        }
    });

    const termTranslation = translationResult.output?.termTranslation;
    if (!termTranslation) {
        throw new Error("Translation failed to return an output.");
    }
    
    // 2. Generate audio for the English term
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
            voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'zephyr' } // English voice
            },
        },
      },
      prompt: input.englishTerm,
    });
    
    if (!media) {
        throw new Error('Audio generation for term failed.');
    }

    const termAudioBuffer = Buffer.from(
        media.url.substring(media.url.indexOf(',') + 1),
        'base64'
    );

    const termAudioUri = await toWav(termAudioBuffer);

    // 3. Return all data
    return {
        termTranslation,
        termAudioUri
    };
  }
);
