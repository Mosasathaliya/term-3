
'use server';
/**
 * @fileOverview An AI flow for a personalized mistake review tutor.
 * - getMistakeTutorResponse - A function that provides explanations based on past mistakes.
 * - MistakeTutorInput - The input type.
 * - MistakeTutorOutput - The return type.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import wav from 'wav';

// Zod schemas for input and output validation
const MistakeSchema = z.object({
  question: z.string(),
  userAnswer: z.string(),
  correctAnswer: z.string(),
  term: z.string(),
  explanation: z.string(),
});

const ChatMessageSchema = z.object({
    role: z.enum(['user', 'assistant']),
    text: z.string(),
});

const MistakeTutorInputSchema = z.object({
  mistakes: z.array(MistakeSchema).describe("The user's entire history of mistakes."),
  history: z.array(ChatMessageSchema).describe("The current conversation history."),
  question: z.string().describe("The user's latest question or message."),
  preferredLanguage: z.enum(['English', 'Arabic']).describe("The user's preferred language for the conversation."),
});
export type MistakeTutorInput = z.infer<typeof MistakeTutorInputSchema>;

const MistakeTutorOutputSchema = z.object({
  responseText: z.string().describe("The AI tutor's text response."),
  audioUri: z.string().describe('The generated audio for the response as a data URI.'),
});
export type MistakeTutorOutput = z.infer<typeof MistakeTutorOutputSchema>;

// Exported wrapper function
export async function getMistakeTutorResponse(input: MistakeTutorInput): Promise<MistakeTutorOutput> {
  return mistakeTutorFlow(input);
}

// WAV conversion helper
async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({ channels, sampleRate: rate, bitDepth: sampleWidth * 8 });
    const bufs: any[] = [];
    writer.on('error', reject);
    writer.on('data', (d) => bufs.push(d));
    writer.on('end', () => resolve(`data:audio/wav;base64,${Buffer.concat(bufs).toString('base64')}`));
    writer.write(pcmData);
    writer.end();
  });
}

// Define the Genkit Flow
const mistakeTutorFlow = ai.defineFlow(
  {
    name: 'mistakeTutorFlow',
    inputSchema: MistakeTutorInputSchema,
    outputSchema: MistakeTutorOutputSchema,
  },
  async ({ mistakes, history, question, preferredLanguage }) => {
    const systemPrompt = `
        You are a personalized AI English tutor. Your primary goal is to help a student understand and learn from their past mistakes.
        You have been provided with a list of the student's previous errors. Use this list as the main context for the conversation.
        
        The user has selected their preferred language for this conversation as: ${preferredLanguage}.
        You MUST primarily respond in ${preferredLanguage}. 
        When providing grammar examples, it's okay to use English, but your main explanations should be in ${preferredLanguage}.
        Keep your explanations clear, concise, and encouraging.
        
        When the user asks a question, analyze their mistake history to see if it's related to a recurring problem. Tailor your explanation to their specific weak points.
        Be supportive and help them build confidence.

        Here is the student's mistake history:
        ${mistakes.map((m, i) => `
          Mistake ${i + 1}:
          - Topic: ${m.term}
          - Question: ${m.question}
          - Their Incorrect Answer: ${m.userAnswer}
          - Correct Answer: ${m.correctAnswer}
          - Previous Explanation: ${m.explanation}
        `).join('')}
    `;
    
    const messages = history.map(h => ({ role: h.role, content: [{ text: h.text }] }));

    // 1. Generate text response
    const llmResponse = await ai.generate({
      model: 'googleai/gemini-1.5-flash-latest',
      system: systemPrompt,
      history: messages,
      prompt: question,
    });

    const responseText = llmResponse.text;
    
    // Determine voice based on language
    const voice = preferredLanguage === 'Arabic' ? 'autonoe' : 'zephyr';

    // 2. Generate audio for the response
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
            voiceConfig: {
                prebuiltVoiceConfig: { voiceName: voice } 
            },
        },
      },
      prompt: responseText,
    });
    
    if (!media) {
      throw new Error('Audio generation for tutor response failed.');
    }

    const audioBuffer = Buffer.from(
        media.url.substring(media.url.indexOf(',') + 1),
        'base64'
    );

    const audioUri = await toWav(audioBuffer);

    return {
      responseText,
      audioUri,
    };
  }
);
