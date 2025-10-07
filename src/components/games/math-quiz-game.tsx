'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Hash } from 'lucide-react';
import { Progress } from '../ui/progress';

type Operation = '+' | '-' | '*';
const operations: Operation[] = ['+', '-', '*'];

export function MathQuizGame() {
  const [score, setScore] = useState(0);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState(0);
  const [options, setOptions] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isActive, setIsActive] = useState(false);

  const generateQuestion = () => {
    const operation = operations[Math.floor(Math.random() * operations.length)];
    let num1 = Math.floor(Math.random() * 10) + 1;
    let num2 = Math.floor(Math.random() * 10) + 1;
    let correctAnswer;

    if (operation === '-') {
        if (num1 < num2) [num1, num2] = [num2, num1]; // Ensure positive result
        correctAnswer = num1 - num2;
    } else if (operation === '+') {
        correctAnswer = num1 + num2;
    } else { // '*'
        num1 = Math.floor(Math.random() * 9) + 2; // smaller numbers for multiplication
        num2 = Math.floor(Math.random() * 9) + 2;
        correctAnswer = num1 * num2;
    }
    
    setQuestion(`${num1} ${operation} ${num2}`);
    setAnswer(correctAnswer);

    const answerOptions = new Set<number>([correctAnswer]);
    while (answerOptions.size < 4) {
      const wrongOption = correctAnswer + Math.floor(Math.random() * 10) - 5;
      if(wrongOption !== correctAnswer) {
        answerOptions.add(wrongOption);
      }
    }
    setOptions(Array.from(answerOptions).sort(() => Math.random() - 0.5));
  };

  useEffect(() => {
    if (isActive) {
      generateQuestion();
    }
  }, [isActive, score]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isActive && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
    }
    return () => clearTimeout(timer);
  }, [isActive, timeLeft]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(60);
    setIsActive(true);
  };

  const handleAnswer = (selectedOption: number) => {
    if (selectedOption === answer) {
      setScore(score + 1);
      generateQuestion();
    } else {
      setIsActive(false);
    }
  };

  return (
    <Card className="shadow-lg w-full max-w-md mx-auto">
      <CardHeader>
         <div className="flex items-center gap-2">
            <Hash className="h-6 w-6 text-accent"/>
            <CardTitle className="font-headline text-2xl">Math Quiz</CardTitle>
        </div>
        <CardDescription>Solve as many problems as you can in 60 seconds.</CardDescription>
      </CardHeader>
      <CardContent>
        {!isActive ? (
            <div className="text-center space-y-4">
                {timeLeft === 0 && <p className="text-2xl font-bold">Game Over! Final Score: {score}</p>}
                <Button onClick={startGame}>
                    {timeLeft === 0 ? "Play Again" : "Start Quiz"}
                </Button>
            </div>
        ) : (
          <div className="space-y-6">
            <div className='space-y-2'>
                <div className="mb-4 flex items-center justify-between font-mono text-lg">
                    <span>Score: {score}</span>
                    <span>Time: {timeLeft}s</span>
                </div>
                <Progress value={(timeLeft / 60) * 100} />
            </div>
            <div className="flex items-center justify-center rounded-md bg-secondary p-8 text-4xl font-bold">
              {question} = ?
            </div>
            <div className="grid grid-cols-2 gap-4">
              {options.map(option => (
                <Button key={option} onClick={() => handleAnswer(option)} className="h-20 text-2xl">
                  {option}
                </Button>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
