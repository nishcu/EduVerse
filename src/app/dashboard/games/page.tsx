'use client';

import { useState } from 'react';
import { Gamepad2, Brain, Type, Hash, Puzzle, ALargeSmall } from 'lucide-react';
import { GameCard, Game } from '@/components/games/game-card';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';

import { MemoryMatchGame } from '@/components/games/memory-match-game';
import { FocusTapsGame } from '@/components/games/focus-taps-game';
import { WordShuffleGame } from '@/components/games/word-shuffle-game';
import { MathQuizGame } from '@/components/games/math-quiz-game';
import { TypingSpeedGame } from '@/components/games/typing-speed-game';
import { SudokuGame } from '@/components/games/sudoku-game';
import { HangmanGame } from '@/components/games/hangman-game';


const games: Game[] = [
  {
    id: 'memory-match',
    title: 'Memory Match',
    description: 'Test your memory by matching pairs of cards.',
    icon: Brain,
    component: <MemoryMatchGame />,
  },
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
  {
    id: 'typing-speed',
    title: 'Typing Speed',
    description: 'Test and improve your typing speed and accuracy.',
    icon: Type,
    component: <TypingSpeedGame />,
  },
  {
    id: 'sudoku',
    title: 'Sudoku',
    description: 'A classic logic puzzle to challenge your brain.',
    icon: Puzzle,
    component: <SudokuGame />,
  },
  {
    id: 'hangman',
    title: 'Hangman',
    description: 'Guess the word before you run out of chances.',
    icon: Brain,
    component: <HangmanGame />,
  },
];

export default function GamesPage() {
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Gamepad2 className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold">Games Arcade</h1>
          <p className="text-muted-foreground">
            Sharpen your skills and have fun with our collection of educational games.
          </p>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {games.map(game => (
          <GameCard key={game.id} game={game} onPlay={() => setSelectedGame(game)} />
        ))}
      </div>

      <Sheet open={!!selectedGame} onOpenChange={(isOpen) => !isOpen && setSelectedGame(null)}>
        <SheetContent className="w-full sm:max-w-3xl h-full flex flex-col">
          {selectedGame && (
            <>
              <SheetHeader>
                <SheetTitle className="font-headline text-2xl">{selectedGame.title}</SheetTitle>
                <SheetDescription>{selectedGame.description}</SheetDescription>
              </SheetHeader>
              <div className="flex-1 overflow-y-auto p-4">
                <div className="h-full w-full">
                    {selectedGame.component}
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}