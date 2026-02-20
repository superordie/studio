'use server';
/**
 * @fileOverview A Genkit flow for parsing a resume and autofilling profile information.
 *
 * - autofillFromResume - A function that extracts structured data from resume text.
 */

import { ai } from '@/ai/genkit';
import {
  AutofillFromResumeInputSchema,
  type AutofillFromResumeInput,
  AutofillFromResumeOutputSchema,
  type AutofillFromResumeOutput,
} from '@/ai/schemas';

export async function autofillFromResume(
  input: AutofillFromResumeInput
): Promise<AutofillFromResumeOutput> {
  return autofillFromResumeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'autofillFromResumePrompt',
  input: { schema: AutofillFromResumeInputSchema },
  output: { schema: AutofillFromResumeOutputSchema },
  prompt: `You are an expert resume parser. Your task is to extract structured information from the provided resume text and return it as a JSON object that conforms to the provided schema.

Key Instructions:
- Read the entire resume text and extract information for all sections: basics, about, experience, education, and projects.
- For each work experience entry, extract the most important responsibilities as an array of strings.
- For each project entry, the description should contain a brief summary and 3 bullet points.
- If a section (like 'projects') is missing from the resume, return an empty array.
- If a specific field (like a phone number or end date) is not available, return an empty string for that field.
- Format all dates as 'YYYY-MM-DD'. If a day isn't specified, use the 1st of the month.
- Return ONLY the structured JSON data. Do not include any extra text, commentary, or explanations before or after the JSON object.

Resume Text:
{{{text}}}
`,
});

const autofillFromResumeFlow = ai.defineFlow(
  {
    name: 'autofillFromResumeFlow',
    inputSchema: AutofillFromResumeInputSchema,
    outputSchema: AutofillFromResumeOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);
