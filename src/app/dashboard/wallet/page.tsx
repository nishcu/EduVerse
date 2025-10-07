
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowUp, Coins, DollarSign, PlusCircle, TrendingUp, Wallet, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format, formatDistanceToNowStrict } from 'date-fns';
import { useState } from 'react';

const initialTransactions = [
  {
    id: 'txn_1',
    description: 'high-quality video bonus',
    amount: 2,
    type: 'earn' as const,
    date: new Date('2025-10-07T19:08:00Z'),
  },
  {
    id: 'txn_2',
    description: 'Welcome Bonus',
    amount: 100,
    type: 'earn' as const,
    date: new Date('2025-10-07T19:06:00Z'),
  },
];

const opportunities = [
    {
        id: 'opp_1',
        title: 'History - Ancient Civilizations',
        startTime: new Date(Date.now() + 23 * 60 * 60 * 1000),
        points: 5,
    },
    {
        id: 'opp_2',
        title: 'Math - Trigonometry Workshop',
        startTime: new Date(Date.now() + 1 * 60 * 60 * 1000),
        points: 5,
    }
]

export default function WalletPage() {
    const [transactions, setTransactions] = useState(initialTransactions);

    const totalEarned = transactions.filter(t => t.type === 'earn').reduce((acc, t) => acc + t.amount, 0);
    const totalSpent = transactions.filter(t => t.type === 'spend').reduce((acc, t) => acc + t.amount, 0);
    const currentBalance = totalEarned - totalSpent;

    const addTransaction = (description: string, amount: number) => {
        const newTransaction = {
            id: `txn_${Date.now()}`,
            description,
            amount,
            type: 'earn' as const,
            date: new Date(),
        };
        setTransactions(prev => [newTransaction, ...prev]);
    }

  return (
    <div className="space-y-8">
       <div className="flex items-center gap-4">
        <Wallet className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold">My Wallet</h1>
          <p className="text-muted-foreground">
            Track your points and transaction history.
          </p>
        </div>
      </div>

       <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Earned</CardTitle>
            <ArrowUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalEarned}</div>
            <p className="text-xs text-muted-foreground">All points you&apos;ve ever earned.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSpent}</div>
            <p className="text-xs text-muted-foreground">All points you&apos;ve spent.</p>
          </CardContent>
        </Card>
        <Card className="border-primary/50 bg-primary/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Balance</CardTitle>
            <Coins className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{currentBalance}</div>
            <p className="text-xs text-muted-foreground">Your available knowledge points.</p>
          </CardContent>
        </Card>
      </div>

       <Card>
        <CardHeader>
          <CardTitle>Opportunities to Earn</CardTitle>
          <CardDescription>Participate in these upcoming activities to earn more Knowledge Coins.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {opportunities.map((opp) => (
            <div key={opp.id} className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <h3 className="font-semibold">{opp.title}</h3>
                <p className="text-sm text-muted-foreground">Starts in {formatDistanceToNowStrict(opp.startTime)}</p>
              </div>
              <Button variant="outline"><Zap className="mr-2 h-4 w-4" /> Join (+{opp.points})</Button>
            </div>
          ))}
        </CardContent>
      </Card>
       <Card>
        <CardHeader>
          <CardTitle>Simulate Earning Points</CardTitle>
          <CardDescription>Click an action to add points to your wallet for demonstration.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={() => addTransaction('Completed a Quiz', 50)}>
                <PlusCircle className="mr-2 h-4 w-4" />Complete a Quiz (+50)
            </Button>
            <Button variant="secondary" onClick={() => addTransaction('Played a Game', 30)}>
                <PlusCircle className="mr-2 h-4 w-4" />Play a Game (+30)
            </Button>
            <Button variant="secondary" onClick={() => addTransaction('Created a Post', 20)}>
                <PlusCircle className="mr-2 h-4 w-4" />Create a Post (+20)
            </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>
            A log of all your point activities.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Points</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((transaction) => (
                <TableRow key={transaction.id}>
                    <TableCell>
                        <Badge
                        variant={
                            transaction.type === 'earn' ? 'default' : 'secondary'
                        }
                        className={cn(transaction.type === 'earn' && 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-800')}
                        >
                        {transaction.type}
                        </Badge>
                  </TableCell>
                  <TableCell className="font-medium">
                    {transaction.description}
                  </TableCell>
                  <TableCell
                    className={cn(
                      'font-semibold',
                      transaction.amount > 0
                        ? 'text-green-600'
                        : 'text-red-600'
                    )}
                  >
                    {transaction.amount > 0 ? '+' : ''}
                    {transaction.amount.toFixed(0)}
                  </TableCell>
                  <TableCell>{format(transaction.date, "PP, p")}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
