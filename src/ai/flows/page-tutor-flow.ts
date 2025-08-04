
'use server';
/**
 * @fileOverview An AI flow for an interactive PDF page tutor.
 * - getPageTutorResponse - Provides answers based on the text of a single page.
 * - PageTutorInput - The input type.
 * - PageTutorOutput - The return type.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Zod schemas for input and output validation
const ChatMessageSchema = z.object({
    role: z.enum(['user', 'assistant']),
    content: z.array(z.object({ text: z.string() })),
});

const PageTutorInputSchema = z.object({
  pageContent: z.string().describe("The full text content of the current PDF page."),
  history: z.array(ChatMessageSchema).describe("The conversation history."),
  question: z.string().describe("The user's latest question about the page content."),
});
export type PageTutorInput = z.infer<typeof PageTutorInputSchema>;

const PageTutorOutputSchema = z.object({
  responseText: z.string().describe('The AI tutor\'s text response.'),
});
export type PageTutorOutput = z.infer<typeof PageTutorOutputSchema>;

// Exported wrapper function
export async function getPageTutorResponse(input: PageTutorInput): Promise<PageTutorOutput> {
  return pageTutorFlow(input);
}

// Define the Genkit Flow
const pageTutorFlow = ai.defineFlow(
  {
    name: 'pageTutorFlow',
    inputSchema: PageTutorInputSchema,
    outputSchema: PageTutorOutputSchema,
  },
  async ({ pageContent, history, question }) => {
    
    const systemPrompt = `
        You are an expert tutor and academic assistant. Your task is to answer a user's question based *exclusively* on the provided text from a single page of a book.
        Do not use any external knowledge or information from outside the provided text.
        If the answer to the question cannot be found in the text, you must clearly state that the information is not available on this page.
        Keep your answers concise and directly related to the user's question and the provided content.

        Here is the content of the page you must use:
        ---
        ${pageContent}
        ---
    `;

    const llmResponse = await ai.generate({
      model: 'googleai/gemini-1.5-flash-latest',
      system: systemPrompt,
      history: history,
      prompt: question,
    });

    const responseText = llmResponse.text;

    return {
      responseText,
    };
  }
);
