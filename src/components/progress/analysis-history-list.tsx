"use client";

import { useEffect, useState } from "react";
import { AnalysisHistoryCard } from "./analysis-history-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Inbox } from "lucide-react";

type Analysis = {
  id: string;
  jobTitle: string;
  createdAt: string;
};

export function AnalysisHistoryList() {
  const [analyses, setAnalyses] = useState<Analysis[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // We are setting loading to true by default, and then fetching.
    // This is correct. The issue might be in how it's used.
    try {
      const analysesData = JSON.parse(localStorage.getItem('analyses') || '[]');
      setAnalyses(analysesData);
    } catch (error) {
      console.error("Error fetching analyses from localStorage:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[...Array(3)].map((_, i) => (
          <Card key={i}>
            <CardHeader>
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent>
                <Skeleton className="h-5 w-24" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }
  
  if (analyses.length === 0) {
    return (
        <Card className="mx-auto max-w-2xl mt-8 text-center">
        <CardHeader>
            <Inbox className="mx-auto h-12 w-12 text-muted-foreground" />
          <CardTitle className="font-headline text-2xl">No Analyses Yet</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Perform your first skill gap analysis to see your progress here.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {analyses.map((analysis) => (
        <AnalysisHistoryCard key={analysis.id} analysis={analysis} />
      ))}
    </div>
  );
}
