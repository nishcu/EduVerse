
'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, BookOpen, Loader2 } from "lucide-react";
import type { PartnerCourse } from "@/lib/partner-content-data";
import { enrollInCourseAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function PartnerCourseCard({ course }: { course: PartnerCourse }) {
    const { toast } = useToast();
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    const handleEnroll = async () => {
        setIsLoading(true);
        const result = await enrollInCourseAction(course.id);
        setIsLoading(false);

        if (result.success) {
            toast({
                title: "Enrollment Successful!",
                description: `You have enrolled in "${course.title}".`,
            });
            router.push('/dashboard/my-classes');
        } else {
            toast({
                variant: 'destructive',
                title: "Enrollment Failed",
                description: result.error,
            })
        }
    }

    return (
        <Card className="shadow-md hover:shadow-lg transition-shadow">
            <CardHeader>
                <div className="flex items-start justify-between">
                    <CardTitle className="font-headline text-lg">{course.title}</CardTitle>
                    <Badge variant="secondary">{course.subject}</Badge>
                </div>
                <CardDescription className="line-clamp-2">{course.description}</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="mr-2 h-4 w-4" />
                    <span>Duration: {course.duration}</span>
                </div>
            </CardContent>
            <CardFooter>
                <Button className="w-full" onClick={handleEnroll} disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <BookOpen className="mr-2 h-4 w-4" />}
                    Enroll Now
                </Button>
            </CardFooter>
        </Card>
    );
}
