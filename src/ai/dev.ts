'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/generate-about-section-content.ts';
import '@/ai/flows/rewrite-about-flow.ts';
import '@/ai/flows/rewrite-responsibilities-flow.ts';
import '@/ai/flows/build-project-from-evidence-flow.ts';
import '@/ai/flows/autofill-from-resume-flow.ts';
