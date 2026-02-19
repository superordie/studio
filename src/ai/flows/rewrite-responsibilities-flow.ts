'use server';
/**
 * @fileOverview A Genkit flow for rewriting resume responsibility bullet points.
 *
 * - rewriteResponsibilities - A function that rewrites bullet points for a specific job.
 */

import {ai} from '@/ai/genkit';
import {
  RewriteResponsibilitiesInputSchema,
  type RewriteResponsibilitiesInput,
  RewriteResponsibilitiesOutputSchema,
  type RewriteResponsibilitiesOutput,
} from '@/ai/schemas';

export async function rewriteResponsibilities(
  input: RewriteResponsibilitiesInput
): Promise<RewriteResponsibilitiesOutput> {
  return rewriteResponsibilitiesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'rewriteResponsibilitiesPrompt',
  input: {schema: RewriteResponsibilitiesInputSchema},
  output: {schema: RewriteResponsibilitiesOutputSchema},
  prompt: `You are an expert resume writer. Your task is to rewrite a list of raw bullet points into three professional and impactful responsibilities for a resume.

Instructions:
1.  **Rewrite**: Take the provided raw bullet points and transform them into professional resume bullet points. Focus on action verbs, quantifiable results, and relevance to the user's target role.
2.  **Synthesize**: You may need to combine or expand upon the raw bullets to create three comprehensive and distinct points.
3.  **Count**: You MUST return exactly 3 bullet points. No more, no less.
4.  **Context**: Use the job title, company, and especially the target role to tailor the language and highlight the most relevant skills and achievements.
5.  **Guardrail**: Do not invent facts, figures, or technologies not mentioned in the raw bullets. Only rewrite the information provided.

Job Title: {{{jobTitle}}}
Company: {{{company}}}
Target Role for this Resume: {{{targetRole}}}
Raw Bullet Points provided by user:
{{#each rawBullets}}
- {{{this}}}
{{/each}}

Please output the content in JSON format, with a single key "bullets" containing an array of exactly three strings.
`,
});

const rewriteResponsibilitiesFlow = ai.defineFlow(
  {
    name: 'rewriteResponsibilitiesFlow',
    inputSchema: RewriteResponsibilitiesInputSchema,
    outputSchema: RewriteResponsibilitiesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
