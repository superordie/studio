'use server';
/**
 * @fileOverview A Genkit flow for parsing a resume and autofilling profile information.
 *
 * - autofillFromResume - A function that extracts structured data from resume text.
 */

import {ai} from '@/ai/genkit';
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
  input: {schema: AutofillFromResumeInputSchema},
  output: {schema: AutofillFromResumeOutputSchema},
  prompt: `You are an expert resume parser. Your task is to extract structured information from the provided resume text and return it as a JSON object.

Instructions:
1.  **Parse Thoroughly**: Read the entire resume text and identify the following sections: Basic Information, About/Summary, Work Experience, Education, and Projects.
2.  **Structure the Output**: Format the extracted information strictly according to the provided JSON output schema.
3.  **Basic Information**: Extract the name, email, phone, location, personal website, and a professional headline.
4.  **About Section**: If a summary or "About Me" section exists, extract it. Generate both a 'longAbout' (the full paragraph) and a 'shortBio' (a concise 1-2 sentence version). If no summary exists, you can create a brief one based on the overall resume content.
5.  **Work Experience**: For each job, extract the role, company, start date, and end date. Summarize the responsibilities and achievements into exactly 3 professional bullet points.
6.  **Education**: For each educational entry, extract the institution, degree, start date, and end date.
7.  **Projects**: For each project, extract the title, a description, and any associated URLs (like GitHub or a live demo). For the description, create a 1-2 sentence summary followed by 3 key bullet points.
8.  **Dates**: Format all dates as 'YYYY-MM-DD'. If only a year or month-year is provided, make a reasonable guess for the day (e.g., the 1st of the month).
9.  **Guardrails**:
    *   Do not invent information that is not present in the resume text (with the exception of the 'About' section if it's missing).
    *   If a specific field like a date cannot be found, return it as an empty string or omit it.
    *   If a section (like Projects) is not present in the resume, return an empty array for it.
    *   Adhere strictly to the JSON schema, including returning exactly 3 responsibilities for each experience item.

Resume Text:
{{{resumeText}}}

Please provide the output in JSON format.
`,
});

const autofillFromResumeFlow = ai.defineFlow(
  {
    name: 'autofillFromResumeFlow',
    inputSchema: AutofillFromResumeInputSchema,
    outputSchema: AutofillFromResumeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
