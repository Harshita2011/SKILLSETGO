import { CheckCircle2 } from "lucide-react";

interface LearningPathProps {
  steps: string[];
}

export function LearningPath({ steps }: LearningPathProps) {
  return (
    <div className="space-y-4">
      {steps.map((step, index) => (
        <div key={index} className="flex items-start gap-4">
          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <span className="font-bold">{index + 1}</span>
          </div>
          <p className="flex-1 pt-1 text-base text-foreground">{step}</p>
        </div>
      ))}
    </div>
  );
}
