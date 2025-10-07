
'use client';

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ArrowRight, Calendar, Zap } from "lucide-react";

type Contest = {
    id: string;
    title: string;
    description: string;
    status: "Live" | "Upcoming" | "Finished";
    endDate?: string;
    startDate?: string;
};

export function ContestCard({ contest }: { contest: Contest }) {
    const isLive = contest.status === 'Live';

    return (
        <Card className="shadow-lg transition-transform hover:scale-[1.02] hover:shadow-xl">
            <CardHeader>
                <div className="flex items-start justify-between gap-4">
                    <CardTitle className="font-headline text-xl">{contest.title}</CardTitle>
                    <Badge className={cn(
                        isLive && "bg-red-500 text-white",
                        contest.status === 'Upcoming' && "bg-blue-500 text-white"
                    )}>
                        {isLive && <Zap className="mr-1.5 h-3 w-3" />}
                        {contest.status}
                    </Badge>
                </div>
                <CardDescription>{contest.description}</CardDescription>
            </CardHeader>
            <CardFooter className="flex justify-between items-center text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>
                        {isLive ? `Ends: ${contest.endDate}` : `Starts: ${contest.startDate}`}
                    </span>
                </div>
                <Button variant="ghost" size="sm">
                    View Leaderboard <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </CardFooter>
        </Card>
    );
}
