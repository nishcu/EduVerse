
'use client';

import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, CheckCircle, Trophy } from 'lucide-react';
import Link from 'next/link';
import { questRegions, BRAIN_QUEST_STORAGE_KEY } from '../page';

export default function QuestPage() {
  const params = useParams();
  const router = useRouter();
  const questId = params.questId as string;
  const quest = questRegions.find(q => q.id === questId);

  const handleCompleteQuest = () => {
    const savedProgress = localStorage.getItem(BRAIN_QUEST_STORAGE_KEY);
    const progress = savedProgress ? JSON.parse(savedProgress) : [];
    if (!progress.includes(questId)) {
        const newProgress = [...progress, questId];
        localStorage.setItem(BRAIN_QUEST_STORAGE_KEY, JSON.stringify(newProgress));
    }
    router.push('/dashboard/brain-quest');
  };

  if (!quest) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold">Quest not found!</h2>
        <Button asChild className="mt-4">
          <Link href="/dashboard/brain-quest">Go Back</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Button asChild variant="outline" size="icon">
          <Link href="/dashboard/brain-quest">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="font-headline text-4xl font-bold">{quest.name}</h1>
          <p className="text-muted-foreground">
            Complete the challenges below to conquer this region.
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Challenge: The Main Event</CardTitle>
          <CardDescription>This is where the main challenge or quiz for the "{quest.name}" quest would be displayed.
          </CardDescription>
        </CardHeader>
        <CardContent>
           <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-64 bg-secondary rounded-lg">
            <Trophy className="h-12 w-12 text-yellow-500 mb-4" />
            <p className="text-lg font-semibold">Quest Content Coming Soon!</p>
            <p>Imagine an interactive quiz, a puzzle, or a set of questions right here.</p>
          </div>
        </CardContent>
      </Card>
      
      <div className="flex justify-end">
        <Button onClick={handleCompleteQuest} size="lg">
            <CheckCircle className="mr-2 h-4 w-4" />
            Mark as Complete & Return
        </Button>
      </div>
    </div>
  );
}
