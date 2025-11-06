"use server";

import { skillGapAnalysis, type SkillGapAnalysisInput, type SkillGapAnalysisOutput } from "@/ai/flows/skill-gap-analysis";

export async function performAnalysis(
  data: SkillGapAnalysisInput
): Promise<{ success: boolean; data?: SkillGapAnalysisOutput; error?: string }> {
  try {
    const result = await skillGapAnalysis({
      resumeText: data.resumeText,
      jobDescription: data.jobDescription,
    });
    return { success: true, data: result };
  } catch (error) {
    console.error("Error in performAnalysis server action:", error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred during analysis.";
    return { success: false, error: errorMessage };
  }
}
