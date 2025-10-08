
'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, BookOpen } from "lucide-react";
import type { PartnerCourse } from "@/lib/partner-content-data";

export function PartnerCourseCard({ course }: { course: PartnerCourse }) {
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
                <Button className="w-full">
                    <BookOpen className="mr-2 h-4 w-4" />
                    Enroll Now
                </Button>
            </CardFooter>
        </Card>
    );
}
