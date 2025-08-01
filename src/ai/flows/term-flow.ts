
'use server';
/**
 * @fileOverview A flow for handling flashcard term data.
 * - getTermData - A function that handles translation for the term.
 * - TermDataInput - The input type for the getTermData function.
 * - TermDataOutput - The return type for the getTermData function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Zod schemas for input and output validation
const TermDataInputSchema = z.object({
  englishTerm: z.string().describe('The English term to process.'),
});
export type TermDataInput = z.infer<typeof TermDataInputSchema>;

const TermDataOutputSchema = z.object({
  termTranslation: z.string().describe('The translated Arabic term.'),
});
export type TermDataOutput = z.infer<typeof TermDataOutputSchema>;

// Exported wrapper function to be called from the client
export async function getTermData(input: TermDataInput): Promise<TermDataOutput> {
  return termDataFlow(input);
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

    return {
      termTranslation
    };
  }
);
