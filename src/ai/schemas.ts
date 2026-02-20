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


// Schemas for rewriteAbout flow
export const RewriteAboutInputSchema = z.object({
  shortBio: z.string().describe('The current short bio text.'),
  longAbout: z.string().describe('The current "About Me" paragraph text.'),
  tone: z.string().describe('The desired tone for the rewritten content (e.g., professional, friendly, innovative).'),
  instructions: z.string().optional().describe('Specific instructions for the AI, e.g., "make it more concise" or "emphasize my project management experience".'),
});
export type RewriteAboutInput = z.infer<typeof RewriteAboutInputSchema>;

export const RewriteAboutOutputSchema = GenerateAboutOutputSchema;
export type RewriteAboutOutput = GenerateAboutOutput;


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


// Schemas for autofillFromResume flow
export const AutofillFromResumeInputSchema = z.object({
  resumeText: z.string().describe("The full text content of a user's resume."),
});
export type AutofillFromResumeInput = z.infer<typeof AutofillFromResumeInputSchema>;

const AutofillBasicsSchema = z.object({
  name: z.string().optional().describe('The full name of the person.'),
  email: z.string().email().optional().describe('The email address.'),
  phone: z.string().optional().describe('The phone number.'),
  location: z.string().optional().describe('The city and state, e.g., "San Francisco, CA".'),
  website: z.string().url().optional().describe('A personal website or portfolio URL.'),
  headline: z.string().optional().describe('A professional headline or title.'),
});

const AutofillAboutSchema = z.object({
  shortBio: z.string().optional().describe('A 1-2 sentence short biography.'),
  longAbout: z.string().optional().describe('A longer "About Me" paragraph (80-120 words).'),
});

const AutofillExperienceSchema = z.object({
  role: z.string().describe('The job title or role.'),
  company: z.string().describe('The name of the company.'),
  startDate: z.string().optional().describe('The start date of the employment, in YYYY-MM-DD format.'),
  endDate: z.string().optional().describe('The end date of the employment, in YYYY-MM-DD format. If current, use a recent date or "Present".'),
  responsibilities: z.array(z.string()).length(3).describe('An array of exactly 3 bullet points summarizing key responsibilities and achievements.'),
});

const AutofillEducationSchema = z.object({
    institution: z.string().describe('The name of the educational institution.'),
    degree: z.string().describe('The degree obtained, e.g., "B.S. in Computer Science".'),
    startDate: z.string().optional().describe('The start date of the education, in YYYY-MM-DD format.'),
    endDate: z.string().optional().describe('The end date of the education, in YYYY-MM-DD format.'),
});

const AutofillProjectSchema = z.object({
    title: z.string().describe('The name of the project.'),
    description: z.string().describe('A detailed description of the project, including a summary and 3 bullet points.'),
    evidence: z.array(z.object({
        type: z.literal('url'),
        value: z.string().url(),
    })).optional().describe('A list of URLs related to the project, like a GitHub repo or live demo.'),
});

export const AutofillFromResumeOutputSchema = z.object({
  basics: AutofillBasicsSchema.optional(),
  about: AutofillAboutSchema.optional(),
  experience: z.array(AutofillExperienceSchema).optional().describe('A list of professional experiences.'),
  education: z.array(AutofillEducationSchema).optional().describe('A list of educational qualifications.'),
  projects: z.array(AutofillProjectSchema).optional().describe('A list of projects.'),
});
export type AutofillFromResumeOutput = z.infer<typeof AutofillFromResumeOutputSchema>;
