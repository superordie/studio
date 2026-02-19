'use server';
/**
 * @fileOverview A Genkit flow for generating 'About' section content for a resume.
 *
 * - generateAboutSectionContent - A function that generates an 'About' paragraph and a short bio.
 * - GenerateAboutSectionContentInput - The input type for the generateAboutSectionContent function.
 * - GenerateAboutSectionContentOutput - The return type for the generateAboutSectionContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAboutSectionContentInputSchema = z.object({
  skills: z.array(z.string()).describe('A list of key skills.'),
  experience: z.string().describe('A summary of professional experience.'),
  tone: z
    .string()
    .describe('The desired tone for the content (e.g., professional, friendly, innovative).'),
});
export type GenerateAboutSectionContentInput = z.infer<
  typeof GenerateAboutSectionContentInputSchema
>;

const GenerateAboutSectionContentOutputSchema = z.object({
  aboutParagraph: z
    .string()
    .describe('An 80-120 word paragraph summarizing the user for a resume.'),
  shortBio: z
    .string()
    .describe('A 1-2 sentence short biography for a resume.'),
});
export type GenerateAboutSectionContentOutput = z.infer<
  typeof GenerateAboutSectionContentOutputSchema
>;

export async function generateAboutSectionContent(
  input: GenerateAboutSectionContentInput
): Promise<GenerateAboutSectionContentOutput> {
  return generateAboutSectionContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAboutSectionContentPrompt',
  input: {schema: GenerateAboutSectionContentInputSchema},
  output: {schema: GenerateAboutSectionContentOutputSchema},
  prompt: `You are an expert resume writer. Your task is to generate an "About" paragraph and a "Short Bio" for a resume based on the provided skills, experience, and desired tone.

Instructions:
1.  **About Paragraph**: Generate a paragraph between 80 and 120 words. This paragraph should be a compelling summary of the user's professional profile, highlighting their strengths and aspirations.
2.  **Short Bio**: Generate a concise biography of 1 to 2 sentences. This should be a very brief, impactful statement suitable for a quick introduction.
3.  **Tone**: Ensure both the paragraph and the bio adhere to the specified tone.

User's Key Skills: {{{skills}}}
User's Professional Experience Summary: {{{experience}}}
Desired Tone: {{{tone}}}

Please output the content in JSON format according to the output schema.
`,
});

const generateAboutSectionContentFlow = ai.defineFlow(
  {
    name: 'generateAboutSectionContentFlow',
    inputSchema: GenerateAboutSectionContentInputSchema,
    outputSchema: GenerateAboutSectionContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
