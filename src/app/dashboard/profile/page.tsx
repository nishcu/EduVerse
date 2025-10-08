
'use client';
import { redirect } from 'next/navigation';
import { useUser } from '@/firebase';

export default function MyProfilePage() {
    const { user, isUserLoading } = useUser();

    if (isUserLoading) {
        return <div className="flex h-full w-full items-center justify-center">Loading...</div>;
    }

    if (!user) {
        redirect('/');
    }

    // This will redirect to the dynamic route for the logged-in user's own profile.
    // We need to fetch the handle from the user's profile document.
    // For now, we'll implement a temporary redirect and complete it in a future step
    // once we have the user's handle available client-side easily.
    // This is a common pattern when migrating from a static to a dynamic page.
    
    // A more robust solution would fetch the handle here.
    // For now, we redirect to a placeholder. In the next step, we'll fix this.
    redirect('/dashboard');

    return null;
}

    