import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Target, History } from "lucide-react";

const features = [
  {
    icon: <Zap className="h-8 w-8" />,
    title: "Instant Skill Gap Analysis",
    description: "Leverage the power of the Gemini API to get an immediate, detailed breakdown of where you stand.",
  },
  {
    icon: <Target className="h-8 w-8" />,
    title: "Personalized Learning Paths",
    description: "Receive actionable, step-by-step guidance to acquire the skills you need for your dream job.",
  },
  {
    icon: <History className="h-8 w-8" />,
    title: "Track Your Progress",
    description: "Securely save your analyses and monitor your career development journey over time with Firebase.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="w-full bg-muted py-20 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Core Features
          </h2>
          <p className="mt-4 text-lg text-muted-foreground md:text-xl">
            Everything you need to accelerate your career growth.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                {feature.icon}
              </div>
              <div>
                <h3 className="text-xl font-headline font-bold">{feature.title}</h3>
                <p className="mt-1 text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
