
'use server';
/**
 * @fileOverview A flow for generating a test based on a specific lesson or multiple topics.
 * - generateLessonTest - A function that creates a multiple-choice quiz.
 * - LessonTestInput - The input type for the generateLessonTest function.
 * - TestOutput - The return type for the generateLessonTest function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema - Can accept a single story/topic or a list of topics
const LessonTestInputSchema = z.object({
  story: z.string().optional().describe("A story to base the test on."),
  topic: z.string().optional().describe("A single grammar topic for the test."),
  topics: z.array(z.string()).optional().describe("A list of grammar topics to cover in the test."),
});
export type LessonTestInput = z.infer<typeof LessonTestInputSchema>;

// Output Schema - Reusing the TestOutput from test-flow
const QuestionSchema = z.object({
    question: z.string().describe("The question, focusing on the grammar topic(s) within the context of the story or in general."),
    options: z.array(z.string()).length(4).describe("An array of 4 possible answers."),
    correctAnswer: z.string().describe("The correct answer from the options."),
    term: z.string().describe("The grammar topic the question is about."),
});

const TestOutputSchema = z.object({
  questions: z.array(QuestionSchema).length(5).describe('An array of 5 quiz questions.'),
});
export type TestOutput = z.infer<typeof TestOutputSchema>;


// Exported wrapper function to be called from the client
export async function generateLessonTest(input: LessonTestInput): Promise<TestOutput> {
  return generateLessonTestFlow(input);
}

// Define the Genkit Flow
const generateLessonTestFlow = ai.defineFlow(
  {
    name: 'generateLessonTestFlow',
    inputSchema: LessonTestInputSchema,
    outputSchema: TestOutputSchema,
  },
  async (input) => {
    
    let contextPrompt: string;

    if (input.topics && input.topics.length > 0) {
        // Cumulative test based on multiple topics
        contextPrompt = `
          You are an AI English teacher. Your task is to create a 5-question multiple-choice quiz based on the following grammar topics: ${input.topics.join(', ')}.
          The questions should test the user's understanding of these topics. Distribute the questions among the topics.
        `;
    } else if (input.topic && input.story) {
        // Test based on a single story and topic
        contextPrompt = `
          You are an AI English teacher. Your task is to create a 5-question multiple-choice quiz based on the provided story and grammar topic. The questions should test the user's understanding of how the grammar topic was applied in the story.

          Grammar Topic: "${input.topic}"
          Story: "${input.story}"
        `;
    } else {
        throw new Error("Invalid input: Must provide either a list of topics or a single topic and story.");
    }
    
    const prompt = `
      ${contextPrompt}

      General Instructions:
      1.  Generate exactly 5 multiple-choice questions.
      2.  Each question must be directly related to identifying or applying the provided grammar topic(s).
      3.  For each question, provide 4 options.
      4.  One option must be the correct answer. The other three options must be plausible but incorrect distractors.
      5.  The questions should be varied. For example, ask to identify a correct sentence, fill in a blank, or choose the sentence that correctly uses the grammar rule.
      6.  Ensure the "correctAnswer" field exactly matches one of the strings in the "options" array.
      7.  Set the "term" field for each question to the specific grammar topic it is testing.
      8.  Return the output in the specified JSON format.
    `;

    const { output } = await ai.generate({
      model: 'googleai/gemini-1.5-flash-latest',
      prompt,
      output: {
        schema: TestOutputSchema,
      },
    });

    if (!output) {
      throw new Error('Lesson test generation failed to return an output.');
    }

    return output;
  }
);

    
