
'use client';

import { motion } from 'framer-motion';
import { RoomCard } from './room-card';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where, orderBy } from 'firebase/firestore';
import { Skeleton } from './ui/skeleton';

export function StudyRooms() {
  const firestore = useFirestore();

  const roomsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'studyRooms'), orderBy('status', 'desc'));
  }, [firestore]);

  const { data: rooms, isLoading } = useCollection(roomsQuery);

  const liveRooms = rooms?.filter(room => room.status === 'live');
  const upcomingRooms = rooms?.filter(room => room.status === 'upcoming');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  if (isLoading) {
    return (
        <div className="space-y-12">
            <div>
                <Skeleton className="h-8 w-48 mb-6" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {Array.from({length: 3}).map((_, i) => (
                        <CardSkeleton key={i} />
                    ))}
                </div>
            </div>
            <div>
                <Skeleton className="h-8 w-48 mb-6" />
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {Array.from({length: 2}).map((_, i) => (
                        <CardSkeleton key={i} />
                    ))}
                </div>
            </div>
        </div>
    )
  }

  return (
    <div className="space-y-12">
      <div>
        <h2 className="font-headline text-3xl font-bold mb-6">Live Now</h2>
        {liveRooms && liveRooms.length > 0 ? (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {liveRooms.map(room => (
              <RoomCard key={room.id} room={{...room, participants: room.participants.length}} />
            ))}
          </motion.div>
        ) : (
          <p className="text-muted-foreground">No study rooms are live right now. Check back later!</p>
        )}
      </div>

      <div>
        <h2 className="font-headline text-3xl font-bold mb-6">Upcoming</h2>
        {upcomingRooms && upcomingRooms.length > 0 ? (
           <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {upcomingRooms.map(room => (
              <RoomCard key={room.id} room={{...room, participants: room.participants.length}} />
            ))}
          </motion.div>
        ) : (
          <p className="text-muted-foreground">No study rooms scheduled yet. Why not create one?</p>
        )}
      </div>
    </div>
  );
}

function CardSkeleton() {
    return (
        <div className="space-y-4 p-6 border rounded-lg">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-1/4" />
            <div className="flex justify-between pt-4">
                <Skeleton className="h-4 w-2/5" />
                <Skeleton className="h-10 w-full mt-4" />
            </div>
        </div>
    )
}
