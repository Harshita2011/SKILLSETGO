import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ClipboardPaste, Bot, LineChart } from "lucide-react";

const steps = [
  {
    icon: <ClipboardPaste className="h-10 w-10 text-primary" />,
    title: "1. Provide Your Data",
    description: "Simply paste your resume and the job description of your target role into our secure platform.",
  },
  {
    icon: <Bot className="h-10 w-10 text-primary" />,
    title: "2. Get AI-Powered Analysis",
    description: "Our advanced AI analyzes your skills against the job's requirements, instantly identifying gaps and strengths.",
  },
  {
    icon: <LineChart className="h-10 w-10 text-primary" />,
    title: "3. Follow Your Learning Path",
    description: "Receive a custom-tailored learning plan to bridge your skill gaps and track your progress over time.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="w-full bg-background py-20 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            How It Works
          </h2>
          <p className="mt-4 text-lg text-muted-foreground md:text-xl">
            Achieve your career goals in three simple steps.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <Card key={index} className="flex flex-col items-center text-center shadow-lg transition-transform duration-300 hover:-translate-y-2">
              <CardHeader>
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-secondary">
                  {step.icon}
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="mb-2 text-xl font-headline">{step.title}</CardTitle>
                <p className="text-muted-foreground">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
