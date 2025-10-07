import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function StudyRoomPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Button asChild variant="outline" size="icon">
          <Link href="/dashboard/study-rooms">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="font-headline text-4xl font-bold">Study Room</h1>
          <p className="text-muted-foreground">
            Welcome to room #{params.id}.
          </p>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Under Construction</CardTitle>
          <CardDescription>This study room is currently being built.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-64">
            <p className="text-lg">Chat, collaboration tools, and more are coming soon!</p>
            <p>Imagine a shared whiteboard, live chat, and resource sharing right here.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
