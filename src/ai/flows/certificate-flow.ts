
'use server';
/**
 * @fileOverview A flow for generating a user certificate.
 * - generateCertificate - A function that creates a certificate image.
 * - CertificateInput - The input type for the generateCertificate function.
 * - CertificateOutput - The return type for the generateCertificate function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Zod schemas for input and output validation
const CertificateInputSchema = z.object({
  userName: z.string().describe('The name of the user to feature on the certificate.'),
});
export type CertificateInput = z.infer<typeof CertificateInputSchema>;

const CertificateOutputSchema = z.object({
  certificateDataUri: z.string().describe('The generated certificate image as a data URI.'),
});
export type CertificateOutput = z.infer<typeof CertificateOutputSchema>;

// Exported wrapper function to be called from the client
export async function generateCertificate(input: CertificateInput): Promise<CertificateOutput> {
  return generateCertificateFlow(input);
}

// Define the Genkit Flow
const generateCertificateFlow = ai.defineFlow(
  {
    name: 'generateCertificateFlow',
    inputSchema: CertificateInputSchema,
    outputSchema: CertificateOutputSchema,
  },
  async (input) => {
    // First, generate the red logo from a description.
    const { media } = await ai.generate({
        model: 'googleai/gemini-2.0-flash-preview-image-generation',
        prompt: `Create a logo for a company named "Speed of Mastery". The logo is a circular stamp with a distressed texture. Inside the circle, there's a geometric brain icon. The text "SPEED OF MASTERY" is written around the top and bottom arcs of the circle. The Arabic text "ملهم الذي" is below the brain icon. The primary color should be a dark red (crimson, hex #8B0000) on a transparent background.`,
        config: {
            responseModalities: ['TEXT', 'IMAGE'],
        },
    });
    
    if (!media) {
        throw new Error('Logo image generation failed.');
    }

    const redLogoUri = media.url;

    // Now, use the new red logo to generate the final certificate in Arabic
    const certificatePrompt = `
      Create a professional certificate of achievement for a company called "Speed of Mastery".
      The certificate is for: ${input.userName}.
      The certificate should have a title in Arabic: "شهادة إنجاز".
      It should state in Arabic: "تُقدم هذه الشهادة بكل فخر إلى ${input.userName} لإتقانه المفاهيم المتقدمة بنجاح."
      Include the date: ${new Date().toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' })}.
      Include a signature line for the "مدير البرنامج" (Program Director).
      The design should be clean, elegant, with a dark red and dark gray color scheme. Use ornate, traditional Arabic-style borders.
      Most importantly, place the provided red logo prominently at the top center of the certificate.
    `;

    const certificateResult = await ai.generate({
        model: 'googleai/gemini-2.0-flash-preview-image-generation',
        prompt: [
            { media: { url: redLogoUri } },
            { text: certificatePrompt }
        ],
        config: {
            responseModalities: ['TEXT', 'IMAGE'],
        },
    });

    if (!certificateResult.media) {
      throw new Error('Certificate image generation failed.');
    }

    return {
      certificateDataUri: certificateResult.media.url,
    };
  }
);
