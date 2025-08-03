
'use server';
/**
 * @fileOverview A flow for generating audio for a single English word.
 * - getWordAudio - A function that returns a data URI for a word's pronunciation.
 * - WordAudioInput - The input type.
 * - WordAudioOutput - The return type.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import wav from 'wav';

// Simple in-memory cache
const audioCache = new Map<string, string>();

// Zod schemas for input and output validation
const WordAudioInputSchema = z.object({
  word: z.string().describe('The English word to pronounce.'),
});
export type WordAudioInput = z.infer<typeof WordAudioInputSchema>;

const WordAudioOutputSchema = z.object({
  audioUri: z.string().describe('The generated audio for the English word as a data URI.'),
});
export type WordAudioOutput = z.infer<typeof WordAudioOutputSchema>;

// Exported wrapper function to be called from the client
export async function getWordAudio(input: WordAudioInput): Promise<WordAudioOutput> {
  const cacheKey = `word-${input.word}`;
  if (audioCache.has(cacheKey)) {
    return { audioUri: audioCache.get(cacheKey)! };
  }
  const result = await wordAudioFlow(input);
  audioCache.set(cacheKey, result.audioUri);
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
const wordAudioFlow = ai.defineFlow(
  {
    name: 'wordAudioFlow',
    inputSchema: WordAudioInputSchema,
    outputSchema: WordAudioOutputSchema,
  },
  async (input) => {
    // Generate audio for the English term
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
            voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'zephyr' } // Clear English voice
            },
        },
      },
      prompt: input.word,
    });
    
    if (!media) {
      throw new Error('Audio generation for word failed.');
    }

    const audioBuffer = Buffer.from(
        media.url.substring(media.url.indexOf(',') + 1),
        'base64'
    );

    const audioUri = await toWav(audioBuffer);

    return {
        audioUri
    };
  }
);
