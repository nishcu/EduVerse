import { FocusTapsGame } from "@/components/games/focus-taps-game";
import { MemoryMatchGame } from "@/components/games/memory-match-game";
import { Gamepad2 } from "lucide-react";

export default function GamesPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Gamepad2 className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold">Games</h1>
          <p className="text-muted-foreground">
            Sharpen your skills and have fun with our educational games.
          </p>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <MemoryMatchGame />
        <FocusTapsGame />
      </div>
    </div>
  )
}
