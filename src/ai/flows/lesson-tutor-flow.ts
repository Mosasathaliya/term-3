
'use server';
/**
 * @fileOverview An AI flow for an interactive grammar tutor.
 * - getTutorResponse - A function that provides explanations and answers questions.
 * - TutorInput - The input type for the getTutorResponse function.
 * - TutorOutput - The return type for the getTutorResponse function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import wav from 'wav';

// Zod schemas for input and output validation
const MessageSchema = z.object({
    role: z.enum(['user', 'assistant']),
    text: z.string(),
});

const TutorInputSchema = z.object({
  topic: z.string().describe("The English grammar topic for the chat session."),
  history: z.array(MessageSchema).describe("The conversation history."),
  question: z.string().describe("The user's latest question or message."),
});
export type TutorInput = z.infer<typeof TutorInputSchema>;

const TutorOutputSchema = z.object({
  responseText: z.string().describe('The AI tutor\'s text response.'),
  audioUri: z.string().describe('The generated audio for the response as a data URI.'),
});
export type TutorOutput = z.infer<typeof TutorOutputSchema>;

// Exported wrapper function
export async function getTutorResponse(input: TutorInput): Promise<TutorOutput> {
  return lessonTutorFlow(input);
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
const lessonTutorFlow = ai.defineFlow(
  {
    name: 'lessonTutorFlow',
    inputSchema: TutorInputSchema,
    outputSchema: TutorOutputSchema,
  },
  async ({ topic, history, question }) => {
    // 1. Generate text response
    const systemPrompt = `
        You are a friendly and expert English grammar tutor. You are having a conversation with a student about the topic: "${topic}".
        Your student is an Arabic speaker. Keep your explanations clear, concise, and encouraging.
        Use the provided conversation history to understand the context and provide relevant, follow-up answers.
        If the user asks a question in Arabic, respond primarily in Arabic but use English for grammar examples.
        If the user asks in English, respond in English.
        Always be helpful and stay on topic.
    `;
    
    const messages = history.map(h => ({ role: h.role, content: [{ text: h.text }] }));

    const llmResponse = await ai.generate({
      model: 'googleai/gemini-1.5-flash-latest',
      system: systemPrompt,
      history: messages,
      prompt: question,
    });

    const responseText = llmResponse.text;

    // 2. Generate audio for the response
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
            voiceConfig: {
                // Use a voice that supports both English and Arabic if possible, or default to a clear English one.
                prebuiltVoiceConfig: { voiceName: 'zephyr' } 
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
