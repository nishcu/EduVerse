
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Gift, Ticket, FileText, Book, LucideIcon } from 'lucide-react';
import { useUser } from '@/firebase';
import { useToast } from '@/hooks/use-toast';

const mockRewards = [
  {
    id: 'reward_1',
    title: '50% Off Coupon for Next Course',
    type: 'coupon',
    pointsRequired: 500,
    inventory: 25,
  },
  {
    id: 'reward_2',
    title: 'Advanced Physics eBook',
    type: 'ebook',
    pointsRequired: 1000,
    inventory: 50,
  },
  {
    id: 'reward_3',
    title: 'Certificate of Completion',
    type: 'certification',
    pointsRequired: 2500,
    inventory: 100,
  },
    {
    id: 'reward_4',
    title: 'Exclusive Avatar Frame',
    type: 'cosmetic',
    pointsRequired: 300,
    inventory: 250,
  },
  {
    id: 'reward_5',
    title: '1-on-1 Session with a Tutor',
    type: 'session',
    pointsRequired: 5000,
    inventory: 10,
  },
  {
    id: 'reward_6',
    title: 'Donate 100 Points to Charity',
    type: 'donation',
    pointsRequired: 100,
    inventory: Infinity,
  },
];

const rewardIcons: { [key: string]: LucideIcon } = {
  coupon: Ticket,
  ebook: Book,
  certification: FileText,
  cosmetic: Gift,
  session: FileText,
  donation: Gift,
};

export default function RewardsPage() {
  const { user } = useUser();
  const { toast } = useToast();

  const handleRedeem = (rewardTitle: string, points: number) => {
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Not Logged In',
        description: 'You must be logged in to redeem rewards.',
      });
      return;
    }

    // Here you would add logic to check if user has enough points
    // and then call a server action to process the redemption.
    // For now, we'll just show a success toast.
    toast({
      title: 'Reward Redeemed!',
      description: `You've successfully redeemed "${rewardTitle}" for ${points.toLocaleString('en-US')} points.`,
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Gift className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold">Rewards Store</h1>
          <p className="text-muted-foreground">
            Redeem your hard-earned points for awesome rewards.
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockRewards.map((reward) => {
          const Icon = rewardIcons[reward.type] || Gift;
          return (
            <Card key={reward.id} className="flex flex-col shadow-lg">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                    <CardTitle className="font-headline text-xl">{reward.title}</CardTitle>
                    <Icon className="h-8 w-8 text-accent" />
                </div>
                <CardDescription>Type: {reward.type}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-2">
                <p className="text-sm text-muted-foreground">
                    {reward.inventory !== Infinity ? `${reward.inventory} left in stock` : 'Unlimited redemptions'}
                </p>
              </CardContent>
              <CardFooter>
                 <Button className="w-full" onClick={() => handleRedeem(reward.title, reward.pointsRequired)}>
                    Redeem for {reward.pointsRequired.toLocaleString('en-US')} Points
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
