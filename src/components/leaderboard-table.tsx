
'use client';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Crown, Share2 } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';
import Image from 'next/image';

type LeaderboardUser = {
  id: string;
  name: string;
  handle: string;
  avatarId: string;
  score: number;
};

type LeaderboardTableProps = {
  users: LeaderboardUser[];
  scoreLabel: string;
};

const getTrophyColor = (rank: number) => {
  if (rank === 1) return 'text-yellow-500';
  if (rank === 2) return 'text-gray-400';
  if (rank === 3) return 'text-orange-400';
  return 'text-muted-foreground';
};

export function LeaderboardTable({ users, scoreLabel }: LeaderboardTableProps) {
  const onShare = (name: string, rank: number) => {
    toast({
      title: 'Share your rank!',
      description: `You shared ${name}'s #${rank} rank on the leaderboard.`,
    });
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[50px]">Rank</TableHead>
          <TableHead>Player</TableHead>
          <TableHead className="text-right">{scoreLabel}</TableHead>
          <TableHead className="w-[100px] text-center">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user, index) => {
          const rank = index + 1;
          const avatar = PlaceHolderImages.find(p => p.id === user.avatarId);
          return (
            <TableRow key={user.id} className={cn(rank <= 3 && 'bg-secondary')}>
              <TableCell className="font-bold text-lg text-center">
                {rank <= 3 ? (
                  <Crown className={cn('h-6 w-6 mx-auto', getTrophyColor(rank))} />
                ) : (
                  rank
                )}
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar>
                    {avatar && <Image src={avatar.imageUrl} alt={user.name} width={40} height={40} data-ai-hint={avatar.imageHint} />}
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{user.name}</div>
                    <div className="text-sm text-muted-foreground">@{user.handle}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-right font-mono font-semibold">{user.score.toLocaleString('en-US')}</TableCell>
              <TableCell className="text-center">
                <Button variant="ghost" size="icon" onClick={() => onShare(user.name, rank)}>
                  <Share2 className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
