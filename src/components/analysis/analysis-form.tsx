"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot } from "lucide-react";

const formSchema = z.object({
  resumeText: z.string().min(100, {
    message: "Resume must be at least 100 characters.",
  }),
  jobDescription: z.string().min(100, {
    message: "Job description must be at least 100 characters.",
  }),
});

interface AnalysisFormProps {
  onAnalyze: (resumeText: string, jobDescription: string) => void;
}

export function AnalysisForm({ onAnalyze }: AnalysisFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      resumeText: "",
      jobDescription: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    onAnalyze(values.resumeText, values.jobDescription);
  }

  return (
    <Card className="mx-auto max-w-4xl">
      <CardHeader>
        <CardTitle className="font-headline text-3xl">Analyze Your Fit</CardTitle>
        <CardDescription>
          Paste your resume and a job description to discover your skill gaps and strengths.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="resumeText"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-lg">Your Resume</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Paste your full resume text here..."
                      className="min-h-[200px] resize-y"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    For best results, include all relevant experience and skills.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="jobDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-lg">Job Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Paste the full job description here..."
                      className="min-h-[200px] resize-y"
                      {...field}
                    />
                  </FormControl>
                   <FormDescription>
                    The more detailed the description, the better the analysis.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" size="lg" className="w-full" disabled={form.formState.isSubmitting}>
                <Bot className="mr-2 h-5 w-5" />
                Analyze Now
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
