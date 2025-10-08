
'use client';

import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Activity, BookOpen, BrainCircuit, Gamepad2 } from "lucide-react";
import Image from "next/image";
import { viewChildActivityAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";

type Child = {
    id: string;
    name: string;
    grade: string;
    school: string;
    avatarId: string;
};

export function ChildView({ child }: { child: Child }) {
    const avatar = PlaceHolderImages.find(p => p.id === child.avatarId);
    const { toast } = useToast();

    const handleViewActivity = async () => {
        const result = await viewChildActivityAction(child.id);
         toast({
            title: result.success ? "Recent Activity" : "Error",
            description: result.success ? result.message : result.error,
            duration: result.success ? 9000 : 5000,
            variant: result.success ? "default" : "destructive"
        })
    }

    return (
        <Card className="shadow-lg h-full">
            <CardHeader className="items-center text-center">
                <Avatar className="h-24 w-24 border-4 border-primary">
                    {avatar && <Image src={avatar.imageUrl} alt="Child avatar" width={96} height={96} data-ai-hint={avatar.imageHint} />}
                    <AvatarFallback>{child.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <CardTitle className="font-headline text-2xl pt-2">{child.name}</CardTitle>
                <CardDescription>Grade {child.grade} - {child.school}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider text-center">
                    This Week&apos;s Stats
                </h3>
                <div className="space-y-3">
                    <div className="flex items-center justify-between rounded-lg bg-secondary p-3">
                        <div className="flex items-center gap-3">
                            <BrainCircuit className="h-5 w-5 text-blue-500" />
                            <span className="font-medium">Points Earned</span>
                        </div>
                        <span className="font-bold">1,250</span>
                    </div>
                     <div className="flex items-center justify-between rounded-lg bg-secondary p-3">
                        <div className="flex items-center gap-3">
                            <BookOpen className="h-5 w-5 text-green-500" />
                            <span className="font-medium">Lessons Completed</span>
                        </div>
                        <span className="font-bold">5</span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-secondary p-3">
                        <div className="flex items-center gap-3">
                            <Gamepad2 className="h-5 w-5 text-orange-500" />
                            <span className="font-medium">Games Played</span>
                        </div>
                        <span className="font-bold">12</span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-secondary p-3">
                        <div className="flex items-center gap-3">
                            <Activity className="h-5 w-5 text-purple-500" />
                            <span className="font-medium">Screen Time</span>
                        </div>
                        <span className="font-bold">10.5 hrs</span>
                    </div>
                </div>
                <Button variant="outline" className="w-full" onClick={handleViewActivity}>View Full Activity Log</Button>
            </CardContent>
        </Card>
    );
}
