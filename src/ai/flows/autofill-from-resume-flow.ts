'use server';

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
  prompt: `You are an expert resume parser. Your task is to analyze the provided resume text and extract the information into a structured JSON format.

Follow these rules strictly:
1.  **Extract Information**: Pull out the user's basic contact information, a professional summary (about section), work experience, education, and any projects.
2.  **Dates**: Format dates as YYYY-MM-DD if possible. If a position is current, use the string "Present" for the end date.
3.  **Responsibilities**: For each job, extract the key responsibilities as an array of strings. Do not invent information. The number of responsibilities should match what is in the resume.
4.  **Projects**: If projects are listed, extract their title and a description.
5.  **Empty Fields**: If a piece of information is not present in the resume, the corresponding field in the JSON should be omitted or set to an empty string/array. Do not guess or invent data.
6.  **Output**: Your entire response MUST be only the JSON object that conforms to the output schema. Do not include any explanatory text, markdown, or any other characters before or after the JSON.

Resume Text:
{{{resumeText}}}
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
