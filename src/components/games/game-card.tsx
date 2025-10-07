'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LucideIcon } from 'lucide-react';

export type Game = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  component: React.ReactNode;
};

interface GameCardProps {
  game: Game;
  onPlay: () => void;
}

export function GameCard({ game, onPlay }: GameCardProps) {
  const Icon = game.icon;

  return (
    <Card className="flex flex-col shadow-lg transition-transform hover:scale-105 hover:shadow-xl">
      <CardHeader className="flex-row items-start gap-4 space-y-0">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <Icon className="h-6 w-6 text-primary" />
        </div>
        <div>
            <CardTitle className="font-headline text-xl">{game.title}</CardTitle>
            <CardDescription className="text-sm">{game.description}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-grow"></CardContent>
      <CardContent>
        <Button className="w-full" onClick={onPlay}>Play Now</Button>
      </CardContent>
    </Card>
  );
}