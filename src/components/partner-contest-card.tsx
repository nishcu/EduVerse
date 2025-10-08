
'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Trophy } from "lucide-react";
import type { PartnerContest } from "@/lib/partner-content-data";

export function PartnerContestCard({ contest }: { contest: PartnerContest }) {
    return (
        <Card className="shadow-md hover:shadow-lg transition-shadow">
            <CardHeader>
                <CardTitle className="font-headline text-lg">{contest.title}</CardTitle>
                <CardDescription className="line-clamp-2">{contest.description}</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="mr-2 h-4 w-4" />
                    <span>{contest.startDate} to {contest.endDate}</span>
                </div>
            </CardContent>
            <CardFooter>
                <Button variant="outline" className="w-full">
                    <Trophy className="mr-2 h-4 w-4" />
                    View Details
                </Button>
            </CardFooter>
        </Card>
    );
}
