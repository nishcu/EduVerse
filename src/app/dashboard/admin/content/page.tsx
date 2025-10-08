
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Book } from "lucide-react";

export default function ContentModerationPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Book className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold">Content Moderation</h1>
          <p className="text-muted-foreground">
            Review reported content to maintain a safe community.
          </p>
        </div>
      </div>
      <Card>
        <CardHeader>
            <CardTitle>Reported Content Queue</CardTitle>
            <CardDescription>This is where reported posts, comments, and talent hub entries will appear for review.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex items-center justify-center h-48 border-2 border-dashed rounded-lg">
                <p className="text-muted-foreground">The content moderation queue is currently empty.</p>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
