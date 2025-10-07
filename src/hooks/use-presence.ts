
'use client';

import { useState, useEffect } from 'react';
import { ref, onValue, onDisconnect, serverTimestamp, set } from 'firebase/database';
import { useDatabase, useUser } from '@/firebase';

export function usePresence(uid: string) {
  const { user } = useUser();
  const database = useDatabase();
  const [isOnline, setIsOnline] = useState(false);
  const [lastSeen, setLastSeen] = useState<number | null>(null);

  useEffect(() => {
    if (!database || !user) return;

    // Reference to my own presence status
    const myPresenceRef = ref(database, `status/${user.uid}`);
    
    // Set my status to online when I connect
    const connectedRef = ref(database, '.info/connected');
    onValue(connectedRef, (snap) => {
      if (snap.val() === true) {
        set(myPresenceRef, { isOnline: true, last_changed: serverTimestamp() });
        // Set my status to offline when I disconnect
        onDisconnect(myPresenceRef).set({ isOnline: false, last_changed: serverTimestamp() });
      }
    });

  }, [database, user]);

  useEffect(() => {
    if (!database || !uid) return;

    // Reference to the presence status of the user we are interested in
    const presenceRef = ref(database, `status/${uid}`);
    
    const unsubscribe = onValue(presenceRef, (snap) => {
      const status = snap.val();
      if (status) {
        setIsOnline(status.isOnline);
        setLastSeen(status.last_changed);
      } else {
        setIsOnline(false);
        setLastSeen(null);
      }
    });

    return () => unsubscribe();
  }, [database, uid]);

  return { isOnline, lastSeen };
}
