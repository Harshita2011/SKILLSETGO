import type { SkillGapAnalysisOutput } from "@/ai/flows/skill-gap-analysis";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Briefcase, GitMerge, GraduationCap, Target } from "lucide-react";
import { SkillsList } from "./skills-list";
import { LearningPath } from "./learning-path";
import { Progress } from "@/components/ui/progress";

interface AnalysisResultProps {
  result: SkillGapAnalysisOutput;
}

export function AnalysisResult({ result }: AnalysisResultProps) {
  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      <div className="text-center">
        <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
          Analysis for: <span className="text-primary">{result.jobTitle}</span>
        </h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline text-2xl">
            <Target className="h-6 w-6 text-primary" />
            Role Fit Recommendation
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="relative h-24 w-24">
              <svg className="h-full w-full" viewBox="0 0 36 36">
                <path
                  className="stroke-muted"
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  strokeWidth="4"
                />
                <path
                  className="stroke-primary"
                  strokeDasharray={`${result.fitScore}, 100`}
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-foreground">{result.fitScore}%</span>
              </div>
            </div>
            <p className="flex-1 text-muted-foreground">{result.fitSummary}</p>
          </div>
        </CardContent>
      </Card>


      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline text-2xl">
              <User className="h-6 w-6 text-primary" />
              Your Skills
            </CardTitle>
          </CardHeader>
          <CardContent>
            <SkillsList skills={result.userSkills} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline text-2xl">
              <Briefcase className="h-6 w-6 text-primary" />
              Required Skills
            </CardTitle>
          </CardHeader>
          <CardContent>
            <SkillsList skills={result.requiredSkills} />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline text-2xl">
            <GitMerge className="h-6 w-6 text-primary" />
            Your Skill Gaps
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          {result.gapSkills.map((skill, index) => (
            <Badge key={index} variant="secondary" className="px-4 py-2 text-base">
              {skill}
            </Badge>
          ))}
          {result.gapSkills.length === 0 && (
            <p className="text-muted-foreground">
              Great news! No significant skill gaps were identified. You're a strong match!
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline text-2xl">
            <GraduationCap className="h-6 w-6 text-primary" />
            Personalized Learning Path
          </CardTitle>
        </CardHeader>
        <CardContent>
          <LearningPath steps={result.learningPath} />
        </CardContent>
      </Card>
    </div>
  );
}
