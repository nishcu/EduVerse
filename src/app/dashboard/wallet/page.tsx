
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
import { ArrowUp, Coins, PlusCircle, TrendingUp, Wallet, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format, formatDistanceToNowStrict } from 'date-fns';
import { useUser, useDoc, useCollection, useMemoFirebase, useFirestore } from '@/firebase';
import { doc, collection, query, orderBy, writeBatch, serverTimestamp } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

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
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();
    const { toast } = useToast();

    const userDocRef = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        return doc(firestore, 'users', user.uid);
    }, [firestore, user]);

    const transactionsQuery = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        return query(collection(firestore, 'users', user.uid, 'transactions'), orderBy('timestamp', 'desc'));
    }, [firestore, user]);

    const { data: userData, isLoading: isUserDocLoading } = useDoc(userDocRef);
    const { data: transactions, isLoading: areTransactionsLoading } = useCollection(transactionsQuery);

    const isLoading = isUserLoading || isUserDocLoading;

    const totalEarned = transactions?.filter(t => t.type === 'earn').reduce((acc, t) => acc + t.amount, 0) || 0;
    const totalSpent = transactions?.filter(t => t.type === 'spend').reduce((acc, t) => acc + t.amount, 0) || 0;
    const currentBalance = userData?.wallet || 0;

    const simulateEarning = async (description: string, amount: number) => {
        if (!firestore || !user || !userDocRef) return;

        toast({
            title: "Processing...",
            description: `Adding ${amount} points for "${description}".`
        });

        try {
            const batch = writeBatch(firestore);
            const transactionRef = doc(collection(userDocRef, 'transactions'));
            
            batch.set(transactionRef, {
                description: description,
                amount: amount,
                type: 'earn',
                timestamp: serverTimestamp(),
                userId: user.uid,
            });

            batch.update(userDocRef, {
                wallet: (userData?.wallet || 0) + amount,
                knowledgePoints: (userData?.knowledgePoints || 0) + amount,
            });

            await batch.commit();

            toast({
                title: "Points Earned!",
                description: `You earned ${amount} coins for "${description}".`
            });

        } catch (error) {
            console.error("Error simulating earning:", error);
            toast({
                variant: 'destructive',
                title: 'Error',
                description: 'Could not add points. Please try again.'
            })
        }
    }

  return (
    <div className="space-y-8">
       <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
            <Wallet className="h-10 w-10 text-primary" />
            <div>
            <h1 className="font-headline text-4xl font-bold">My Wallet</h1>
            <p className="text-muted-foreground">
                Track your points and transaction history.
            </p>
            </div>
        </div>
        <Button asChild>
            <Link href="/dashboard/billing">
                <Coins className="mr-2 h-4 w-4" />
                Buy More Coins
            </Link>
        </Button>
      </div>

       <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Earned</CardTitle>
            <ArrowUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {isLoading ? <Skeleton className="h-8 w-24" /> : <div className="text-2xl font-bold">{totalEarned.toLocaleString('en-US')}</div>}
            <p className="text-xs text-muted-foreground">All points you&apos;ve ever earned.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {isLoading ? <Skeleton className="h-8 w-16" /> : <div className="text-2xl font-bold">{totalSpent.toLocaleString('en-US')}</div>}
            <p className="text-xs text-muted-foreground">All points you&apos;ve spent.</p>
          </CardContent>
        </Card>
        <Card className="border-primary/50 bg-primary/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Balance</CardTitle>
            <Coins className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
             {isLoading ? <Skeleton className="h-8 w-20" /> : <div className="text-2xl font-bold text-primary">{currentBalance.toLocaleString('en-US')}</div>}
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
            <Button variant="secondary" onClick={() => simulateEarning('Completed a Quiz', 50)}>
                <PlusCircle className="mr-2 h-4 w-4" />Complete a Quiz (+50)
            </Button>
            <Button variant="secondary" onClick={() => simulateEarning('Played a Game', 30)}>
                <PlusCircle className="mr-2 h-4 w-4" />Play a Game (+30)
            </Button>
            <Button variant="secondary" onClick={() => simulateEarning('Helped in Study Room', 15)}>
                <PlusCircle className="mr-2 h-4 w-4" />Help in Study Room (+15)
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
              {areTransactionsLoading && Array.from({length: 3}).map((_, i) => (
                <TableRow key={i}>
                    <TableCell><Skeleton className="h-6 w-16 rounded-full" /></TableCell>
                    <TableCell><Skeleton className="h-5 w-48" /></TableCell>
                    <TableCell><Skeleton className="h-5 w-12" /></TableCell>
                    <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                </TableRow>
              ))}
              {transactions?.map((transaction) => (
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
                      transaction.type === 'earn'
                        ? 'text-green-600'
                        : 'text-red-600'
                    )}
                  >
                    {transaction.type === 'earn' ? '+' : '-'}
                    {transaction.amount.toFixed(0)}
                  </TableCell>
                  <TableCell>{transaction.timestamp ? format(transaction.timestamp.toDate(), "PP, p") : "Just now"}</TableCell>
                </TableRow>
              ))}
               {!areTransactionsLoading && transactions?.length === 0 && (
                    <TableRow>
                        <TableCell colSpan={4} className="text-center h-24 text-muted-foreground">
                            No transactions yet. Start participating to earn points!
                        </TableCell>
                    </TableRow>
                )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
