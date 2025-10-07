
'use client';

import { ArrowLeft, CheckCircle, Circle, PlayCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { allCourses } from "@/lib/my-classes-data";
import { useParams, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useState, useMemo, useEffect } from "react";
import { useUser, useDoc, useMemoFirebase } from "@/firebase";
import { useFirestore } from "@/firebase/provider";
import { doc, updateDoc, arrayUnion, arrayRemove, serverTimestamp } from "firebase/firestore";


export default function CoursePage() {
    const params = useParams();
    const router = useRouter();
    const courseId = params.id as string;
    
    const course = allCourses.find(c => c.id === courseId);
    
    const { user } = useUser();
    const firestore = useFirestore();

    const enrollmentDocRef = useMemoFirebase(() => {
        if (!firestore || !user || !courseId) return null;
        return doc(firestore, 'users', user.uid, 'enrollments', courseId);
    }, [firestore, user, courseId]);

    const { data: enrollment, isLoading } = useDoc(enrollmentDocRef);

    const [completedLessons, setCompletedLessons] = useState<string[]>([]);

    useEffect(() => {
        if (enrollment) {
            setCompletedLessons(enrollment.completedLessons || []);
        }
    }, [enrollment]);

    // Update lastAccessed timestamp when the user visits the page
    useEffect(() => {
        if (enrollmentDocRef) {
            updateDoc(enrollmentDocRef, {
                lastAccessed: serverTimestamp()
            }).catch(console.error); // Best-effort update
        }
    }, [enrollmentDocRef]);

    const toggleLessonCompletion = async (lessonId: string) => {
        if (!enrollmentDocRef) return;

        const isCompleted = completedLessons.includes(lessonId);
        
        if (isCompleted) {
            await updateDoc(enrollmentDocRef, {
                completedLessons: arrayRemove(lessonId)
            });
        } else {
            await updateDoc(enrollmentDocRef, {
                completedLessons: arrayUnion(lessonId)
            });
        }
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
        <Button variant="outline" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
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
                    {isLoading && Array.from({length: course.lessons.length}).map((_, i) => (
                        <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
                            <div className="flex items-center gap-4">
                                <Skeleton className="h-6 w-6 rounded-full" />
                                <div className="space-y-2">
                                    <Skeleton className="h-4 w-48" />
                                    <Skeleton className="h-3 w-20" />
                                </div>
                            </div>
                            <Skeleton className="h-10 w-10" />
                        </div>
                    ))}
                    {!isLoading && course.lessons.map(lesson => {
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

    