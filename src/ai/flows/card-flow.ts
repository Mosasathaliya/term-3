
'use server';
/**
 * @fileOverview A consolidated flow for handling flashcard data.
 * - getCardData - A function that handles translation and text-to-speech.
 * - CardDataInput - The input type for the getCardData function.
 * - CardDataOutput - The return type for the getCardData function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import wav from 'wav';

// Zod schemas for input and output validation
const CardDataInputSchema = z.object({
  englishTerm: z.string().describe('The English term to process.'),
  englishDefinition: z.string().describe('The English definition to process.'),
});
export type CardDataInput = z.infer<typeof CardDataInputSchema>;

const CardDataOutputSchema = z.object({
  termTranslation: z.string().describe('The translated Arabic term.'),
  termAudioUri: z.string().describe('The generated audio for the English term as a data URI.'),
  definitionTranslation: z.string().describe('The translated Arabic definition.'),
  definitionAudioUri: z.string().describe('The generated audio for the Arabic definition as a data URI.'),
});
export type CardDataOutput = z.infer<typeof CardDataOutputSchema>;

// Exported wrapper function to be called from the client
export async function getCardData(input: CardDataInput): Promise<CardDataOutput> {
  return cardDataFlow(input);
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

// Reusable speech generation function
const generateSpeech = async (text: string, voiceName: 'zephyr' | 'autonoe'): Promise<string> => {
    const { media } = await ai.generate({
        model: 'googleai/gemini-2.5-flash-preview-tts',
        config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
                voiceConfig: { prebuiltVoiceConfig: { voiceName } },
            },
        },
        prompt: text,
    });

    if (!media) {
        throw new Error('Audio generation failed.');
    }

    const audioBuffer = Buffer.from(
        media.url.substring(media.url.indexOf(',') + 1),
        'base64'
    );

    return await toWav(audioBuffer);
};

// Define the consolidated Genkit Flow
const cardDataFlow = ai.defineFlow(
  {
    name: 'cardDataFlow',
    inputSchema: CardDataInputSchema,
    outputSchema: CardDataOutputSchema,
  },
  async (input) => {
    // 1. Get translations using a single, powerful prompt
    const translationPrompt = ai.definePrompt({
        name: 'translationPrompt',
        input: { schema: CardDataInputSchema },
        output: { schema: z.object({ 
            termTranslation: z.string().describe("The Arabic translation of the term."),
            definitionTranslation: z.string().describe("The Arabic translation of the definition."),
        }) },
        prompt: `
            You are an expert English to Arabic translator. Provide the Arabic translation for the given English term and definition.
            English Term: {{{englishTerm}}}
            English Definition: {{{englishDefinition}}}
        `,
    });
    
    const translationResult = await translationPrompt(input);
    if (!translationResult.output) {
        throw new Error("Translation failed to return an output.");
    }
    const { termTranslation, definitionTranslation } = translationResult.output;
    
    // 2. Generate both audio files in parallel to be efficient
    const [termAudioUri, definitionAudioUri] = await Promise.all([
        generateSpeech(input.englishTerm, 'zephyr'), // English male voice for the term
        generateSpeech(definitionTranslation, 'autonoe')  // Arabic female voice for the definition
    ]);

    // 3. Return all data in one object
    return {
        termTranslation,
        termAudioUri,
        definitionTranslation,
        definitionAudioUri
    };
  }
);
