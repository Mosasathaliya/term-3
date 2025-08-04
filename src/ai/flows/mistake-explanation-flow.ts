
'use server';
/**
 * @fileOverview A flow for generating an explanation for a user's mistake.
 * - getMistakeExplanation - A function that explains why an answer was wrong.
 * - MistakeExplanationInput - The input type for the function.
 * - MistakeExplanationOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema
const MistakeExplanationInputSchema = z.object({
  question: z.string().describe("The original question the user answered."),
  wrongAnswer: z.string().describe("The incorrect answer the user chose."),
  correctAnswer: z.string().describe("The correct answer to the question."),
});
export type MistakeExplanationInput = z.infer<typeof MistakeExplanationInputSchema>;

// Output Schema
const MistakeExplanationOutputSchema = z.object({
  explanation: z.string().describe("A clear, concise explanation of why the user's answer was incorrect and the correct answer is right."),
});
export type MistakeExplanationOutput = z.infer<typeof MistakeExplanationOutputSchema>;

// Exported wrapper function
export async function getMistakeExplanation(input: MistakeExplanationInput): Promise<MistakeExplanationOutput> {
  return mistakeExplanationFlow(input);
}

// Define the Genkit Flow
const mistakeExplanationFlow = ai.defineFlow(
  {
    name: 'mistakeExplanationFlow',
    inputSchema: MistakeExplanationInputSchema,
    outputSchema: MistakeExplanationOutputSchema,
  },
  async (input) => {
    const prompt = `
      You are an expert English language teacher. A student has made a mistake on a quiz. Your task is to provide a clear and helpful explanation.

      The user is an Arabic speaker, so keep the explanation simple and direct. Explain in English.

      Here is the context:
      - Question: "${input.question}"
      - Their (incorrect) Answer: "${input.wrongAnswer}"
      - The Correct Answer: "${input.correctAnswer}"

      Please generate a concise explanation that clarifies:
      1. Why the user's selected answer is incorrect.
      2. Why the correct answer is the right choice.
      3. Briefly reinforce the underlying rule or concept being tested.

      Keep the tone encouraging and supportive.
    `;

    const { output } = await ai.generate({
      model: 'googleai/gemini-1.5-flash-latest',
      prompt,
      output: {
        schema: MistakeExplanationOutputSchema,
      },
    });

    if (!output) {
      throw new Error('Failed to generate mistake explanation.');
    }

    return output;
  }
);
