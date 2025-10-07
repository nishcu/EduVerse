'use client';

import { BookOpen } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function MyClassesPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <BookOpen className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold">My Classes</h1>
          <p className="text-muted-foreground">
            Your personal space for all enrolled courses and learning materials.
          </p>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Coming Soon!</CardTitle>
          <CardDescription>The "My Classes" feature is currently under construction.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-64">
            <p className="text-lg">This section will soon be filled with your enrolled courses, lesson plans, and progress tracking.</p>
            <p>Stay tuned!</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
