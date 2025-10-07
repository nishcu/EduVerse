
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, Flag, Map, Rocket, RotateCcw } from 'lucide-react';
import Link from 'next/link';

const BRAIN_QUEST_STORAGE_KEY = 'brain_quest_progress';

const questRegions = [
  { id: 'history', name: 'The Historian\'s Odyssey' },
  { id: 'science', name: 'The Scientist\'s Endeavor' },
  { id: 'math', name: 'The Mathematician\'s Paradox' },
  { id: 'literature', name: 'The Bard\'s Tale' },
  { id: 'geography', name: 'The Explorer\'s Chart' },
  { id: 'art', name: 'The Artist\'s Vision' },
];

export default function BrainQuestPage() {
  const [progress, setProgress] = useState<string[]>([]);

  useEffect(() => {
    const savedProgress = localStorage.getItem(BRAIN_QUEST_STORAGE_KEY);
    if (savedProgress) {
      setProgress(JSON.parse(savedProgress));
    }
  }, []);

  const handleRegionComplete = (regionId: string) => {
    const newProgress = progress.includes(regionId)
      ? progress.filter(id => id !== regionId)
      : [...progress, regionId];
    
    setProgress(newProgress);
    localStorage.setItem(BRAIN_QUEST_STORAGE_KEY, JSON.stringify(newProgress));
  };

  const resetProgress = () => {
    setProgress([]);
    localStorage.removeItem(BRAIN_QUEST_STORAGE_KEY);
  };
  
  const totalCompleted = progress.length;
  const totalRegions = questRegions.length;
  const overallProgress = (totalCompleted / totalRegions) * 100;
  const allQuestsCompleted = totalCompleted === totalRegions;


  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Map className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold">Brain Quest Adventure</h1>
          <p className="text-muted-foreground">
            Conquer the regions of knowledge by completing challenges. Your progress is saved as you go!
          </p>
        </div>
      </div>
      
      <Card className="shadow-lg">
          <CardHeader>
              <CardTitle>Your Progress</CardTitle>
              <div className="flex justify-between items-center text-sm text-muted-foreground">
                  <span>{totalCompleted} of {totalRegions} regions conquered</span>
              </div>
          </CardHeader>
          <CardContent>
              <Progress value={overallProgress} />
          </CardContent>
          <CardFooter>
            <Button variant="outline" size="sm" onClick={resetProgress}>
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset Progress
            </Button>
          </CardFooter>
      </Card>

      {allQuestsCompleted && (
        <Card className="shadow-lg bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-center p-8">
          <Rocket className="h-16 w-16 text-green-600 dark:text-green-400 mx-auto mb-4" />
          <h2 className="font-headline text-3xl font-bold text-green-800 dark:text-green-300">All Regions Conquered!</h2>
          <p className="text-muted-foreground mt-2">Excellent work, adventurer! You have proven your mastery across all fields of knowledge.</p>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {questRegions.map((region) => {
          const isCompleted = progress.includes(region.id);
          return (
            <Card key={region.id} className="shadow-md hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="font-headline text-xl">{region.name}</CardTitle>
                  <Flag className="h-6 w-6 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                    {isCompleted ? "You have conquered this region." : "Challenges await you here."}
                </p>
              </CardContent>
              <CardFooter className="flex-col items-stretch gap-2">
                 {/* This button is for demonstration to toggle completion state */}
                <Button onClick={() => handleRegionComplete(region.id)} variant={isCompleted ? "secondary" : "default"}>
                    {isCompleted ? <CheckCircle className="mr-2 h-4 w-4" /> : null}
                    {isCompleted ? 'Region Conquered' : 'Start Quest'}
                </Button>
                 {/* In a real app, you would navigate to the quest page */}
                 {/* 
                 <Button asChild variant="default">
                    <Link href={`/dashboard/brain-quest/${region.id}`}>
                        {isCompleted ? 'Review Quest' : 'Start Quest'}
                    </Link>
                 </Button> 
                 */}
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
