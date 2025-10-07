'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { RoomCard } from './room-card';

const mockRooms = [
  { id: '1', name: 'Quantum Physics Discussion', subject: 'Physics', status: 'live', participants: 12, maxParticipants: 20, isParticipant: true },
  { id: '2', name: 'Shakespearean Sonnets Analysis', subject: 'English', status: 'live', participants: 8, maxParticipants: 15, isParticipant: false },
  { id: '3', name: 'Algebra II Problem Solving Session', subject: 'Mathematics', status: 'upcoming', startTime: '7:00 PM', participants: 4, maxParticipants: 25 },
  { id: '4', name: 'WWII History Debate Prep', subject: 'History', status: 'upcoming', startTime: 'Tomorrow, 5:00 PM', participants: 6, maxParticipants: 15 },
  { id: '5', name: 'React Hooks Workshop', subject: 'Computer Science', status: 'live', participants: 18, maxParticipants: 20, isParticipant: false },
];


export function StudyRooms() {
  const [rooms] = useState(mockRooms);

  const liveRooms = rooms.filter(room => room.status === 'live');
  const upcomingRooms = rooms.filter(room => room.status === 'upcoming');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="space-y-12">
      <div>
        <h2 className="font-headline text-3xl font-bold mb-6">Live Now</h2>
        {liveRooms.length > 0 ? (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {liveRooms.map(room => (
              <RoomCard key={room.id} room={room} />
            ))}
          </motion.div>
        ) : (
          <p className="text-muted-foreground">No study rooms are live right now. Check back later!</p>
        )}
      </div>

      <div>
        <h2 className="font-headline text-3xl font-bold mb-6">Upcoming</h2>
        {upcomingRooms.length > 0 ? (
           <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {upcomingRooms.map(room => (
              <RoomCard key={room.id} room={room} />
            ))}
          </motion.div>
        ) : (
          <p className="text-muted-foreground">No study rooms scheduled yet. Why not create one?</p>
        )}
      </div>
    </div>
  );
}
