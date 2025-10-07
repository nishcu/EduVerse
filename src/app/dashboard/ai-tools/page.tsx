
'use client';

import { GenerateTaskForm } from "@/components/generate-task-form";
import { Sparkles, Brain, CheckCircle, Trophy } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const DAILY_SESSION_GAMES = [
  { id: 'focus-taps', name: 'Focus Taps' },
  { id: 'word-ninja', name: 'Word Ninja' },
  { id: 'algebra-challenge', name: 'Algebra Challenge' },
];

function DailySession() {
  const [completedGames, setCompletedGames] = useState<string[]>([]);
  const allGamesCompleted = completedGames.length === DAILY_SESSION_GAMES.length;

  const toggleGameCompletion = (gameId: string) => {
    setCompletedGames(prev => 
      prev.includes(gameId) ? prev.filter(id => id !== gameId) : [...prev, gameId]
    );
  };

  const progress = (completedGames.length / DAILY_SESSION_GAMES.length) * 100;

  if (allGamesCompleted) {
    return (
      <Card className="shadow-lg bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
        <CardContent className="p-6 text-center">
          <Trophy className="h-16 w-16 text-yellow-500 mx-auto mb-4 animate-bounce" />
          <h3 className="font-headline text-2xl font-bold text-green-800 dark:text-green-300">Daily Session Complete!</h3>
          <p className="text-muted-foreground mt-2">Excellent work! You've earned 50 bonus points. Come back tomorrow for a new set of challenges.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Your Daily Session</CardTitle>
        <p className="text-muted-foreground">Complete these {DAILY_SESSION_GAMES.length} games to sharpen your mind and earn bonus points!</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
            <div className="flex justify-between items-center text-sm text-muted-foreground">
                <span>Progress</span>
                <span>{completedGames.length} / {DAILY_SESSION_GAMES.length} Completed</span>
            </div>
            <Progress value={progress} />
        </div>
        <div className="space-y-3">
          {DAILY_SESSION_GAMES.map(game => {
            const isCompleted = completedGames.includes(game.id);
            return (
              <Button
                key={game.id}
                variant={isCompleted ? "secondary" : "outline"}
                className="w-full justify-start text-left h-auto py-3"
                onClick={() => toggleGameCompletion(game.id)}
              >
                <div className="flex items-center justify-between w-full">
                    <span className="font-medium">{game.name}</span>
                    {isCompleted && <CheckCircle className="h-5 w-5 text-green-500" />}
                </div>
              </Button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

export default function AiToolsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Sparkles className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold">Brain Lab</h1>
          <p className="text-muted-foreground">
            Your center for AI-powered learning and daily mental workouts.
          </p>
        </div>
      </div>

      <Tabs defaultValue="ai-generator" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
          <TabsTrigger value="ai-generator">
            <Sparkles className="mr-2 h-4 w-4" />
            AI Task Generator
          </TabsTrigger>
          <TabsTrigger value="daily-session">
            <Brain className="mr-2 h-4 w-4" />
            Daily Session
          </TabsTrigger>
        </TabsList>
        <TabsContent value="ai-generator" className="mt-6">
          <GenerateTaskForm />
        </TabsContent>
        <TabsContent value="daily-session" className="mt-6">
            <div className="max-w-2xl mx-auto">
                <DailySession />
            </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
