'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Clock, Zap } from 'lucide-react';
import { Badge } from './ui/badge';

const subjectColors: { [key: string]: string } = {
  Physics: 'bg-blue-100 text-blue-800',
  English: 'bg-rose-100 text-rose-800',
  Mathematics: 'bg-amber-100 text-amber-800',
  History: 'bg-yellow-100 text-yellow-800',
  'Computer Science': 'bg-indigo-100 text-indigo-800',
};

type Room = {
  id: string;
  name: string;
  subject: string;
  status: 'live' | 'upcoming';
  participants: number;
  maxParticipants: number;
  isParticipant?: boolean;
  startTime?: string;
};

type RoomCardProps = {
  room: Room;
};

export function RoomCard({ room }: RoomCardProps) {
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  const getButtonInfo = () => {
    if (room.status === 'live') {
      return room.isParticipant
        ? { text: 'Enter Room', href: `/dashboard/study-rooms/${room.id}` }
        : { text: 'View Room', href: `/dashboard/study-rooms/${room.id}` };
    }
    // Upcoming
    return { text: 'Join & Earn 5 Points', href: `/dashboard/study-rooms/${room.id}?join=true` };
  };

  const { text, href } = getButtonInfo();

  return (
    <motion.div variants={itemVariants}>
      <Card className="flex h-full flex-col shadow-lg transition-transform hover:scale-[1.02] hover:shadow-xl">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="font-headline text-xl leading-tight">{room.name}</CardTitle>
            {room.status === 'live' && (
              <div className="flex items-center gap-1.5 text-red-500 text-xs font-bold animate-pulse">
                <div className="h-2 w-2 rounded-full bg-red-500"></div>
                LIVE
              </div>
            )}
          </div>
          <CardDescription>
            <Badge variant="secondary" className={subjectColors[room.subject] || 'bg-gray-100 text-gray-800'}>
              {room.subject}
            </Badge>
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow space-y-4">
          <div className="flex items-center text-sm text-muted-foreground">
            <Users className="mr-2 h-4 w-4" />
            <span>{room.participants} / {room.maxParticipants} participants</span>
          </div>
          {room.status === 'upcoming' && room.startTime && (
            <div className="flex items-center text-sm text-muted-foreground">
              <Clock className="mr-2 h-4 w-4" />
              <span>Starts at {room.startTime}</span>
            </div>
          )}
        </CardContent>
        <CardFooter>
          <Button asChild className="w-full">
            <Link href={href}>
              {text.includes('Points') && <Zap className="mr-2 h-4 w-4" />}
              {text}
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
