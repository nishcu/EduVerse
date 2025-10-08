
'use client';

import Link from 'next/link';
import { Bell, Search, Users } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAuth, useDoc, useFirestore, useMemoFirebase, useUser } from '@/firebase';
import { signOut } from 'firebase/auth';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { SidebarTrigger } from '@/components/ui/sidebar';
import Image from 'next/image';
import { Logo } from './logo';
import { doc } from 'firebase/firestore';
import { Skeleton } from './ui/skeleton';

export function DashboardHeader({ userRole }: { userRole?: 'student' | 'parent' | 'admin' }) {
  const auth = useAuth();
  const router = useRouter();

  const { user } = useUser();
  const firestore = useFirestore();
  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);
  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userDocRef);


  const handleLogout = async () => {
    try {
      // Sign out from Firebase client
      await signOut(auth);
      
      // Call the API route to destroy the session cookie
      await fetch('/api/auth/session', { method: 'POST' });

      // Redirect to the login page
      router.push('/');
    } catch (error) {
      console.error("Error during logout:", error);
    }
  };


  return (
    <header className="flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6">
        <div className="md:hidden">
            <SidebarTrigger />
        </div>
        <div className="hidden md:block">
            <Logo />
        </div>
      <div className="flex w-full items-center justify-end gap-4">
        {userRole === 'student' && userProfile && (
             <div className="ml-auto flex items-center gap-6">
                <Link href={`/dashboard/profile/${userProfile.handle}`} className="flex items-center gap-2 text-sm font-medium hover:text-primary">
                    <Users className="h-4 w-4" />
                    {isProfileLoading ? <Skeleton className="h-4 w-20" /> : <span><span className="font-bold">{userProfile?.following?.length || 0}</span> Following</span>}
                </Link>
                <Link href={`/dashboard/profile/${userProfile.handle}`} className="flex items-center gap-2 text-sm font-medium hover:text-primary">
                    <Users className="h-4 w-4" />
                    {isProfileLoading ? <Skeleton className="h-4 w-20" /> : <span><span className="font-bold">{userProfile?.followers?.length || 0}</span> Followers</span>}
                </Link>
            </div>
        )}
       
        <form className="ml-auto flex-initial">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search..."
              className="pl-8 sm:w-[200px] lg:w-[300px]"
            />
          </div>
        </form>
        <Button variant="ghost" size="icon" className="rounded-full">
            <Bell className="h-5 w-5"/>
            <span className="sr-only">Toggle notifications</span>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Avatar className="h-9 w-9">
                {userProfile?.avatarUrl && <Image src={userProfile.avatarUrl} alt="User avatar" width={36} height={36} />}
                <AvatarFallback>{userProfile?.name?.charAt(0) || 'U'}</AvatarFallback>
              </Avatar>
              <span className="sr-only">Toggle user menu</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild><Link href="/dashboard/profile">Profile</Link></DropdownMenuItem>
             {userRole === 'parent' && <DropdownMenuItem asChild><Link href="/dashboard/parental-controls">Parental Controls</Link></DropdownMenuItem>}
            <DropdownMenuItem asChild><Link href="/dashboard/support">Support</Link></DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
