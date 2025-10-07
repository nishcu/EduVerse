
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Brain } from 'lucide-react';

const words = ['JAVASCRIPT', 'TAILWIND', 'COMPONENT', 'APPLICATION', 'FRAMEWORK', 'DEVELOPER'];
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export function HangmanGame() {
  const [word, setWord] = useState('');
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);

  const startNewGame = () => {
    setWord(words[Math.floor(Math.random() * words.length)]);
    setGuessedLetters([]);
    setMistakes(0);
  };

  useEffect(() => {
    startNewGame();
  }, []);

  const handleGuess = (letter: string) => {
    if (guessedLetters.includes(letter)) return;
    
    setGuessedLetters([...guessedLetters, letter]);
    if (!word.includes(letter)) {
      setMistakes(mistakes + 1);
    }
  };

  const isGameWon = word && word.split('').every(letter => guessedLetters.includes(letter));
  const isGameLost = mistakes >= 6;

  return (
    <Card className="shadow-lg w-full max-w-lg mx-auto">
      <CardHeader>
        <div className="flex items-center gap-2">
            <Brain className="h-6 w-6 text-accent"/>
            <CardTitle className="font-headline text-2xl">Hangman</CardTitle>
        </div>
        <CardDescription>Guess the word before it's too late!</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 text-center">
        {/* Simple visual for hangman status */}
        <div className="font-mono text-lg">Mistakes: {mistakes} / 6</div>

        <div className="flex justify-center gap-2 tracking-widest text-3xl font-bold">
          {word.split('').map((letter, index) => (
            <span key={index} className="flex h-12 w-12 items-center justify-center border-b-2">
              {guessedLetters.includes(letter) ? letter : '_'}
            </span>
          ))}
        </div>
        
        {(isGameWon || isGameLost) ? (
            <div className='space-y-4'>
                <p className={`text-2xl font-bold ${isGameWon ? 'text-green-500' : 'text-destructive'}`}>
                    {isGameWon ? 'You Won!' : 'Game Over!'}
                </p>
                <p>The word was: <span className="font-bold">{word}</span></p>
                <Button onClick={startNewGame}>Play Again</Button>
            </div>
        ) : (
            <div className="flex flex-wrap justify-center gap-2">
                {alphabet.map(letter => (
                    <Button
                        key={letter}
                        variant="outline"
                        size="icon"
                        onClick={() => handleGuess(letter)}
                        disabled={guessedLetters.includes(letter)}
                        className="h-10 w-10"
                    >
                        {letter}
                    </Button>
                ))}
            </div>
        )}
      </CardContent>
    </Card>
  );
}
