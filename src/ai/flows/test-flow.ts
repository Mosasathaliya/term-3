
'use server';
/**
 * @fileOverview A flow for generating a test from a list of vocabulary words.
 * - generateTest - A function that creates a multiple-choice quiz.
 * - TestInput - The input type for the generateTest function.
 * - TestOutput - The return type for the generateTest function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Zod schemas for input and output validation
const WordSchema = z.object({
  term: z.string(),
  definition: z.string(),
});

const TestInputSchema = z.object({
  words: z.array(WordSchema).length(10).describe('An array of 10 vocabulary words.'),
});
export type TestInput = z.infer<typeof TestInputSchema>;

const QuestionSchema = z.object({
    question: z.string().describe("The question, asking for the definition of a term."),
    options: z.array(z.string()).length(4).describe("An array of 4 possible answers."),
    correctAnswer: z.string().describe("The correct answer from the options."),
    term: z.string().describe("The term the question is about."),
});

const TestOutputSchema = z.object({
  questions: z.array(QuestionSchema).length(5).describe('An array of 5 quiz questions.'),
});
export type TestOutput = z.infer<typeof TestOutputSchema>;

// Exported wrapper function to be called from the client
export async function generateTest(input: TestInput): Promise<TestOutput> {
  return generateTestFlow(input);
}

// Define the Genkit Flow for generating the test
const generateTestFlow = ai.defineFlow(
  {
    name: 'generateTestFlow',
    inputSchema: TestInputSchema,
    outputSchema: TestOutputSchema,
  },
  async (input) => {
    const prompt = `
      You are an AI language teacher. Based on the following 10 vocabulary words (term and definition), create a multiple-choice quiz with 5 questions.

      Vocabulary List:
      ${input.words.map((w, i) => `${i + 1}. ${w.term}: ${w.definition}`).join('\n')}

      Instructions:
      1.  Generate exactly 5 multiple-choice questions.
      2.  Each question should ask for the definition of one of the terms.
      3.  For each question, provide 4 options.
      4.  One option must be the correct definition.
      5.  The other three options must be incorrect definitions (distractors) chosen from the definitions of the other words in the list. Do not make up new definitions.
      6.  Ensure the "correctAnswer" field exactly matches one of the strings in the "options" array.
      7.  Return the output in the specified JSON format.
    `;

    const { output } = await ai.generate({
      // Reverting to a known working model to fix the 404 error.
      model: 'googleai/gemini-1.5-flash-latest',
      prompt,
      output: {
        schema: TestOutputSchema,
      },
    });

    if (!output) {
      throw new Error('Test generation failed to return an output.');
    }

    return output;
  }
);
