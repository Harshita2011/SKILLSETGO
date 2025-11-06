import { AnalysisHistoryList } from "@/components/progress/analysis-history-list";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { History } from "lucide-react";

export default function ProgressPage() {
  return (
    <div className="space-y-8">
       <div className="text-center">
        <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
          Your Progress
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground md:text-xl">
          Review your past analyses and track your career development journey.
        </p>
      </div>
      <AnalysisHistoryList />
    </div>
  );
}
