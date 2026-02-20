'use server';

import { generateAbout } from '@/ai/flows/generate-about-section-content';
import { rewriteAbout } from '@/ai/flows/rewrite-about-flow';
import { rewriteResponsibilities } from '@/ai/flows/rewrite-responsibilities-flow';
import { buildProjectFromEvidence } from '@/ai/flows/build-project-from-evidence-flow';
import { autofillFromResume } from '@/ai/flows/autofill-from-resume-flow';
import type {
  GenerateAboutInput,
  GenerateAboutOutput,
  RewriteAboutInput,
  RewriteAboutOutput,
  RewriteResponsibilitiesInput,
  RewriteResponsibilitiesOutput,
  BuildProjectFromEvidenceInput,
  BuildProjectFromEvidenceOutput,
  AutofillFromResumeInput,
  AutofillFromResumeOutput,
} from '@/ai/schemas';


export async function generateAboutAction(
  input: GenerateAboutInput
): Promise<{ success: boolean; data?: GenerateAboutOutput; error?: string }> {
  try {
    const output = await generateAbout(input);
    return { success: true, data: output };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to generate content.';
    return { success: false, error: errorMessage };
  }
}

export async function rewriteAboutAction(
  input: RewriteAboutInput
): Promise<{ success: boolean; data?: RewriteAboutOutput; error?: string }> {
  try {
    const output = await rewriteAbout(input);
    return { success: true, data: output };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to rewrite content.';
    return { success: false, error: errorMessage };
  }
}

export async function rewriteResponsibilitiesAction(
  input: RewriteResponsibilitiesInput
): Promise<{ success: boolean; data?: RewriteResponsibilitiesOutput; error?: string }> {
  try {
    const output = await rewriteResponsibilities(input);
    return { success: true, data: output };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to rewrite responsibilities.';
    return { success: false, error: errorMessage };
  }
}

export async function buildProjectAction(
  input: BuildProjectFromEvidenceInput
): Promise<{ success: boolean; data?: BuildProjectFromEvidenceOutput; error?: string }> {
  try {
    const output = await buildProjectFromEvidence(input);
    return { success: true, data: output };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to generate project summary.';
    return { success: false, error: errorMessage };
  }
}

export async function autofillFromResumeAction(
  input: AutofillFromResumeInput
): Promise<{ success: boolean; data?: AutofillFromResumeOutput; error?: string }> {
  try {
    const output = await autofillFromResume(input);
    return { success: true, data: output };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to autofill from resume.';
    return { success: false, error: errorMessage };
  }
}
