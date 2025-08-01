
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
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

// Translation Prompt
const translatePrompt = ai.definePrompt({
    name: 'cardTranslatePrompt',
    input: { schema: z.object({ text: z.string() }) },
    output: { schema: z.object({ translation: z.string() }) },
    prompt: `Translate the following English text to Arabic: {{{text}}}`,
});

// Text-to-Speech Generation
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

    const wavBase64 = await toWav(audioBuffer);
    return `data:audio/wav;base64,${wavBase64}`;
};


// Define the consolidated Genkit Flow
const cardDataFlow = ai.defineFlow(
  {
    name: 'cardDataFlow',
    inputSchema: CardDataInputSchema,
    outputSchema: CardDataOutputSchema,
  },
  async (input) => {
    // 1. Translate Term and Definition
    const [termTranslationResult, definitionTranslationResult] = await Promise.all([
        translatePrompt({ text: input.englishTerm }),
        translatePrompt({ text: input.englishDefinition })
    ]);

    const termTranslation = termTranslationResult.output!.translation;
    const definitionTranslation = definitionTranslationResult.output!.translation;

    // 2. Generate audio for English Term and Arabic Definition
    const [termAudioUri, definitionAudioUri] = await Promise.all([
        generateSpeech(input.englishTerm, 'zephyr'), // English male voice
        generateSpeech(definitionTranslation, 'autonoe') // Arabic female voice
    ]);

    return {
        termTranslation,
        termAudioUri,
        definitionTranslation,
        definitionAudioUri
    };
  }
);
