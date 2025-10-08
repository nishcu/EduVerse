
'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Activity,
  Award,
  BookOpen,
  BrainCircuit,
  Coins,
  Gamepad2,
  Sparkles,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useUser, useDoc, useCollection, useMemoFirebase } from '@/firebase';
import { doc, collection, query, orderBy, limit, getDoc } from 'firebase/firestore';
import { useFirestore } from '@/firebase/provider';
import { Skeleton } from '@/components/ui/skeleton';
import { useEffect, useState } from 'react';

const featureCards = [
  { title: 'Brain Lab', icon: Sparkles, link: '/dashboard/ai-tools' },
  { title: 'My Classes', icon: BookOpen, link: '/dashboard/my-classes' },
  { title: 'Games', icon: Gamepad2, link: '/dashboard/games' },
  { title: 'Your Posts', icon: Activity, link: '/dashboard/profile' },
];

function DashboardGreeting({ name }: { name: string | null | undefined }) {
  return (
    <div>
      <h1 className="font-headline text-4xl font-bold tracking-tight">
        Welcome back, {name || 'Learner'}!
      </h1>
      <p className="text-muted-foreground">
        Here&apos;s a snapshot of your learning journey today.
      </p>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, description, link, color, isLoading }: {
  title: string;
  value: string | number;
  icon: React.ElementType;
  description: string;
  link?: string;
  color: string;
  isLoading: boolean;
}) {
  return (
    <Card className="shadow-lg transition-transform hover:scale-105">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className={`h-5 w-5 ${color}`} />
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <>
            <Skeleton className="h-8 w-24 mb-1" />
            <Skeleton className="h-4 w-32" />
          </>
        ) : (
          <>
            <div className="text-3xl font-bold">{value}</div>
            <p className="text-xs text-muted-foreground">
              {link ? <Link href={link} className="hover:underline">{description}</Link> : description}
            </p>
          </>
        )}
      </CardContent>
    </Card>
  )
}

function ContinueLearning({ userId }: { userId: string }) {
    const firestore = useFirestore();
    const [lastCourse, setLastCourse] = useState<any>(null);
    const [isCourseLoading, setIsCourseLoading] = useState(true);

    const latestEnrollmentQuery = useMemoFirebase(() => {
        if (!firestore || !userId) return null;
        return query(
            collection(firestore, 'users', userId, 'enrollments'),
            orderBy('lastAccessed', 'desc'),
            limit(1)
        );
    }, [firestore, userId]);

    const { data: latestEnrollment, isLoading: isEnrollmentLoading } = useCollection(latestEnrollmentQuery);
    
    useEffect(() => {
        const fetchCourse = async () => {
            if (latestEnrollment && latestEnrollment.length > 0) {
                const lastCourseId = latestEnrollment[0]?.courseId;
                if(lastCourseId) {
                    const courseRef = doc(firestore, 'courses', lastCourseId);
                    const courseSnap = await getDoc(courseRef);
                    if (courseSnap.exists()) {
                        setLastCourse({ ...courseSnap.data(), id: courseSnap.id });
                    }
                }
            }
            setIsCourseLoading(false);
        };

        if (!isEnrollmentLoading) {
            fetchCourse();
        }
    }, [latestEnrollment, isEnrollmentLoading, firestore]);
    
    const isLoading = isEnrollmentLoading || isCourseLoading;

    if (isLoading) {
        return (
            <div className="flex items-center justify-between rounded-lg bg-secondary p-4">
                <div className='flex-1'>
                    <Skeleton className="h-5 w-48 mb-2" />
                    <Skeleton className="h-4 w-24" />
                </div>
                <Skeleton className="h-10 w-24" />
            </div>
        )
    }

    if (!lastCourse) {
        return (
            <div className="flex items-center justify-between rounded-lg bg-secondary p-4">
                <div>
                    <h3 className="font-semibold">Explore a Course</h3>
                    <p className="text-sm text-muted-foreground">Start your learning journey.</p>
                </div>
                <Button asChild><Link href="/dashboard/my-classes">Browse</Link></Button>
            </div>
        )
    }
    
    const enrollment = latestEnrollment?.[0];
    const progress = enrollment && lastCourse?.lessons?.length ? Math.round((enrollment.completedLessons.length / lastCourse.lessons.length) * 100) : 0;

    return (
        <div className="flex items-center justify-between rounded-lg bg-secondary p-4">
            <div>
                <h3 className="font-semibold">{lastCourse.title}</h3>
                <p className="text-sm text-muted-foreground">
                    {progress}% complete
                </p>
            </div>
            <Button asChild><Link href={`/dashboard/my-classes/${lastCourse.id}`}>Resume</Link></Button>
        </div>
    )
}


export default function DashboardPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userData, isLoading: isUserDocLoading } = useDoc(userDocRef);

  const isLoading = isUserLoading || isUserDocLoading;

  const dashboardCards = [
    {
      title: 'Knowledge Points',
      value: userData?.knowledgePoints?.toLocaleString('en-US') || '0',
      icon: BrainCircuit,
      description: '+0 this week',
      color: 'text-blue-500',
    },
    {
      title: 'Wallet Balance',
      value: userData?.wallet?.toLocaleString('en-US') || '0',
      icon: Coins,
      description: 'View transactions',
      link: '/dashboard/wallet',
      color: 'text-green-500',
    },
    {
      title: 'Achievements',
      value: userData?.achievements?.length || '0',
      icon: Award,
      description: 'View all achievements',
      link: '/dashboard/profile',
      color: 'text-yellow-500',
    },
    // This would require a more complex query, so we'll keep it static for now
    {
      title: 'Active Study Rooms',
      value: '2',
      icon: Users,
      description: 'Join a room',
      link: '/dashboard/study-rooms',
      color: 'text-purple-500',
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      {isLoading ? <Skeleton className="h-10 w-96" /> : <DashboardGreeting name={userData?.name} />}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {dashboardCards.map((card) => (
          <StatCard key={card.title} {...card} isLoading={isLoading} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Quick Access</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            {featureCards.map((feature) => (
              <Link href={feature.link} key={feature.title} className="group">
                <Card className="flex h-full flex-col items-center justify-center p-6 text-center transition-colors hover:bg-secondary">
                  <feature.icon className="mb-2 h-10 w-10 text-primary transition-transform group-hover:scale-110" />
                  <p className="font-semibold">{feature.title}</p>
                </Card>
              </Link>
            ))}
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Continue Learning</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             {user && <ContinueLearning userId={user.uid} />}
             <div className="flex items-center justify-between rounded-lg bg-secondary p-4">
                <div>
                    <h3 className="font-semibold">Word Ninja Practice</h3>
                    <p className="text-sm text-muted-foreground">Daily Challenge</p>
                </div>
                <Button asChild><Link href="/dashboard/games">Play</Link></Button>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
