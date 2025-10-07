import { StudyRooms } from "@/components/study-rooms";
import { Users } from "lucide-react";

export default function StudyRoomsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Users className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold">Study Rooms</h1>
          <p className="text-muted-foreground">
            Collaborate and learn with your peers.
          </p>
        </div>
      </div>
      <StudyRooms />
    </div>
  );
}
