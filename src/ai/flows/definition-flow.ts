
'use server';
/**
 * @fileOverview A flow for handling flashcard definition data.
 * - getDefinitionData - A function that handles translation for the definition.
 * - DefinitionDataInput - The input type for the getDefinitionData function.
 * - DefinitionDataOutput - The return type for the getDefinitionData function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Zod schemas for input and output validation
const DefinitionDataInputSchema = z.object({
  englishDefinition: z.string().describe('The English definition to process.'),
});
export type DefinitionDataInput = z.infer<typeof DefinitionDataInputSchema>;

const DefinitionDataOutputSchema = z.object({
  definitionTranslation: z.string().describe('The translated Arabic definition.'),
});
export type DefinitionDataOutput = z.infer<typeof DefinitionDataOutputSchema>;

// Exported wrapper function to be called from the client
export async function getDefinitionData(input: DefinitionDataInput): Promise<DefinitionDataOutput> {
  return definitionDataFlow(input);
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

    return {
      definitionTranslation,
    };
  }
);
