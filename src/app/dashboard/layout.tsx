
'use client';

import { DashboardHeader } from '@/components/dashboard-header';
import { DashboardSidebar } from '@/components/dashboard-sidebar';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { useUser, useDoc, useMemoFirebase, useFirestore } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

function RoleBasedRedirect({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userDocRef);

  useEffect(() => {
    const isLoading = isUserLoading || isProfileLoading;
    if (!isLoading && userProfile) {
      if (userProfile.role === 'parent') {
        router.replace('/dashboard/parental-controls');
      }
    }
  }, [isUserLoading, isProfileLoading, userProfile, router]);
  
  const isLoading = isUserLoading || (user && isProfileLoading);

  if (isLoading) {
    return <div className="flex h-screen w-full items-center justify-center">Loading...</div>;
  }
  
  // For students or if role is not yet determined, show the intended children
  if (userProfile?.role === 'student') {
    return <>{children}</>;
  }
  
  // Fallback for parent role while redirecting
  if (userProfile?.role === 'parent') {
      return <div className="flex h-screen w-full items-center justify-center">Redirecting to parent dashboard...</div>;
  }

  return <>{children}</>;
}


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isUserLoading } = useUser();
   const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userDocRef);

  const isLoading = isUserLoading || isProfileLoading;

  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <DashboardSidebar userRole={userProfile?.role} isLoading={isLoading} />
        <SidebarInset>
          <div className="flex h-full flex-col">
            <DashboardHeader userRole={userProfile?.role} />
            <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
               <RoleBasedRedirect>
                    {children}
                </RoleBasedRedirect>
            </main>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
