"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Target } from 'lucide-react';

export function FocusTapsGame() {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isActive, setIsActive] = useState(false);
  const [targetPosition, setTargetPosition] = useState({ top: '50%', left: '50%' });

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isActive && timeLeft > 0) {
      timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
    }
    return () => clearTimeout(timer);
  }, [isActive, timeLeft]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setIsActive(true);
    moveTarget();
  };

  const handleTap = () => {
    if (isActive) {
      setScore(score + 1);
      moveTarget();
    }
  };

  const moveTarget = () => {
    const newTop = `${Math.random() * 85 + 5}%`;
    const newLeft = `${Math.random() * 85 + 5}%`;
    setTargetPosition({ top: newTop, left: newLeft });
  };
  
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-2">
            <Target className="h-6 w-6 text-accent"/>
            <CardTitle className="font-headline text-2xl">Focus Taps</CardTitle>
        </div>
        <CardDescription>Click the target as many times as you can in 30 seconds.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex items-center justify-between font-mono text-lg">
          <span>Score: {score}</span>
          <span>Time: {timeLeft}s</span>
        </div>
        <div className="relative h-64 w-full rounded-lg bg-secondary overflow-hidden">
          {!isActive && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20">
              {timeLeft === 0 && <p className="text-2xl font-bold mb-4">Game Over! Final Score: {score}</p>}
              <Button onClick={startGame}>
                {timeLeft === 0 ? "Play Again" : "Start Game"}
              </Button>
            </div>
          )}
          {isActive && (
            <button
              className="absolute transform -translate-x-1/2 -translate-y-1/2 text-primary transition-all duration-100"
              style={{ top: targetPosition.top, left: targetPosition.left }}
              onClick={handleTap}
            >
              <Target className="h-10 w-10 animate-pulse" />
            </button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
