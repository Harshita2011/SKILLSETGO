'use server';

/**
 * @fileOverview This file implements the Genkit flow for performing a skill gap analysis.
 *
 * It takes a resume and job description as input, uses the Gemini API to identify skill gaps,
 * and returns a structured JSON object containing the analysis results.
 *
 * - skillGapAnalysis - The main function to perform the skill gap analysis.
 * - SkillGapAnalysisInput - The input type for the skillGapAnalysis function.
 * - SkillGapAnalysisOutput - The output type for the skillGapAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema
const SkillGapAnalysisInputSchema = z.object({
  resumeText: z.string().describe('The text content of the user\'s resume.'),
  jobDescription: z.string().describe('The text content of the job description.'),
});
export type SkillGapAnalysisInput = z.infer<typeof SkillGapAnalysisInputSchema>;

// Define the output schema
const SkillGapAnalysisOutputSchema = z.object({
  jobTitle: z.string().describe('The title of the job from the job description.'),
  fitScore: z.number().int().min(0).max(100).describe('The user\'s fit for the role as a percentage from 0 to 100.'),
  fitSummary: z.string().describe('A concise, one or two-sentence summary of why the user is or is not a good fit for the role.'),
  userSkills: z.array(
    z.object({
      skill: z.string().describe('A skill the user possesses.'),
      proficiency: z
        .enum(['Basic', 'Intermediate', 'Expert'])
        .describe('The user\'s proficiency level in the skill.'),
    })
  ).describe('A list of skills the user possesses and their proficiency level.'),
  requiredSkills: z.array(
    z.object({
      skill: z.string().describe('A skill required for the job.'),
      level: z
        .enum(['Required', 'Recommended', 'Preferred'])
        .describe('The importance level of the skill for the job.'),
    })
  ).describe('A list of skills required for the job and their importance level.'),
  gapSkills: z.array(z.string()).describe('A list of skills missing or weak in the user\'s resume compared to the job requirements.'),
  learningPath: z.array(z.string()).describe('A list of concise, actionable, beginner-friendly steps to learn the missing skills.'),
});
export type SkillGapAnalysisOutput = z.infer<typeof SkillGapAnalysisOutputSchema>;

// Define the prompt
const skillGapAnalysisPrompt = ai.definePrompt({
  name: 'skillGapAnalysisPrompt',
  input: {schema: SkillGapAnalysisInputSchema},
  output: {schema: SkillGapAnalysisOutputSchema},
  prompt: `You are an Expert Career Development Coach.

  Analyze the following resume and job description to identify skill gaps and suggest a learning path for the user.

  Resume:
  {{resumeText}}

  Job Description:
  {{jobDescription}}

  Return a single JSON object containing:
  - jobTitle (string)
  - fitScore (integer, 0-100), representing the percentage match for the role.
  - fitSummary (string, 1-2 sentences) explaining the fit.
  - userSkills (array of objects with skill and proficiency enum: Basic/Intermediate/Expert)
  - requiredSkills (array of objects with skill and level enum: Required/Recommended/Preferred)
  - gapSkills (array of strings for missing/weak skills)
  - learningPath (array of 3-5 concise, actionable, beginner-friendly steps)

  Make sure the JSON is parsable.
  `,
});

// Define the flow
const skillGapAnalysisFlow = ai.defineFlow(
  {
    name: 'skillGapAnalysisFlow',
    inputSchema: SkillGapAnalysisInputSchema,
    outputSchema: SkillGapAnalysisOutputSchema,
  },
  async input => {
    const {output} = await skillGapAnalysisPrompt(input);
    return output!;
  }
);

/**
 * Analyzes a resume against a job description to identify skill gaps and suggest a learning path.
 * @param input The input containing the resume and job description.
 * @returns A promise resolving to the skill gap analysis output.
 */
export async function skillGapAnalysis(input: SkillGapAnalysisInput): Promise<SkillGapAnalysisOutput> {
  return skillGapAnalysisFlow(input);
}
