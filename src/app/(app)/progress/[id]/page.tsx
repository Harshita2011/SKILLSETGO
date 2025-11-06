"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import type { SkillGapAnalysisOutput } from "@/ai/flows/skill-gap-analysis";
import { AnalysisResult } from "@/components/analysis/analysis-result";
import { AnalysisSkeleton } from "@/components/analysis/analysis-skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Frown } from "lucide-react";

type AnalysisDocument = SkillGapAnalysisOutput & {
  id: string;
  createdAt: any;
};

export default function ProgressDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [analysis, setAnalysis] = useState<AnalysisDocument | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // This effect runs only on the client side
    if (!id) {
      setLoading(false);
      return;
    }

    try {
      const existingAnalyses: AnalysisDocument[] = JSON.parse(localStorage.getItem('analyses') || '[]');
      const foundAnalysis = existingAnalyses.find(a => a.id === id);

      if (foundAnalysis) {
        setAnalysis(foundAnalysis);
      } else {
        setError("Analysis not found.");
      }
    } catch (err) {
      console.error("Error fetching document from localStorage:", err);
      setError("Failed to load the analysis report.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return <AnalysisSkeleton />;
  }

  if (error) {
    return (
      <Card className="mx-auto max-w-2xl">
        <CardHeader className="text-center">
          <Frown className="mx-auto h-12 w-12 text-destructive" />
          <CardTitle className="font-headline text-2xl text-destructive">{error}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground">
            The requested analysis could not be found or has been removed.
          </p>
        </CardContent>
      </Card>
    );
  }

  if (!analysis) {
     // This can happen if loading is false but analysis is not yet set.
     // Showing a skeleton is appropriate here.
    return <AnalysisSkeleton />;
  }

  return <AnalysisResult result={analysis} />;
}
