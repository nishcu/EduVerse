import { GenerateTaskForm } from "@/components/generate-task-form";
import { Sparkles } from "lucide-react";

export default function AiToolsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Sparkles className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold">Brain Lab</h1>
          <p className="text-muted-foreground">
            Generate original creative tasks with the power of AI.
          </p>
        </div>
      </div>
      <GenerateTaskForm />
    </div>
  );
}
