
'use client';
import { redirect } from 'next/navigation';
import { useUser, useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';

export default function MyProfilePage() {
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();

    const userDocRef = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        return doc(firestore, 'users', user.uid);
    }, [firestore, user]);

    const { data: userProfile, isLoading: isProfileLoading } = useDoc(userDocRef);

    const isLoading = isUserLoading || isProfileLoading;

    if (isLoading) {
        return <div className="flex h-full w-full items-center justify-center">Loading...</div>;
    }

    if (!user) {
        redirect('/');
        return null; // Add a return here to satisfy TypeScript
    }

    if (userProfile?.handle) {
        redirect(`/dashboard/profile/${userProfile.handle}`);
        return null; // Add a return here as well
    }
    
    // Fallback in case handle is not available, though it should be.
    // This could redirect to a settings page to prompt the user to create a handle.
    if (!isProfileLoading && !userProfile?.handle) {
         redirect('/dashboard');
    }

    return null;
}
