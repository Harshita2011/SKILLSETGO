"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { doc, getDoc } from "firebase/firestore";
import { useAuth } from "@/contexts/firebase-auth-context";
import type { SkillGapAnalysisOutput } from "@/ai/flows/skill-gap-analysis";
import { AnalysisResult } from "@/components/analysis/analysis-result";
import { AnalysisSkeleton } from "@/components/analysis/analysis-skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Frown } from "lucide-react";

type AnalysisDocument = SkillGapAnalysisOutput & {
  createdAt: any;
};

export default function ProgressDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { user, db, loading: authLoading } = useAuth();
  const [analysis, setAnalysis] = useState<AnalysisDocument | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id || !user || !db) {
      if (!authLoading) setLoading(false);
      return;
    }

    const fetchAnalysis = async () => {
      setLoading(true);
      setError(null);
      try {
        const docRef = doc(db, `users/${user.uid}/analyses`, id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setAnalysis(docSnap.data() as AnalysisDocument);
        } else {
          setError("Analysis not found.");
        }
      } catch (err) {
        console.error("Error fetching document:", err);
        setError("Failed to load the analysis report.");
      } finally {
        setLoading(false);
      }
    };

    fetchAnalysis();
  }, [id, user, db, authLoading]);

  if (loading || authLoading) {
    return <AnalysisSkeleton />;
  }

  if (error) {
    return (
      <Card className="mx-auto max-w-2xl">
        <CardHeader className="text-center">
          <Frown className="mx-auto h-12 w-12 text-destructive" />
          <CardTitle className="font-headline text-2xl text-destructive">{error}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
          <p className="text-center text-muted-foreground">
            The requested analysis could not be found or you do not have permission to view it.
          </p>
        </CardContent>
      </Card>
    );
  }

  if (!analysis) {
    return null;
  }

  return <AnalysisResult result={analysis} />;
}
