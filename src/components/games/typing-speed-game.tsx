
'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Type, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

const paragraphs = [
  'The quick brown fox jumps over the lazy dog.',
  'Firebase Studio is a tool that helps you build apps faster.',
  'Next.js is a popular React framework for building web applications.',
  'Tailwind CSS is a utility-first CSS framework for rapid UI development.',
  'Practice makes perfect when it comes to improving your typing skills.'
];

export function TypingSpeedGame() {
  const [text, setText] = useState('');
  const [typedText, setTypedText] = useState('');
  const [timeLeft, setTimeLeft] = useState(60);
  const [isActive, setIsActive] = useState(false);
  const [wpm, setWpm] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && isActive) {
      endGame();
    }
  }, [isActive, timeLeft]);

  const startGame = () => {
    setText(paragraphs[Math.floor(Math.random() * paragraphs.length)]);
    setTypedText('');
    setTimeLeft(60);
    setIsActive(true);
    setWpm(0);
    inputRef.current?.focus();
  };

  const endGame = () => {
    setIsActive(false);
    const wordsTyped = typedText.trim().split(/\s+/).filter(word => {
        const index = typedText.trim().split(/\s+/).indexOf(word);
        return word === text.split(/\s+/)[index];
    }).length;
    setWpm(wordsTyped); // WPM is words per minute
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isActive && e.target.value.length > 0 && timeLeft === 60) {
        startGame();
    }
    setTypedText(e.target.value);
  };
  
  const getCharClass = (char: string, index: number) => {
    if (index >= typedText.length) return 'text-muted-foreground';
    return char === typedText[index] ? 'text-green-500' : 'text-red-500';
  };

  return (
    <Card className="shadow-lg w-full max-w-2xl mx-auto">
      <CardHeader>
         <div className="flex items-center gap-2">
            <Type className="h-6 w-6 text-accent"/>
            <CardTitle className="font-headline text-2xl">Typing Speed Test</CardTitle>
        </div>
        <CardDescription>Type the text below as fast and accurately as you can.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-around font-mono text-lg p-4 bg-secondary rounded-md">
            <div>Time: <span className="font-bold">{timeLeft}s</span></div>
            <div>WPM: <span className="font-bold">{wpm}</span></div>
        </div>

        <div className="text-xl p-4 border rounded-md font-mono tracking-wider">
            {text.split('').map((char, index) => (
                <span key={index} className={cn(getCharClass(char, index))}>{char}</span>
            ))}
        </div>

        <Input
          ref={inputRef}
          value={typedText}
          onChange={handleInputChange}
          placeholder={isActive ? '' : "Start typing to begin..."}
          className="text-lg font-mono"
          disabled={!isActive && wpm > 0}
        />

        <Button onClick={startGame}>
            <RotateCcw className="mr-2 h-4 w-4" />
            {wpm > 0 ? 'Try Again' : 'Restart'}
        </Button>
        {wpm > 0 && !isActive && (
            <div className="text-center text-xl font-bold p-4 bg-green-100 dark:bg-green-900/20 rounded-md">
                Your score: {wpm} WPM!
            </div>
        )}
      </CardContent>
    </Card>
  );
}
