
'use client';

import { GenerateTaskForm } from "@/components/generate-task-form";
import { Sparkles, Brain, CheckCircle, Trophy, Gamepad2, ALargeSmall, Hash } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { FocusTapsGame } from "@/components/games/focus-taps-game";
import { WordShuffleGame } from "@/components/games/word-shuffle-game";
import { MathQuizGame } from "@/components/games/math-quiz-game";
import type { Game } from "@/components/games/game-card";
import { useToast } from "@/hooks/use-toast";
import { awardDailySessionPointsAction } from "@/app/actions";

const DAILY_SESSION_GAMES: Game[] = [
  { 
    id: 'focus-taps', 
    title: 'Focus Taps', 
    description: 'Click the target as fast as you can to improve focus.',
    icon: Gamepad2, 
    component: <FocusTapsGame />,
  },
  { 
    id: 'word-shuffle', 
    title: 'Word Shuffle', 
    description: 'Unscramble the letters to find the hidden word.',
    icon: ALargeSmall,
    component: <WordShuffleGame />,
  },
  { 
    id: 'math-quiz', 
    title: 'Math Quiz', 
    description: 'Solve math problems against the clock.',
    icon: Hash,
    component: <MathQuizGame />,
  },
];

function DailySession() {
  const [completedGames, setCompletedGames] = useState<string[]>([]);
  const [activeGame, setActiveGame] = useState<Game | null>(null);
  const [sessionCompleted, setSessionCompleted] = useState(false);
  const { toast } = useToast();
  
  const allGamesCompleted = completedGames.length === DAILY_SESSION_GAMES.length;

  useEffect(() => {
    if (allGamesCompleted && !sessionCompleted) {
        const awardPoints = async () => {
            const result = await awardDailySessionPointsAction();
            if (result.success) {
                toast({
                    title: "Daily Session Complete!",
                    description: `Excellent work! You've earned ${result.pointsAwarded} bonus points. Come back tomorrow for a new set of challenges.`,
                });
                setSessionCompleted(true);
            } else {
                 toast({
                    variant: "destructive",
                    title: "Could not award points",
                    description: result.error,
                });
            }
        };
        awardPoints();
    }
  }, [allGamesCompleted, sessionCompleted, toast]);

  const handlePlayGame = (game: Game) => {
    setActiveGame(game);
  };
  
  const handleGameComplete = (gameId: string) => {
    if(!completedGames.includes(gameId)) {
        setCompletedGames(prev => [...prev, gameId]);
    }
     setActiveGame(null);
  }

  const progress = (completedGames.length / DAILY_SESSION_GAMES.length) * 100;

  if (sessionCompleted) {
    return (
      <Card className="shadow-lg bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
        <CardContent className="p-6 text-center">
          <Trophy className="h-16 w-16 text-yellow-500 mx-auto mb-4 animate-bounce" />
          <h3 className="font-headline text-2xl font-bold text-green-800 dark:text-green-300">Daily Session Complete!</h3>
          <p className="text-muted-foreground mt-2">You've earned your bonus for today. Come back tomorrow for a new set of challenges.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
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
                  onClick={() => handlePlayGame(game)}
                  disabled={isCompleted}
                >
                  <div className="flex items-center justify-between w-full">
                      <span className="font-medium">{game.title}</span>
                      {isCompleted ? <CheckCircle className="h-5 w-5 text-green-500" /> : <game.icon className="h-5 w-5 text-muted-foreground" />}
                  </div>
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>
       <Sheet open={!!activeGame} onOpenChange={(isOpen) => !isOpen && setActiveGame(null)}>
        <SheetContent className="w-full sm:max-w-3xl h-full flex flex-col">
          {activeGame && (
            <>
              <SheetHeader>
                <SheetTitle className="font-headline text-2xl">{activeGame.title}</SheetTitle>
                <SheetDescription>{activeGame.description}</SheetDescription>
              </SheetHeader>
              <div className="flex-1 overflow-y-auto p-4">
                <div className="h-full w-full">
                    {activeGame.component}
                </div>
              </div>
               <div className="p-4 border-t">
                    <Button onClick={() => handleGameComplete(activeGame.id)}>Mark as Complete & Close</Button>
                </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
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

    
