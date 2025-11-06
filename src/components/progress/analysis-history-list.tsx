"use client";

import { useEffect, useState } from "react";
import { useFirestore } from "@/contexts/firestore-context";
import { collection, query, orderBy, onSnapshot, limit, type DocumentData } from "firebase/firestore";
import { AnalysisHistoryCard } from "./analysis-history-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Inbox } from "lucide-react";
import { Button } from "../ui/button";

export function AnalysisHistoryList() {
  const { db } = useFirestore();
  const [analyses, setAnalyses] = useState<DocumentData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!db) {
      setLoading(false);
      return;
    }

    setLoading(true);
    const q = query(
      collection(db, `analyses`),
      orderBy("createdAt", "desc"),
      limit(10)
    );

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const analysesData: DocumentData[] = [];
      querySnapshot.forEach((doc) => {
        analysesData.push({ id: doc.id, ...doc.data() });
      });
      setAnalyses(analysesData);
      setLoading(false);
    }, (error) => {
        console.error("Error fetching analyses:", error);
        setLoading(false);
    });

    return () => unsubscribe();
  }, [db]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(3)].map((_, i) => (
          <Card key={i}>
            <CardHeader>
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent>
                <Skeleton className="h-4 w-full" />
                <Skeleton className="mt-2 h-4 w-3/4" />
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
