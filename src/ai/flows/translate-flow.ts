
'use server';
/**
 * @fileOverview A generic flow for translating text.
 * - translateText - A function that translates a given text string.
 * - TranslateInput - The input type for the function.
 * - TranslateOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Simple in-memory cache
const translationCache = new Map<string, string>();

// Zod schemas
const TranslateInputSchema = z.object({
  text: z.string().describe('The text to be translated.'),
  targetLanguage: z.string().default('Arabic').describe('The target language for translation.'),
});
export type TranslateInput = z.infer<typeof TranslateInputSchema>;

const TranslateOutputSchema = z.object({
  translatedText: z.string().describe('The translated text.'),
});
export type TranslateOutput = z.infer<typeof TranslateOutputSchema>;

// Exported wrapper function
export async function translateText(input: TranslateInput): Promise<TranslateOutput> {
  const cacheKey = `${input.targetLanguage}-${input.text}`;
  if (translationCache.has(cacheKey)) {
    return { translatedText: translationCache.get(cacheKey)! };
  }
  const result = await translationFlow(input);
  translationCache.set(cacheKey, result.translatedText);
  return result;
}

// Define the Genkit Flow
const translationFlow = ai.defineFlow(
  {
    name: 'translationFlow',
    inputSchema: TranslateInputSchema,
    outputSchema: TranslateOutputSchema,
  },
  async ({ text, targetLanguage }) => {
    const prompt = `
      You are an expert multilingual translator.
      Translate the following text into ${targetLanguage}.
      Only return the translated text itself, without any additional comments or explanations.

      Text to translate: "${text}"
    `;

    const { output } = await ai.generate({
      model: 'googleai/gemini-1.5-flash-latest',
      prompt,
      output: {
        schema: TranslateOutputSchema,
      },
    });

    if (!output) {
      throw new Error('Translation failed to produce an output.');
    }

    return output;
  }
);
