
'use client';

import { BookOpen, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import Link from 'next/link';
import { allCourses } from '@/lib/my-classes-data';
import { Button } from '@/components/ui/button';
import { useUser, useCollection, useMemoFirebase } from '@/firebase';
import { useFirestore } from '@/firebase/provider';
import { collection, query, orderBy } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

export default function MyClassesPage() {
    const { user } = useUser();
    const firestore = useFirestore();

    const enrollmentsQuery = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        return query(collection(firestore, 'users', user.uid, 'enrollments'), orderBy('lastAccessed', 'desc'));
    }, [firestore, user]);

    const { data: enrollments, isLoading } = useCollection(enrollmentsQuery);

    const enrolledCourses = enrollments?.map(enrollment => {
        const course = allCourses.find(c => c.id === enrollment.id); // Firestore doc id is courseId now
        if (!course) return null;

        const progress = Math.round(((enrollment.completedLessons?.length || 0) / course.lessons.length) * 100);
        return {
            ...course,
            progress,
            isCompleted: progress === 100
        }
    }).filter(Boolean);


  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <BookOpen className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold">My Classes</h1>
          <p className="text-muted-foreground">
            Your personal space for all enrolled courses and learning materials.
          </p>
        </div>
      </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading && Array.from({length: 3}).map((_, i) => (
            <Card key={i}>
                <CardHeader>
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent className='space-y-4'>
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                    <Skeleton className="h-4 w-full mt-4" />
                </CardContent>
                <CardFooter>
                    <Skeleton className="h-10 w-full" />
                </CardFooter>
            </Card>
        ))}
        {!isLoading && enrolledCourses?.map(course => {
          if (!course) return null;
          return (
            <Card key={course.id} className="shadow-md hover:shadow-xl transition-shadow flex flex-col">
              <CardHeader>
                <div className="flex items-start justify-between">
                    <div>
                        <CardTitle className="font-headline text-xl">{course.title}</CardTitle>
                        <CardDescription>By {course.tutorName}</CardDescription>
                    </div>
                    {course.isCompleted && <CheckCircle className="h-6 w-6 text-green-500" />}
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground mb-4">{course.description}</p>
                <div className="space-y-2">
                    <Progress value={course.progress} />
                    <p className="text-xs text-muted-foreground">{course.progress}% complete</p>
                </div>
              </CardContent>
              <CardFooter>
                 <Button asChild className="w-full">
                    <Link href={`/dashboard/my-classes/${course.id}`}>
                        {course.isCompleted ? "Review Course" : "Continue Course"}
                    </Link>
                 </Button>
              </CardFooter>
            </Card>
          );
        })}
       </div>

       {!isLoading && enrolledCourses?.length === 0 && (
            <Card>
                <CardContent className="p-12 text-center">
                    <p className="text-lg text-muted-foreground">You are not enrolled in any classes yet.</p>
                    <Button asChild className="mt-4">
                        <Link href="/dashboard/subjects">Explore Subjects</Link>
                    </Button>
                </CardContent>
            </Card>
       )}

    </div>
  );
}
