"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { type DocumentData } from "firebase/firestore";
import { formatDistanceToNow } from "date-fns";
import { ArrowRight } from "lucide-react";

interface AnalysisHistoryCardProps {
  analysis: DocumentData;
}

export function AnalysisHistoryCard({ analysis }: AnalysisHistoryCardProps) {
  const createdAt = analysis.createdAt?.toDate();
  const timeAgo = createdAt ? formatDistanceToNow(createdAt, { addSuffix: true }) : "Just now";

  return (
    <Link href={`/progress/${analysis.id}`} className="group block">
      <Card className="h-full transition-all duration-300 group-hover:border-primary group-hover:shadow-lg group-hover:-translate-y-1">
        <CardHeader>
          <CardTitle className="font-headline text-xl leading-tight">{analysis.jobTitle}</CardTitle>
          <CardDescription>{timeAgo}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between text-sm font-medium text-primary">
            <span>View Details</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
