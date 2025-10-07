
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useUser, useMemoFirebase, useFirestore, useDoc } from "@/firebase";
import { doc } from "firebase/firestore";
import { ChatMessages } from "@/components/chat/chat-messages";
import { ChatInput } from "@/components/chat/chat-input";
import { useParams } from "next/navigation";

export default function StudyRoomPage() {
    const params = useParams();
    const roomId = params.id as string;
    const { user } = useUser();
    const firestore = useFirestore();

    const studyRoomRef = useMemoFirebase(() => {
        if (!firestore || !roomId) return null;
        return doc(firestore, "studyRooms", roomId);
    }, [firestore, roomId]);

    const { data: studyRoom, isLoading } = useDoc(studyRoomRef);
  
    if (!user) {
        return <div>Loading...</div>
    }

  return (
    <div className="flex flex-col h-[calc(100vh_-_theme(spacing.24))] space-y-4">
      <div className="flex items-center gap-4">
        <Button asChild variant="outline" size="icon">
          <Link href="/dashboard/study-rooms">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="font-headline text-2xl md:text-4xl font-bold">{isLoading ? 'Loading...' : studyRoom?.name}</h1>
          <p className="text-muted-foreground">
            Welcome to the {studyRoom?.subject} study room.
          </p>
        </div>
      </div>
      <Card className="flex-1 flex flex-col">
        <CardContent className="p-0 flex-1 flex flex-col">
            <ChatMessages chatRef={studyRoomRef} currentUser={user} />
            <ChatInput chatRef={studyRoomRef} currentUser={user} />
        </CardContent>
      </Card>
    </div>
  );
}
