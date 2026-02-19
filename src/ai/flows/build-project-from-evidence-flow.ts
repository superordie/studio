'use server';
/**
 * @fileOverview A Genkit flow for generating a project summary and bullet points from evidence.
 *
 * - buildProjectFromEvidence - A function that creates project details.
 */

import {ai} from '@/ai/genkit';
import {
  BuildProjectFromEvidenceInputSchema,
  type BuildProjectFromEvidenceInput,
  BuildProjectFromEvidenceOutputSchema,
  type BuildProjectFromEvidenceOutput,
} from '@/ai/schemas';

export async function buildProjectFromEvidence(
  input: BuildProjectFromEvidenceInput
): Promise<BuildProjectFromEvidenceOutput> {
  return buildProjectFromEvidenceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'buildProjectPrompt',
  input: {schema: BuildProjectFromEvidenceInputSchema},
  output: {schema: BuildProjectFromEvidenceOutputSchema},
  prompt: `You are an expert resume writer. Your task is to generate a project summary and three key bullet points for a resume based on the provided information.

Instructions:
1.  **Summary**: Write a concise, 1-2 sentence summary of the project.
2.  **Bullet Points**: Generate exactly 3 bullet points. These should highlight the project's purpose, the technologies used, the user's contributions, and any key outcomes or achievements.
3.  **Context**: Use all the provided information (project name, role, tech stack, and evidence summary) to create a comprehensive and professional project description.
4.  **Guardrail**: Do not invent information. Base your output solely on the details provided.

Project Name: {{{projectName}}}
User's Role: {{{role}}}
Tech Stack: {{{techStack}}}
Summary of Evidence: {{{evidenceTextOrUrlSummary}}}

Please output the content in JSON format according to the output schema.
`,
});

const buildProjectFromEvidenceFlow = ai.defineFlow(
  {
    name: 'buildProjectFromEvidenceFlow',
    inputSchema: BuildProjectFromEvidenceInputSchema,
    outputSchema: BuildProjectFromEvidenceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
