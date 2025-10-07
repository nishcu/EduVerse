'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { shuffle } from 'lodash';
import { ALargeSmall, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

const words = ['REACT', 'NEXTJS', 'TAILWIND', 'TYPESCRIPT', 'FIREBASE', 'VERCEL', 'PLANET', 'GALAXY'];

export function WordShuffleGame() {
  const [word, setWord] = useState('');
  const [shuffledWord, setShuffledWord] = useState<string[]>([]);
  const [guess, setGuess] = useState('');
  const [score, setScore] = useState(0);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const startNewRound = () => {
    const newWord = words[Math.floor(Math.random() * words.length)];
    setWord(newWord);
    setShuffledWord(shuffle(newWord.split('')));
    setGuess('');
    setIsCorrect(null);
  };

  useEffect(() => {
    startNewRound();
  }, []);

  const handleGuess = (e: React.FormEvent) => {
    e.preventDefault();
    if (guess.toUpperCase() === word) {
      setScore(score + 1);
      setIsCorrect(true);
      setTimeout(startNewRound, 1000);
    } else {
      setIsCorrect(false);
    }
  };

  return (
    <Card className="shadow-lg w-full max-w-md mx-auto">
      <CardHeader>
        <div className="flex items-center gap-2">
            <ALargeSmall className="h-6 w-6 text-accent"/>
            <CardTitle className="font-headline text-2xl">Word Shuffle</CardTitle>
        </div>
        <CardDescription>Unscramble the letters to form a word.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center font-mono text-lg">
          Score: {score}
        </div>
        <div className="flex justify-center gap-2">
          {shuffledWord.map((letter, index) => (
            <div key={index} className="flex h-14 w-14 items-center justify-center rounded-md bg-secondary text-3xl font-bold">
              {letter}
            </div>
          ))}
        </div>
        <form onSubmit={handleGuess} className="space-y-4">
          <Input
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            placeholder="Your guess..."
            className={cn(
              'text-center text-lg',
              isCorrect === true && 'border-green-500 ring-green-500',
              isCorrect === false && 'border-destructive ring-destructive'
            )}
            disabled={isCorrect === true}
          />
          <div className="flex gap-2">
            <Button type="submit" className="flex-1" disabled={isCorrect === true}>
              Guess
            </Button>
            <Button type="button" variant="outline" onClick={startNewRound}>
              <RotateCcw className="mr-2 h-4 w-4" /> Skip
            </Button>
          </div>
          {isCorrect === false && <p className="text-center text-sm text-destructive">Incorrect. Try again!</p>}
          {isCorrect === true && <p className="text-center text-sm text-green-500">Correct! Next word...</p>}
        </form>
      </CardContent>
    </Card>
  );
}