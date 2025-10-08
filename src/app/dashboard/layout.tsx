
'use client';

import { DashboardHeader } from '@/components/dashboard-header';
import { DashboardSidebar } from '@/components/dashboard-sidebar';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { useUser, useDoc, useMemoFirebase, useFirestore } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const pathname = usePathname();
  const [effectiveRole, setEffectiveRole] = useState<'student' | 'parent' | 'admin' | undefined>();

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userDocRef);
  
  const superAdminUid = process.env.NEXT_PUBLIC_ADMIN_UID;
  const isSuperAdmin = user && user.uid === superAdminUid;
  const isLoading = isUserLoading || isProfileLoading;

  useEffect(() => {
    if (!isLoading && !user) {
        router.replace('/');
        return;
    }
    
    const role = isSuperAdmin ? 'admin' : userProfile?.role;
    setEffectiveRole(role);

    if (role) {
        if (role === 'parent' && !pathname.startsWith('/dashboard/parental-controls') && pathname !== '/dashboard/profile') {
            router.replace('/dashboard/parental-controls');
        } else if (role === 'admin' && !pathname.startsWith('/dashboard/admin')) {
            router.replace('/dashboard/admin');
        }
    }
  }, [isLoading, user, userProfile, router, pathname, isSuperAdmin]);
  
  if (isLoading || !user || !effectiveRole) {
     return (
        <SidebarProvider>
          <div className="flex min-h-screen">
            <DashboardSidebar userRole={effectiveRole} isLoading={true} />
            <SidebarInset>
              <div className="flex h-full flex-col">
                <DashboardHeader userRole={effectiveRole} />
                <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
                   <div className="flex h-[calc(100vh_-_theme(spacing.16))] w-full items-center justify-center">
                     Loading...
                   </div>
                </main>
              </div>
            </SidebarInset>
          </div>
        </SidebarProvider>
      );
  }

  // Prevent student/parent from accessing admin pages & vice-versa
  if (effectiveRole === 'admin' && !pathname.startsWith('/dashboard/admin')) {
    return <div className="flex h-screen w-full items-center justify-center">Redirecting to admin panel...</div>
  }
  if (effectiveRole !== 'admin' && pathname.startsWith('/dashboard/admin')) {
      router.replace('/dashboard');
      return <div className="flex h-screen w-full items-center justify-center">Access Denied. Redirecting...</div>
  }
   if (effectiveRole === 'parent' && !pathname.startsWith('/dashboard/parental-controls') && pathname !== '/dashboard/profile') {
      return <div className="flex h-screen w-full items-center justify-center">Redirecting to parent dashboard...</div>;
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <DashboardSidebar userRole={effectiveRole} isLoading={isLoading} />
        <SidebarInset>
          <div className="flex h-full flex-col">
            <DashboardHeader userRole={effectiveRole} />
            <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
               {children}
            </main>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
