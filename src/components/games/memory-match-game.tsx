
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Brain, Award, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const cardSymbols = ['⚛️', '📚', '🧪', '🌍', '🏛️', '💻', '🎨', '🎶'];
const gameCards = [...cardSymbols, ...cardSymbols];

const shuffleArray = (array: string[]) => {
  return array.sort(() => Math.random() - 0.5);
};

export function MemoryMatchGame() {
  const [cards, setCards] = useState(shuffleArray([...gameCards]));
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedCards, setMatchedCards] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [isGameWon, setIsGameWon] = useState(false);

  useEffect(() => {
    if (flippedCards.length === 2) {
      const [firstIndex, secondIndex] = flippedCards;
      setMoves(moves + 1);
      if (cards[firstIndex] === cards[secondIndex]) {
        setMatchedCards([...matchedCards, cards[firstIndex]]);
      }
      setTimeout(() => setFlippedCards([]), 1000);
    }
  }, [flippedCards, cards, matchedCards, moves]);

  useEffect(() => {
    if (matchedCards.length === cardSymbols.length) {
      setIsGameWon(true);
    }
  }, [matchedCards]);

  const handleCardClick = (index: number) => {
    if (flippedCards.length < 2 && !flippedCards.includes(index) && !matchedCards.includes(cards[index])) {
      setFlippedCards([...flippedCards, index]);
    }
  };

  const resetGame = () => {
    setCards(shuffleArray([...gameCards]));
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setIsGameWon(false);
  };

  const cardVariants = {
    flipped: { rotateY: 180 },
    unflipped: { rotateY: 0 },
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-2">
            <Brain className="h-6 w-6 text-accent"/>
            <CardTitle className="font-headline text-2xl">Memory Match</CardTitle>
        </div>
        <CardDescription>Match all the pairs to win the game.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex items-center justify-between font-mono text-lg">
          <span>Moves: {moves}</span>
          <span>Pairs Found: {matchedCards.length}/{cardSymbols.length}</span>
        </div>
        <div className="relative aspect-square w-full">
            <AnimatePresence>
                {isGameWon && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-lg bg-background/80 backdrop-blur-sm"
                    >
                        <Award className="h-16 w-16 text-yellow-500" />
                        <h3 className="mt-4 text-2xl font-bold font-headline">You Won!</h3>
                        <p className="text-muted-foreground">You found all pairs in {moves} moves.</p>
                        <Button onClick={resetGame} className="mt-4">
                            <RotateCcw className="mr-2 h-4 w-4"/>
                            Play Again
                        </Button>
                    </motion.div>
                )}
            </AnimatePresence>
            <div className="grid grid-cols-4 gap-2 md:gap-4">
            {cards.map((symbol, index) => {
              const isFlipped = flippedCards.includes(index) || matchedCards.includes(symbol);
              return (
                <motion.div
                  key={index}
                  className="perspective-1000"
                  onClick={() => handleCardClick(index)}
                >
                  <motion.div
                    className={cn(
                      'relative w-full aspect-square rounded-lg shadow-md cursor-pointer',
                      'transform-style-3d transition-transform'
                    )}
                    variants={cardVariants}
                    animate={isFlipped ? 'flipped' : 'unflipped'}
                    transition={{ duration: 0.6 }}
                  >
                    {/* Front of card (hidden) */}
                    <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-secondary backface-hidden">
                       <Brain className="h-8 w-8 text-primary/20" />
                    </div>
                    {/* Back of card (visible when flipped) */}
                    <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-primary/10 rotate-y-180 backface-hidden">
                      <span className="text-3xl md:text-4xl">{symbol}</span>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Add these to your globals.css or a style tag if not present
// .perspective-1000 { perspective: 1000px; }
// .transform-style-3d { transform-style: preserve-3d; }
// .rotate-y-180 { transform: rotateY(180deg); }
// .backface-hidden { backface-visibility: hidden; }
