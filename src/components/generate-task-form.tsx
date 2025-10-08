
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { generateTaskAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Sparkles } from "lucide-react";
import type { GenerateCreativeTasksOutput } from "@/ai/flows/generate-creative-tasks";

const formSchema = z.object({
  topic: z.string().min(3, "Topic must be at least 3 characters."),
  taskType: z.string().min(3, "Task type is required."),
  gradeLevel: z.string().min(1, "Grade level is required."),
  educationalAssets: z.string().optional(),
});

export function GenerateTaskForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GenerateCreativeTasksOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: "",
      taskType: "Writing Prompt",
      gradeLevel: "Middle School",
      educationalAssets: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    setError(null);

    const response = await generateTaskAction(values);

    if (response.success) {
      setResult(response.data);
    } else {
      setError(response.error);
    }
    setIsLoading(false);
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card className="shadow-lg">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">AI Task Generator</CardTitle>
              <CardDescription>
                Use AI to generate creative and educational tasks on any topic. Using this tool may consume "AI Task" credits based on your subscription plan.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="topic"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Topic</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., The American Revolution" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                 <FormField
                  control={form.control}
                  name="taskType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Task Type</FormLabel>
                       <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a task type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Writing Prompt">Writing Prompt</SelectItem>
                          <SelectItem value="Art Project">Art Project</SelectItem>
                          <SelectItem value="Science Experiment">Science Experiment</SelectItem>
                          <SelectItem value="Debate Topic">Debate Topic</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="gradeLevel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Grade Level</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a grade level" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Elementary School">Elementary School</SelectItem>
                          <SelectItem value="Middle School">Middle School</SelectItem>
                          <SelectItem value="High School">High School</SelectItem>
                          <SelectItem value="University">University</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="educationalAssets"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Available Educational Assets (Optional)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Access to online encyclopedia, markers, cardboard" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                Generate Task
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Generated Task</CardTitle>
          <CardDescription>Your AI-powered creative task will appear here.</CardDescription>
        </CardHeader>
        <CardContent className="min-h-[300px]">
          {isLoading && (
            <div className="flex h-full items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}
          {error && <p className="text-destructive">{error}</p>}
          {result && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-primary">{result.taskTitle}</h3>
              <p>{result.taskDescription}</p>
              <div>
                <h4 className="font-semibold">Instructions:</h4>
                <p className="whitespace-pre-wrap text-sm">{result.instructions}</p>
              </div>
              {result.materials && (
                <div>
                  <h4 className="font-semibold">Materials:</h4>
                  <p className="text-sm">{result.materials}</p>
                </div>
              )}
              <div>
                <h4 className="font-semibold">Expected Outcome:</h4>
                <p className="text-sm">{result.expectedOutcome}</p>
              </div>
            </div>
          )}
          {!isLoading && !result && !error && (
            <div className="flex h-full items-center justify-center text-center text-muted-foreground">
              <p>Your generated task will be displayed here once you submit the form.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

    