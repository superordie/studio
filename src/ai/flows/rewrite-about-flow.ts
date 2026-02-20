'use server';
/**
 * @fileOverview A Genkit flow for rewriting the 'About' section of a resume.
 *
 * - rewriteAbout - A function that rewrites the short bio and long about paragraph.
 */

import {ai} from '@/ai/genkit';
import {
  RewriteAboutInputSchema,
  type RewriteAboutInput,
  RewriteAboutOutputSchema,
  type RewriteAboutOutput,
} from '@/ai/schemas';

export async function rewriteAbout(
  input: RewriteAboutInput
): Promise<RewriteAboutOutput> {
  return rewriteAboutFlow(input);
}

const prompt = ai.definePrompt({
  name: 'rewriteAboutPrompt',
  input: {schema: RewriteAboutInputSchema},
  output: {schema: RewriteAboutOutputSchema},
  prompt: `You are an expert resume writer. Your task is to rewrite the "About Me" section (both a short bio and a longer paragraph) based on the provided text and instructions.

Instructions:
1.  **Analyze**: Read the current 'shortBio' and 'longAbout' text.
2.  **Rewrite**: Improve the text based on the desired 'tone' and any specific 'instructions'. Focus on clarity, impact, and professional language.
3.  **Maintain Key Information**: Ensure all key skills, experiences, and achievements from the original text are preserved and highlighted effectively in the rewritten version.
4.  **longAbout**: The rewritten paragraph should be between 80 and 120 words.
5.  **shortBio**: The rewritten biography should be 1 to 2 concise sentences.
6.  **Guardrail**: Do not invent new skills or experiences. Your goal is to refine and improve the existing content.

Current Short Bio:
{{{shortBio}}}

Current About Paragraph:
{{{longAbout}}}

Desired Tone: {{{tone}}}
{{#if instructions}}
Specific Instructions: {{{instructions}}}
{{/if}}

Please output the rewritten content in JSON format according to the output schema.
`,
});

const rewriteAboutFlow = ai.defineFlow(
  {
    name: 'rewriteAboutFlow',
    inputSchema: RewriteAboutInputSchema,
    outputSchema: RewriteAboutOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
