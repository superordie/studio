'use server';

import { generateAboutSectionContent } from '@/ai/flows/generate-about-section-content';
import type { GenerateAboutSectionContentInput } from '@/ai/flows/generate-about-section-content';

export async function generateAboutAction(
  input: GenerateAboutSectionContentInput
) {
  try {
    const output = await generateAboutSectionContent(input);
    return { success: true, data: output };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to generate content.' };
  }
}
