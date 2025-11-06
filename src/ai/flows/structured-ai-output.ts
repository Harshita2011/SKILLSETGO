'use server';

/**
 * @fileOverview This file defines a Genkit flow for performing a structured AI analysis of resume text against a job description.
 *
 * - analyzeSkills - A function that triggers the skill analysis flow.
 * - AnalyzeSkillsInput - The input type for the analyzeSkills function, containing resumeText and jobDescription.
 * - AnalyzeSkillsOutput - The output type for the analyzeSkills function, detailing job title, skills, gaps, and a learning path.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSkillsInputSchema = z.object({
  resumeText: z.string().describe('The text content of the user\'s resume.'),
  jobDescription: z.string().describe('The text content of the job description.'),
});
export type AnalyzeSkillsInput = z.infer<typeof AnalyzeSkillsInputSchema>;

const SkillProficiencyEnum = z.enum(['Basic', 'Intermediate', 'Expert']);
const SkillLevelEnum = z.enum(['Required', 'Recommended', 'Preferred']);

const AnalyzeSkillsOutputSchema = z.object({
  jobTitle: z.string().describe('The title of the job from the job description.'),
  userSkills: z
    .array(
      z.object({
        skill: z.string().describe('A skill the user possesses.'),
        proficiency: SkillProficiencyEnum.describe('The user\'s proficiency level in the skill.'),
      })
    )
    .describe('Skills extracted from the resume with proficiency levels.'),
  requiredSkills:
    z
      .array(
        z.object({
          skill: z.string().describe('A skill required for the job.'),
          level: SkillLevelEnum.describe('The importance level of the skill for the job.'),
        })
      )
      .describe('Skills required for the job with importance levels.'),
  gapSkills: z.array(z.string()).describe('Skills missing or weak in the user\'s resume compared to the job requirements.'),
  learningPath:
    z
      .array(z.string().describe('A concise, actionable step in a learning path to address the skill gaps.'))
      .min(3)
      .max(5)
      .describe('A recommended learning path to acquire the missing skills.'),
});
export type AnalyzeSkillsOutput = z.infer<typeof AnalyzeSkillsOutputSchema>;

const selectSkillsTool = ai.defineTool({
  name: 'selectSkills',
  description: 'Selects relevant skills from a document based on a query.',
  inputSchema: z.object({
    document: z.string().describe('The document to select skills from.'),
    query: z.string().describe('The query to use to select skills.'),
  }),
  outputSchema: z.array(z.string()),
}, async (input) => {
  // Mock implementation of skill selection.  In a real application, this would use an embedding model.
  const skills = input.document.split(',').map(s => s.trim());
  const queryTerms = input.query.split(' ').map(s => s.trim().toLowerCase());
  return skills.filter(skill => queryTerms.some(term => skill.toLowerCase().includes(term)));
});

const analyzeSkillsPrompt = ai.definePrompt({
  name: 'analyzeSkillsPrompt',
  input: {schema: AnalyzeSkillsInputSchema},
  output: {schema: AnalyzeSkillsOutputSchema},
  tools: [selectSkillsTool],
  prompt: `You are an Expert Career Development Coach.

  Analyze the following resume text and job description to identify skill gaps and suggest a learning path.

  First, here are the skills extracted from the job description:
  {{#each (await selectSkillsTool document=jobDescription query="skills")}}
  - {{this}}
  {{/each}}

  Resume Text: {{{resumeText}}}
  Job Description: {{{jobDescription}}}

  Based on your analysis, provide the following information in a JSON format:

  - jobTitle: The title of the job from the job description.
  - userSkills: Skills extracted from the resume with proficiency levels (Basic, Intermediate, Expert).
  - requiredSkills: Skills required for the job with importance levels (Required, Recommended, Preferred).
  - gapSkills: Skills missing or weak in the user's resume compared to the job requirements.
  - learningPath: A recommended learning path with 3-5 concise, actionable steps to acquire the missing skills.

  Ensure the output is a single, valid JSON object that conforms to the schema.`,  
});

const analyzeSkillsFlow = ai.defineFlow(
  {
    name: 'analyzeSkillsFlow',
    inputSchema: AnalyzeSkillsInputSchema,
    outputSchema: AnalyzeSkillsOutputSchema,
  },
  async input => {
    const {output} = await analyzeSkillsPrompt(input);
    return output!;
  }
);

export async function analyzeSkills(input: AnalyzeSkillsInput): Promise<AnalyzeSkillsOutput> {
  return analyzeSkillsFlow(input);
}
