
'use client';

import { DashboardHeader } from '@/components/dashboard-header';
import { DashboardSidebar } from '@/components/dashboard-sidebar';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { useUser, useDoc, useMemoFirebase, useFirestore } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userDocRef);

  const isLoading = isUserLoading || isProfileLoading;

  useEffect(() => {
    if (!isLoading && !user) {
        router.replace('/');
    }
    if (!isLoading && userProfile?.role === 'parent') {
      // If the user is a parent and not already on the parental controls page, redirect them.
      // This check prevents an infinite redirect loop.
      if (window.location.pathname !== '/dashboard/parental-controls') {
        router.replace('/dashboard/parental-controls');
      }
    }
  }, [isLoading, user, userProfile, router]);
  
  if (!user && isLoading) {
    // This is the initial loading state before Firebase has determined the user's auth status.
    // We render the layout with skeletons to avoid hydration errors.
     return (
        <SidebarProvider>
          <div className="flex min-h-screen">
            <DashboardSidebar userRole={undefined} isLoading={true} />
            <SidebarInset>
              <div className="flex h-full flex-col">
                <DashboardHeader userRole={undefined} />
                <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
                   <div className="flex h-screen w-full items-center justify-center">Loading...</div>
                </main>
              </div>
            </SidebarInset>
          </div>
        </SidebarProvider>
      );
  }

  // If we are still loading the profile, or redirecting a parent, show a loading state within the layout
  if (isLoading || (userProfile?.role === 'parent' && window.location.pathname !== '/dashboard/parental-controls')) {
     return (
        <SidebarProvider>
          <div className="flex min-h-screen">
            <DashboardSidebar userRole={userProfile?.role} isLoading={isLoading} />
            <SidebarInset>
              <div className="flex h-full flex-col">
                <DashboardHeader userRole={userProfile?.role} />
                <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
                   <div className="flex h-screen w-full items-center justify-center">
                    {userProfile?.role === 'parent' ? 'Redirecting to parent dashboard...' : 'Loading...'}
                   </div>
                </main>
              </div>
            </SidebarInset>
          </div>
        </SidebarProvider>
      );
  }


  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <DashboardSidebar userRole={userProfile?.role} isLoading={isLoading} />
        <SidebarInset>
          <div className="flex h-full flex-col">
            <DashboardHeader userRole={userProfile?.role} />
            <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
               {children}
            </main>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
