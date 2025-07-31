
'use server';
/**
 * @fileOverview A flow for generating a user certificate.
 * - generateCertificate - A function that creates a certificate image.
 * - CertificateInput - The input type for the generateCertificate function.
 * - CertificateOutput - The return type for the generateCertificate function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import * as fs from 'fs';
import * as path from 'path';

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
    // Path to the logo file
    const logoPath = path.join(process.cwd(), 'public', 'logo.png');
    // Read the logo file and convert to Base64 data URI
    const logoBase64 = fs.readFileSync(logoPath, 'base64');
    const logoDataUri = `data:image/png;base64,${logoBase64}`;

    const { media } = await ai.generate({
        // IMPORTANT: Use the specified model for image generation
        model: 'googleai/gemini-2.0-flash-preview-image-generation',
        prompt: [
            { media: { url: logoDataUri } },
            { text: `Recreate this logo but change all blue elements to a dark red color (crimson, hex #8B0000). Keep the design, text ("SPED OF MASTERY", "ملهم الذي"), and distressed texture identical. The output must be a visually identical logo with only the color changed to dark red.` },
        ],
        config: {
            // Must specify both TEXT and IMAGE for the response modalities
            responseModalities: ['TEXT', 'IMAGE'],
        },
    });
    
    // The generated image is in the media object.
    const redLogoUri = media!.url;

    // Now, use the new red logo to generate the final certificate
    const certificatePrompt = `
      Create a professional certificate of achievement for a company called "Speed of Mastery".
      The certificate is for: ${input.userName}.
      The certificate should have a title: "Certificate of Achievement".
      It should state: "This certificate is proudly presented to ${input.userName} for successfully mastering advanced concepts."
      Include the date: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}.
      Include a signature line for the "Program Director".
      The design should be clean, elegant, with a dark red and dark gray color scheme. Use ornate borders.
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
