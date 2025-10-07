
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Puzzle, CheckCircle, Lightbulb, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

// Basic Sudoku logic - not a full generator/solver
const initialBoard = [
  [5, 3, 0, 0, 7, 0, 0, 0, 0],
  [6, 0, 0, 1, 9, 5, 0, 0, 0],
  [0, 9, 8, 0, 0, 0, 0, 6, 0],
  [8, 0, 0, 0, 6, 0, 0, 0, 3],
  [4, 0, 0, 8, 0, 3, 0, 0, 1],
  [7, 0, 0, 0, 2, 0, 0, 0, 6],
  [0, 6, 0, 0, 0, 0, 2, 8, 0],
  [0, 0, 0, 4, 1, 9, 0, 0, 5],
  [0, 0, 0, 0, 8, 0, 0, 7, 9],
];

const solution = [
  [5, 3, 4, 6, 7, 8, 9, 1, 2],
  [6, 7, 2, 1, 9, 5, 3, 4, 8],
  [1, 9, 8, 3, 4, 2, 5, 6, 7],
  [8, 5, 9, 7, 6, 1, 4, 2, 3],
  [4, 2, 6, 8, 5, 3, 7, 9, 1],
  [7, 1, 3, 9, 2, 4, 8, 5, 6],
  [9, 6, 1, 5, 3, 7, 2, 8, 4],
  [2, 8, 7, 4, 1, 9, 6, 3, 5],
  [3, 4, 5, 2, 8, 6, 1, 7, 9],
];

export function SudokuGame() {
  const [board, setBoard] = useState(initialBoard.map(row => [...row]));
  const [isFinished, setIsFinished] = useState(false);
  const [selectedCell, setSelectedCell] = useState<{row: number, col: number} | null>(null);

  const handleCellChange = (row: number, col: number, value: number) => {
    if (initialBoard[row][col] !== 0 || value < 0 || value > 9) return;
    const newBoard = board.map(r => [...r]);
    newBoard[row][col] = value;
    setBoard(newBoard);
  };
  
  const checkSolution = () => {
    if (JSON.stringify(board) === JSON.stringify(solution)) {
        setIsFinished(true);
    } else {
        alert("Not quite right. Keep trying!");
    }
  }

  const resetBoard = () => {
    setBoard(initialBoard.map(row => [...row]));
    setIsFinished(false);
  }
  
  const solveBoard = () => {
    setBoard(solution.map(row => [...row]));
    setIsFinished(true);
  }

  return (
    <Card className="shadow-lg w-full max-w-md mx-auto">
      <CardHeader>
        <div className="flex items-center gap-2">
            <Puzzle className="h-6 w-6 text-accent"/>
            <CardTitle className="font-headline text-2xl">Sudoku</CardTitle>
        </div>
        <CardDescription>Fill in the numbers to solve the puzzle.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-9">
          {board.map((row, rowIndex) =>
            row.map((cell, colIndex) => {
              const isInitial = initialBoard[rowIndex][colIndex] !== 0;
              const isSelected = selectedCell?.row === rowIndex && selectedCell?.col === colIndex;
              const isSubgridBorderBottom = (rowIndex + 1) % 3 === 0 && rowIndex < 8;
              const isSubgridBorderRight = (colIndex + 1) % 3 === 0 && colIndex < 8;

              return (
                <input
                  key={`${rowIndex}-${colIndex}`}
                  type="number"
                  min="1"
                  max="9"
                  value={cell === 0 ? '' : cell}
                  readOnly={isInitial}
                  onClick={() => setSelectedCell({row: rowIndex, col: colIndex})}
                  onChange={e => handleCellChange(rowIndex, colIndex, parseInt(e.target.value) || 0)}
                  className={cn(
                    'flex h-10 w-10 items-center justify-center border text-center text-lg font-semibold',
                    isInitial ? 'bg-secondary text-foreground font-bold' : 'bg-background text-foreground',
                    isSelected && 'ring-2 ring-primary',
                    rowIndex === 0 && 'border-t-2 border-t-foreground',
                    isSubgridBorderBottom && 'border-b-2 border-b-foreground',
                    colIndex === 0 && 'border-l-2 border-l-foreground',
                    isSubgridBorderRight && 'border-r-2 border-r-foreground',
                    rowIndex === 8 && 'border-b-2 border-b-foreground',
                    colIndex === 8 && 'border-r-2 border-r-foreground',
                  )}
                />
              );
            })
          )}
        </div>
        {isFinished && <p className="text-center font-bold text-green-500">Congratulations! You solved it!</p>}
        <div className="flex justify-between gap-2">
          <Button onClick={checkSolution}><CheckCircle className="mr-2 h-4 w-4" /> Check</Button>
          <Button variant="secondary" onClick={solveBoard}><Lightbulb className="mr-2 h-4 w-4" /> Solve</Button>
          <Button variant="outline" onClick={resetBoard}>
            <RotateCcw className="mr-2 h-4 w-4" /> Reset
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
