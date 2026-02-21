'use server';
/**
 * @fileOverview A Genkit flow for generating 'About' section content for a resume.
 *
 * - generateAbout - A function that generates a long 'About' paragraph and a short bio.
 */

import {ai} from '@/ai/genkit';
import {
  GenerateAboutInputSchema,
  type GenerateAboutInput,
  GenerateAboutOutputSchema,
  type GenerateAboutOutput,
} from '@/ai/schemas';

export async function generateAbout(
  input: GenerateAboutInput
): Promise<GenerateAboutOutput> {
  return generateAboutFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAboutPrompt',
  input: {schema: GenerateAboutInputSchema},
  output: {schema: GenerateAboutOutputSchema},
  prompt: `You are an expert resume writer. Your task is to generate a "longAbout" paragraph and a "shortBio" for a resume based on the provided information.

Follow these rules strictly:
1.  **longAbout**: Generate a paragraph between 80 and 120 words. This paragraph should be a compelling summary of the user's professional profile, highlighting their strengths, achievements, and career aspirations towards their target roles and industries.
2.  **shortBio**: Generate a concise biography of 1 to 2 sentences. This should be a very brief, impactful statement suitable for a quick introduction.
3.  **Tone**: Ensure both the paragraph and the bio adhere to the specified tone.
4.  **Guardrail**: Do not invent any information. Only use the data provided.
5.  **Output**: Your entire response MUST be only the JSON object that conforms to the output schema. Do not include any explanatory text, markdown, or any other characters before or after the JSON.

User's Target Roles: {{{targetRoles}}}
User's Strengths: {{{strengths}}}
User's Target Industries: {{{industries}}}
User's Achievements: {{{achievements}}}
Desired Tone: {{{tone}}}
`,
});

const generateAboutFlow = ai.defineFlow(
  {
    name: 'generateAboutFlow',
    inputSchema: GenerateAboutInputSchema,
    outputSchema: GenerateAboutOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
