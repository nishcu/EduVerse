
'use client';

import { BookOpen, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import Link from 'next/link';
import { allCourses, enrollments as allEnrollments } from '@/lib/my-classes-data';
import { Button } from '@/components/ui/button';

export default function MyClassesPage() {

    const enrolledCourses = allEnrollments.map(enrollment => {
        const course = allCourses.find(c => c.id === enrollment.courseId);
        if (!course) return null;

        const progress = Math.round((enrollment.completedLessons.length / course.lessons.length) * 100);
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
        {enrolledCourses.map(course => {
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

       {enrolledCourses.length === 0 && (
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
