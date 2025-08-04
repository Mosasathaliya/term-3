
'use server';
/**
 * @fileOverview A flow for generating a story based on a grammar topic.
 * - generateStory - A function that creates a story, explanation, and vocabulary.
 * - StoryInput - The input type for the generateStory function.
 * - StoryData - The return type for the generateStory function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const StoryInputSchema = z.object({
  topic: z.string().describe('The English grammar topic for the story.'),
  objective: z.string().describe('The learning objective for the grammar topic.'),
});
export type StoryInput = z.infer<typeof StoryInputSchema>;

const VocabularyWordSchema = z.object({
    word: z.string().describe("A single vocabulary word from the story."),
    translation: z.string().describe("The Arabic translation of the word."),
});

const StoryDataSchema = z.object({
  title: z.string().describe("The title of the story."),
  story: z.string().describe("The generated story, approximately 150-200 words."),
  explanation: z.string().describe("An explanation of how the grammar topic was used in the story, citing examples."),
  vocabulary: z.array(VocabularyWordSchema).describe("A list of 5-10 key vocabulary words from the story with their Arabic translations."),
});
export type StoryData = z.infer<typeof StoryDataSchema>;

export async function generateStory(input: StoryInput): Promise<StoryData> {
  return generateStoryFlow(input);
}

const generateStoryFlow = ai.defineFlow(
  {
    name: 'generateStoryFlow',
    inputSchema: StoryInputSchema,
    outputSchema: StoryDataSchema,
  },
  async (input) => {
    const prompt = `
      You are an expert storyteller and English teacher. Your task is to create a short, motivational story for a student learning advanced English grammar.

      Grammar Topic: "${input.topic}"
      Learning Objective: "${input.objective}"

      Instructions:
      1.  Write a simple, engaging, and motivational story (150-200 words) that prominently and naturally uses the grammar topic: "${input.topic}". The story should be a single block of text.
      2.  Give the story a short, compelling title.
      3.  After the story, write a clear explanation of how the grammar rule was applied. Quote parts of the story as examples. The explanation should be a single block of text.
      4.  From the story, extract 5-10 key vocabulary words that would be useful for an advanced learner.
      5.  Provide the Arabic translation for each of these vocabulary words.
      6.  Return the result in the specified JSON format. Ensure the story and explanation are just single strings of text.
    `;

    const { output } = await ai.generate({
      model: 'googleai/gemini-1.5-flash-latest',
      prompt,
      output: {
        schema: StoryDataSchema,
      },
    });

    if (!output) {
      throw new Error('Story generation failed to return an output.');
    }

    return output;
  }
);
