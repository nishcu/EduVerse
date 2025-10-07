
'use client';

import { ArrowLeft, CheckCircle, Circle, PlayCircle, Video } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { allCourses, type Lesson } from "@/lib/my-classes-data";
import { useParams, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useState, useMemo, useEffect } from "react";
import { useUser, useDoc, useMemoFirebase } from "@/firebase";
import { useFirestore } from "@/firebase/provider";
import { doc, updateDoc, arrayUnion, arrayRemove, serverTimestamp } from "firebase/firestore";
import { updateDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { Skeleton } from "@/components/ui/skeleton";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";


function LessonPlayer({ lesson, open, onOpenChange }: { lesson: Lesson | null; open: boolean, onOpenChange: (open: boolean) => void }) {
    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent className="w-full sm:max-w-4xl h-full flex flex-col p-0">
                {lesson && (
                    <>
                        <SheetHeader className="p-6">
                            <SheetTitle className="font-headline text-2xl">{lesson.title}</SheetTitle>
                            <SheetDescription>Duration: {lesson.duration}</SheetDescription>
                        </SheetHeader>
                        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 overflow-y-auto p-6">
                            <div className="md:col-span-2 bg-secondary rounded-lg flex items-center justify-center flex-col aspect-video">
                                <Video className="h-16 w-16 text-muted-foreground" />
                                <p className="text-muted-foreground mt-4">Video content will be displayed here.</p>
                            </div>
                            <div className="md:col-span-1">
                                <h3 className="font-bold text-lg mb-2">Lesson Notes</h3>
                                <div className="text-sm text-muted-foreground space-y-2">
                                    <p>This is where a transcript or detailed notes for '{lesson.title}' would appear.</p>
                                    <p>Students could follow along with the video content here.</p>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </SheetContent>
        </Sheet>
    )
}


export default function CoursePage() {
    const params = useParams();
    const router = useRouter();
    const courseId = params.id as string;
    
    const course = allCourses.find(c => c.id === courseId);
    
    const { user } = useUser();
    const firestore = useFirestore();

    const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);

    const enrollmentDocRef = useMemoFirebase(() => {
        if (!firestore || !user || !courseId) return null;
        return doc(firestore, 'users', user.uid, 'enrollments', courseId);
    }, [firestore, user, courseId]);

    const { data: enrollment, isLoading } = useDoc(enrollmentDocRef);

    useEffect(() => {
        if (enrollmentDocRef) {
            updateDoc(enrollmentDocRef, {
                lastAccessed: serverTimestamp()
            }).catch(console.error); 
        }
    }, [enrollmentDocRef]);

    const toggleLessonCompletion = async (lessonId: string) => {
        if (!enrollmentDocRef || !enrollment) return;

        const isCompleted = enrollment.completedLessons.includes(lessonId);
        
        const updatedLessons = isCompleted 
            ? arrayRemove(lessonId) 
            : arrayUnion(lessonId);

        updateDocumentNonBlocking(enrollmentDocRef, {
            completedLessons: updatedLessons
        });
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

    const completedLessons = enrollment?.completedLessons || [];

    return (
    <>
        <LessonPlayer lesson={activeLesson} open={!!activeLesson} onOpenChange={(isOpen) => !isOpen && setActiveLesson(null)} />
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
                                    className="flex items-center justify-between p-4 rounded-lg transition-colors hover:bg-secondary/50"
                                    >
                                    <div 
                                        className="flex items-center gap-4 cursor-pointer flex-1"
                                        onClick={() => toggleLessonCompletion(lesson.id)}
                                    >
                                        {isCompleted ? <CheckCircle className="h-6 w-6 text-green-500"/> : <Circle className="h-6 w-6 text-muted-foreground" />}
                                        <div>
                                            <h3 className={cn("font-semibold", isCompleted && "line-through text-muted-foreground")}>{lesson.order}. {lesson.title}</h3>
                                            <p className="text-sm text-muted-foreground">{lesson.duration}</p>
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="icon" onClick={() => setActiveLesson(lesson)}>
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
                        <p className="text-sm text-muted-foreground">Details about {course.tutorName} will be here.</p>
                    </CardContent>
                </Card>
            </div>
        </div>
        </div>
    </>
  );
}
