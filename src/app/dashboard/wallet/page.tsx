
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
import { DollarSign, Wallet } from 'lucide-react';
import { cn } from '@/lib/utils';

const transactions = [
  {
    id: 'txn_1',
    description: 'Daily Login Bonus',
    amount: 1.5,
    type: 'earn',
    date: '2023-10-27',
  },
  {
    id: 'txn_2',
    description: 'Word Ninja High Score',
    amount: 5.0,
    type: 'earn',
    date: '2023-10-26',
  },
  {
    id: 'txn_3',
    description: 'Avatar Hat Purchase',
    amount: -3.0,
    type: 'spend',
    date: '2023-10-26',
  },
  {
    id: 'txn_4',
    description: 'Quiz Competition Prize',
    amount: 10.0,
    type: 'earn',
    date: '2023-10-25',
  },
  {
    id: 'txn_5',
    description: 'Study Room Boost',
    amount: -2.5,
    type: 'spend',
    date: '2023-10-24',
  },
];

export default function WalletPage() {
  const balance = transactions.reduce((acc, t) => acc + t.amount, 0);

  return (
    <div className="space-y-8">
       <div className="flex items-center gap-4">
        <Wallet className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold">Wallet</h1>
          <p className="text-muted-foreground">
            Manage your balance and view your transaction history.
          </p>
        </div>
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Current Balance</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center gap-2">
          <DollarSign className="h-10 w-10 text-green-500" />
          <span className="text-5xl font-bold tracking-tight">${balance.toFixed(2)}</span>
        </CardContent>
      </Card>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>
            A record of your recent earnings and spending.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Description</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="font-medium">
                    {transaction.description}
                  </TableCell>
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
                  <TableCell>{transaction.date}</TableCell>
                  <TableCell
                    className={cn(
                      'text-right font-semibold',
                      transaction.amount > 0
                        ? 'text-green-600'
                        : 'text-red-600'
                    )}
                  >
                    {transaction.amount > 0 ? '+' : ''}
                    {transaction.amount.toFixed(2)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
