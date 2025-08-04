
'use server';
/**
 * @fileOverview A flow for generating detailed lesson content for a grammar topic.
 * - generateLessonDetails - A function that creates a lesson with explanations and examples.
 * - LessonDetailsInput - The input type for the generateLessonDetails function.
 * - LessonDetailsOutput - The return type for the generateLessonDetails function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Zod schemas for input and output validation
const LessonDetailsInputSchema = z.object({
  topic: z.string().describe('The English grammar topic for the lesson.'),
});
export type LessonDetailsInput = z.infer<typeof LessonDetailsInputSchema>;

const ExampleSchema = z.object({
  scenario: z.string().describe("A real-world scenario where this grammar is used."),
  example_en: z.string().describe("An English example sentence for the scenario."),
  explanation_ar: z.string().describe("An Arabic explanation of how the grammar is used in this specific example."),
  imageUrl: z.string().url().describe("A URL for an image relevant to the scenario."),
});

const LessonDetailsOutputSchema = z.object({
  explanation_en: z.string().describe("A robust explanation of the grammar topic in English."),
  examples: z.array(ExampleSchema).length(10).describe("An array of 10 examples with scenarios, sentences, explanations, and images."),
});
export type LessonDetailsOutput = z.infer<typeof LessonDetailsOutputSchema>;

// Exported wrapper function to be called from the client
export async function generateLessonDetails(input: LessonDetailsInput): Promise<LessonDetailsOutput> {
  return generateLessonDetailsFlow(input);
}


// Internal function to generate images sequentially to avoid rate limits
async function generateImagesForExamples(examples: Omit<z.infer<typeof ExampleSchema>, 'imageUrl'>[]) {
    const imageUrls: (string | undefined)[] = [];
    for (const ex of examples) {
        try {
            const { media } = await ai.generate({
                model: 'googleai/gemini-2.0-flash-preview-image-generation',
                prompt: `Generate a realistic, photographic image for the following scenario, with no text on the image: "${ex.scenario}"`,
                config: {
                    responseModalities: ['TEXT', 'IMAGE'],
                },
            });
            imageUrls.push(media?.url);
        } catch (error) {
            console.warn(`Image generation failed for scenario: "${ex.scenario}". Using fallback.`, error);
            imageUrls.push(undefined); // Push undefined on error to maintain array length
        }
    }
    return imageUrls;
}


// Define the Genkit Flow
const generateLessonDetailsFlow = ai.defineFlow(
  {
    name: 'generateLessonDetailsFlow',
    inputSchema: LessonDetailsInputSchema,
    outputSchema: LessonDetailsOutputSchema,
  },
  async ({ topic }) => {

    const TextContentSchema = z.object({
        explanation_en: z.string().describe("A robust explanation of the grammar topic in English."),
        examples: z.array(z.object({
            scenario: z.string().describe("A real-world scenario where this grammar is used."),
            example_en: z.string().describe("An English example sentence for the scenario."),
            explanation_ar: z.string().describe("An Arabic explanation of how the grammar is used in this specific example."),
        })).length(10).describe("An array of 10 text-based examples."),
    });
    
    // 1. Generate all text content first (explanation and examples)
    const textGenerationPrompt = `
      You are an expert English grammar teacher creating content for a lesson about "${topic}".
      Your task is to generate a comprehensive lesson plan.

      Instructions:
      1.  Write a detailed, robust explanation of the grammar topic "${topic}" in English. Make it clear and easy to understand for an advanced learner.
      2.  Generate exactly 10 unique, real-world scenarios where this grammar topic would be used.
      3.  For each scenario, provide a clear English example sentence that correctly uses the grammar topic.
      4.  For each example sentence, provide a concise explanation in Arabic that details how the grammar rule is being applied in that specific context.
      5.  Ensure all generated text is accurate and helpful for learning.
    `;

    const textResult = await ai.generate({
        model: 'googleai/gemini-1.5-flash-latest',
        prompt: textGenerationPrompt,
        output: {
            schema: TextContentSchema,
        },
    });
    
    const textContent = textResult.output;
    if (!textContent) {
      throw new Error("Failed to generate lesson text content.");
    }

    // 2. Generate images for each example scenario sequentially
    const imageUrls = await generateImagesForExamples(textContent.examples);

    // 3. Combine text content with generated image URLs
    const finalExamples = textContent.examples.map((example, index) => ({
      ...example,
      imageUrl: imageUrls[index] || 'https://placehold.co/600x400.png', // Fallback image
    }));

    return {
      explanation_en: textContent.explanation_en,
      examples: finalExamples,
    };
  }
);

    
