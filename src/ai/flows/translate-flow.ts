
'use server';
/**
 * @fileOverview A flow for translating text from English to Arabic.
 * - translateToArabic - A function that handles the translation.
 * - TranslateInput - The input type for the translateToArabic function.
 * - TranslateOutput - The return type for the translateToArabic function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const TranslateInputSchema = z.object({
  text: z.string().describe('The English text to translate.'),
});
export type TranslateInput = z.infer<typeof TranslateInputSchema>;

const TranslateOutputSchema = z.object({
  translation: z.string().describe('The translated Arabic text.'),
});
export type TranslateOutput = z.infer<typeof TranslateOutputSchema>;

export async function translateToArabic(input: TranslateInput): Promise<TranslateOutput> {
  return translateFlow(input);
}

const translatePrompt = ai.definePrompt({
  name: 'translatePrompt',
  input: { schema: TranslateInputSchema },
  output: { schema: TranslateOutputSchema },
  prompt: `Translate the following English text to Arabic: {{{text}}}`,
});

const translateFlow = ai.defineFlow(
  {
    name: 'translateFlow',
    inputSchema: TranslateInputSchema,
    outputSchema: TranslateOutputSchema,
  },
  async (input) => {
    const { output } = await translatePrompt(input);
    return output!;
  }
);
