
'use client';

import { ArrowLeft, CheckCircle, Circle, PlayCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { allCourses, enrollments as allEnrollments } from "@/lib/my-classes-data";
import { useParams, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useState } from "react";


export default function CoursePage() {
    const params = useParams();
    const router = useRouter();
    const courseId = params.id as string;
    
    const course = allCourses.find(c => c.id === courseId);
    // In a real app, this would come from the current user's data
    const enrollment = allEnrollments.find(e => e.courseId === courseId);

    const [completedLessons, setCompletedLessons] = useState(enrollment?.completedLessons || []);

    const toggleLessonCompletion = (lessonId: string) => {
        setCompletedLessons(prev => 
            prev.includes(lessonId) 
                ? prev.filter(id => id !== lessonId)
                : [...prev, lessonId]
        );
    }

    if (!course) {
        return (
             <div className="flex flex-col items-center justify-center h-full text-center">
                <h2 className="text-2xl font-bold">Course not found</h2>
                <p className="text-muted-foreground">This course may have been removed or the link is incorrect.</p>
                <Button asChild className="mt-4">
                    <Link href="/dashboard/my-classes">Go Back to My Classes</Link>
                </Button>
            </div>
        )
    }

    return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Button asChild variant="outline" size="icon" onClick={() => router.back()}>
            <Link href="/dashboard/my-classes">
                <ArrowLeft className="h-4 w-4" />
            </Link>
        </Button>
        <div>
          <h1 className="font-headline text-4xl font-bold">{course.title}</h1>
          <p className="text-muted-foreground">
            {course.description}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
             <Card>
                <CardHeader>
                    <CardTitle>Lessons</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    {course.lessons.map(lesson => {
                        const isCompleted = completedLessons.includes(lesson.id);
                        return (
                            <div key={lesson.id} 
                                 className={cn("flex items-center justify-between p-4 rounded-lg cursor-pointer transition-colors",
                                    isCompleted ? "bg-green-50 dark:bg-green-900/20" : "hover:bg-secondary/50"
                                )}
                                onClick={() => toggleLessonCompletion(lesson.id)}
                                >
                                <div className="flex items-center gap-4">
                                     {isCompleted ? <CheckCircle className="h-6 w-6 text-green-500"/> : <Circle className="h-6 w-6 text-muted-foreground" />}
                                    <div>
                                        <h3 className="font-semibold">{lesson.order}. {lesson.title}</h3>
                                        <p className="text-sm text-muted-foreground">{lesson.duration}</p>
                                    </div>
                                </div>
                                <Button variant="ghost" size="icon">
                                    <PlayCircle className="h-6 w-6 text-primary"/>
                                </Button>
                            </div>
                        )
                    })}
                </CardContent>
             </Card>
        </div>
        <div className="md:col-span-1">
            <Card>
                <CardHeader>
                    <CardTitle>About the Instructor</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                    {/* This would be populated with real tutor data */}
                    <p className="text-sm text-muted-foreground">Details about {course.tutorName} will be here.</p>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}

