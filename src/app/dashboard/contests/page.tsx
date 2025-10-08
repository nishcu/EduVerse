
'use client';

import { useState, useEffect } from 'react';
import { ContestCard } from "@/components/contest-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Loader2 } from "lucide-react";
import { getContestsAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

export default function ContestsPage() {
    const [contests, setContests] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        async function fetchContests() {
            const result = await getContestsAction();
            if (result.success) {
                setContests(result.data);
            } else {
                toast({ variant: 'destructive', title: "Error", description: result.error });
            }
            setLoading(false);
        }
        fetchContests();
    }, [toast]);

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Trophy className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold">Contests</h1>
          <p className="text-muted-foreground">
            Test your skills and win amazing prizes.
          </p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <h2 className="font-headline text-3xl font-bold mb-6">Current & Upcoming</h2>
            <div className="space-y-6">
                {loading && <div className="flex justify-center items-center h-48"><Loader2 className="h-8 w-8 animate-spin" /></div>}
                {!loading && contests.length === 0 && <p className="text-muted-foreground">No contests available right now. Check back soon!</p>}
                {!loading && contests.map(contest => (
                    <ContestCard key={contest.id} contest={contest} />
                ))}
            </div>
        </div>
        <div className="lg:col-span-1">
            <Card className="shadow-lg sticky top-8">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">About Contests</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-muted-foreground">
                    <p>Contests on EduVerse Architect run throughout the year, with winners announced at the end of each academic session.</p>
                    <p>Your participation in quizzes, challenges, the Talent Hub, and general community engagement is automatically considered for various awards. No separate entry is needed for most contests!</p>
                    <p>Keep an eye on the leaderboards to track your progress and see how you stack up against your peers. Good luck!</p>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
