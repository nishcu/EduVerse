
'use client';

import { DashboardHeader } from '@/components/dashboard-header';
import { DashboardSidebar } from '@/components/dashboard-sidebar';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { useUser, useDoc, useMemoFirebase, useFirestore } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const pathname = usePathname();

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userDocRef);

  const isLoading = isUserLoading || isProfileLoading;

  useEffect(() => {
    if (!isLoading && !user) {
        router.replace('/');
        return;
    }

    if (userProfile) {
        if (userProfile.role === 'parent' && !pathname.startsWith('/dashboard/parental-controls') && pathname !== '/dashboard/profile') {
            router.replace('/dashboard/parental-controls');
        } else if (userProfile.role === 'admin' && !pathname.startsWith('/dashboard/admin')) {
            router.replace('/dashboard/admin');
        }
    }
  }, [isLoading, user, userProfile, router, pathname]);
  
  if (isLoading || !user || !userProfile) {
     return (
        <SidebarProvider>
          <div className="flex min-h-screen">
            <DashboardSidebar userRole={userProfile?.role} isLoading={true} />
            <SidebarInset>
              <div className="flex h-full flex-col">
                <DashboardHeader userRole={userProfile?.role} />
                <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
                   <div className="flex h-screen w-full items-center justify-center">
                    {userProfile?.role === 'parent' ? 'Redirecting to parent dashboard...' : (userProfile?.role === 'admin' ? 'Redirecting to admin panel...' : 'Loading...')}
                   </div>
                </main>
              </div>
            </SidebarInset>
          </div>
        </SidebarProvider>
      );
  }

  // Prevent student/parent from accessing admin pages & vice-versa
  if (userProfile.role === 'admin' && !pathname.startsWith('/dashboard/admin')) {
    return <div className="flex h-screen w-full items-center justify-center">Redirecting to admin panel...</div>
  }
  if (userProfile.role !== 'admin' && pathname.startsWith('/dashboard/admin')) {
      router.replace('/dashboard');
      return <div className="flex h-screen w-full items-center justify-center">Access Denied. Redirecting...</div>
  }
   if (userProfile.role === 'parent' && !pathname.startsWith('/dashboard/parental-controls') && pathname !== '/dashboard/profile') {
      return <div className="flex h-screen w-full items-center justify-center">Redirecting to parent dashboard...</div>;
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
