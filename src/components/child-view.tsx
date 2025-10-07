import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Activity, BrainCircuit, DollarSign } from "lucide-react";
import Image from "next/image";

export function ChildView() {
    const avatar = PlaceHolderImages.find(p => p.id === 'user-avatar');

    return (
        <Card className="shadow-lg">
            <CardHeader className="items-center text-center">
                <Avatar className="h-24 w-24 border-4 border-primary">
                    {avatar && <Image src={avatar.imageUrl} alt="Child avatar" width={96} height={96} data-ai-hint={avatar.imageHint} />}
                    <AvatarFallback>AV</AvatarFallback>
                </Avatar>
                <CardTitle className="font-headline text-2xl pt-2">Alex</CardTitle>
                <CardDescription>Grade 8 - Spring Hills Middle</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider text-center">
                    This Week&apos;s Stats
                </h3>
                <div className="space-y-3">
                    <div className="flex items-center justify-between rounded-lg bg-secondary p-3">
                        <div className="flex items-center gap-3">
                            <BrainCircuit className="h-5 w-5 text-blue-500" />
                            <span className="font-medium">Knowledge Points</span>
                        </div>
                        <span className="font-bold">1,250</span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-secondary p-3">
                        <div className="flex items-center gap-3">
                            <DollarSign className="h-5 w-5 text-green-500" />
                            <span className="font-medium">Wallet Balance</span>
                        </div>
                        <span className="font-bold">$42.50</span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-secondary p-3">
                        <div className="flex items-center gap-3">
                            <Activity className="h-5 w-5 text-purple-500" />
                            <span className="font-medium">Screen Time</span>
                        </div>
                        <span className="font-bold">10.5 hrs</span>
                    </div>
                </div>
                <Button variant="outline" className="w-full">View Full Activity Log</Button>
            </CardContent>
        </Card>
    );
}
