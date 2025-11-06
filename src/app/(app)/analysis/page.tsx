"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/firebase-auth-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AnalysisForm } from "@/components/analysis/analysis-form";
import { AnalysisResult } from "@/components/analysis/analysis-result";
import { AnalysisSkeleton } from "@/components/analysis/analysis-skeleton";
import type { SkillGapAnalysisOutput } from "@/ai/flows/skill-gap-analysis";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { Frown } from "lucide-react";

export default function AnalysisPage() {
  const { user, loading: authLoading, login, db } = useAuth();
  const { toast } = useToast();
  const [analysisResult, setAnalysisResult] = useState<SkillGapAnalysisOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalysis = async (resumeText: string, jobDescription: string) => {
    if (!user || !db) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to perform an analysis.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    setAnalysisResult(null);
    setError(null);

    const { performAnalysis } = await import("@/app/actions");
    const result = await performAnalysis({ resumeText, jobDescription });

    if (result.success && result.data) {
      setAnalysisResult(result.data);
      try {
        const docRef = await addDoc(collection(db, `users/${user.uid}/analyses`), {
          ...result.data,
          createdAt: serverTimestamp(),
        });
        toast({
          title: "Analysis Complete",
          description: "Your skill gap analysis has been saved to your progress.",
        });
      } catch (e) {
        console.error("Error saving analysis to Firestore:", e);
        toast({
          title: "Save Failed",
          description: "Could not save your analysis. Please try again.",
          variant: "destructive",
        });
      }
    } else {
      setError(result.error || "An unexpected error occurred.");
    }
    setLoading(false);
  };

  if (authLoading) {
    return <AnalysisSkeleton />;
  }

  if (!user) {
    return (
      <Card className="mx-auto max-w-2xl">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-2xl">Access Your Dashboard</CardTitle>
          <CardDescription>Sign in to unlock AI-powered career tools.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
          <p className="text-muted-foreground">Please sign in to continue.</p>
          <Button onClick={login} disabled={authLoading}>
            {authLoading ? "Signing In..." : "Sign In"}
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (loading) {
    return <AnalysisSkeleton />;
  }

  if (error) {
    return (
       <Card className="mx-auto max-w-2xl">
        <CardHeader className="text-center">
          <Frown className="mx-auto h-12 w-12 text-destructive" />
          <CardTitle className="font-headline text-2xl text-destructive">Analysis Failed</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
          <p className="text-center text-muted-foreground">{error}</p>
          <Button onClick={() => setError(null)}>Try Again</Button>
        </CardContent>
      </Card>
    );
  }

  if (analysisResult) {
    return (
      <div>
        <AnalysisResult result={analysisResult} />
        <div className="mt-8 flex justify-center">
          <Button onClick={() => setAnalysisResult(null)}>
            Start New Analysis
          </Button>
        </div>
      </div>
    );
  }

  return <AnalysisForm onAnalyze={handleAnalysis} />;
}
