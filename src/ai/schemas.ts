import { z } from 'zod';

// Schemas for generateAbout flow
export const GenerateAboutInputSchema = z.object({
  targetRoles: z.array(z.string()).describe('A list of target job roles.'),
  strengths: z.array(z.string()).describe('A list of personal or professional strengths.'),
  industries: z.array(z.string()).describe('A list of industries the user is interested in.'),
  achievements: z.array(z.string()).describe('A list of key achievements.'),
  tone: z.string().describe('The desired tone for the content (e.g., professional, friendly, innovative).'),
});
export type GenerateAboutInput = z.infer<typeof GenerateAboutInputSchema>;

export const GenerateAboutOutputSchema = z.object({
  longAbout: z
    .string()
    .describe('An 80-120 word paragraph summarizing the user for a resume.'),
  shortBio: z
    .string()
    .describe('A 1-2 sentence short biography for a resume.'),
});
export type GenerateAboutOutput = z.infer<typeof GenerateAboutOutputSchema>;


// Schemas for rewriteResponsibilities flow
export const RewriteResponsibilitiesInputSchema = z.object({
  rawBullets: z.array(z.string()).describe('A list of raw, user-provided bullet points about their responsibilities.'),
  jobTitle: z.string().describe('The user\'s job title for this role.'),
  company: z.string().describe('The company where the user held this role.'),
  targetRole: z.string().describe('The target role the user is applying for. The rewritten bullets should be tailored to this role.'),
});
export type RewriteResponsibilitiesInput = z.infer<typeof RewriteResponsibilitiesInputSchema>;

export const RewriteResponsibilitiesOutputSchema = z.object({
  bullets: z.array(z.string()).length(3).describe('An array containing exactly 3 rewritten, professional bullet points.'),
});
export type RewriteResponsibilitiesOutput = z.infer<typeof RewriteResponsibilitiesOutputSchema>;


// Schemas for buildProjectFromEvidence flow
export const BuildProjectFromEvidenceInputSchema = z.object({
  projectName: z.string().describe('The name of the project.'),
  role: z.string().describe('The user\'s role in the project (e.g., Lead Developer, UI/UX Designer).'),
  techStack: z.array(z.string()).describe('The technologies used in the project.'),
  evidenceTextOrUrlSummary: z.string().describe('A summary of the project, which could be from a URL or user-provided text.'),
});
export type BuildProjectFromEvidenceInput = z.infer<typeof BuildProjectFromEvidenceInputSchema>;

export const BuildProjectFromEvidenceOutputSchema = z.object({
  summary: z.string().describe('A 1-2 sentence summary of the project.'),
  bullets: z.array(z.string()).length(3).describe('An array of exactly 3 bullet points detailing the project\'s key aspects or achievements.'),
});
export type BuildProjectFromEvidenceOutput = z.infer<typeof BuildProjectFromEvidenceOutputSchema>;
