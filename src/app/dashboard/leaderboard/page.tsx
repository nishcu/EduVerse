
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart3, Award, Video, MessageSquare } from 'lucide-react';
import { LeaderboardTable } from '@/components/leaderboard-table';
import { LeaderboardSkeleton } from '@/components/leaderboard-skeleton';

const mockUsers = [
  { id: '1', name: 'Alex', handle: 'alex_learner', avatarId: 'user-avatar', score: 1580 },
  { id: '2', name: 'MusicianMia', handle: 'musician_mia', avatarId: 'user-avatar-3', score: 1420 },
  { id: '3', name: 'Dr. Evelyn Reed', handle: 'evelyn_astro', avatarId: 'user-avatar-1', score: 1350 },
  { id: '4', name: 'Carlos Rivera', handle: 'history_buff', avatarId: 'user-avatar-2', score: 1200 },
  { id: '5', name: 'Mei Lin', handle: 'code_queen', avatarId: 'user-avatar-3', score: 1150 },
];

export default function LeaderboardPage() {
  const [quizMasters, setQuizMasters] = useState([]);
  const [contributors, setContributors] = useState([]);
  const [helpers, setHelpers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching data
    const timer = setTimeout(() => {
      // Create slightly different data for each leaderboard for demonstration
      setQuizMasters(mockUsers.slice().sort((a, b) => b.score - a.score) as any);
      setContributors(mockUsers.slice().sort((a, b) => (b.score - 50) - (a.score - 50)) as any);
      setHelpers(mockUsers.slice().sort((a, b) => (b.score + 50) - (a.score + 50)) as any);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <BarChart3 className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold">Leaderboard</h1>
          <p className="text-muted-foreground">
            See how you stack up against other students in various categories.
          </p>
        </div>
      </div>

      <Tabs defaultValue="quiz-masters" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="quiz-masters">
            <Award className="mr-2 h-4 w-4" />
            Quiz Masters
          </TabsTrigger>
          <TabsTrigger value="top-contributors">
            <Video className="mr-2 h-4 w-4" />
            Top Contributors
          </TabsTrigger>
          <TabsTrigger value="community-helpers">
            <MessageSquare className="mr-2 h-4 w-4" />
            Community Helpers
          </TabsTrigger>
        </TabsList>
        <TabsContent value="quiz-masters" className="mt-6">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline">Quiz Masters</CardTitle>
              <CardDescription>Top performers in quizzes and knowledge challenges.</CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? <LeaderboardSkeleton /> : <LeaderboardTable users={quizMasters} scoreLabel="Quiz Score" />}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="top-contributors" className="mt-6">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline">Top Contributors</CardTitle>
              <CardDescription>Users who have shared the most valuable posts and questions.</CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? <LeaderboardSkeleton /> : <LeaderboardTable users={contributors} scoreLabel="Contribution Pts" />}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="community-helpers" className="mt-6">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline">Community Helpers</CardTitle>
              <CardDescription>Users who have provided the most helpful answers in study rooms.</CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? <LeaderboardSkeleton /> : <LeaderboardTable users={helpers} scoreLabel="Answers Provided" />}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
