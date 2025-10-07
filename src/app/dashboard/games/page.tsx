import { FocusTapsGame } from "@/components/games/focus-taps-game";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Gamepad2, Swords } from "lucide-react";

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
        <Card className="shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Swords className="h-6 w-6 text-accent" />
              <CardTitle className="font-headline text-2xl">Word Ninja</CardTitle>
            </div>
            <CardDescription>Slice through letters to form words and defeat your opponents.</CardDescription>
          </CardHeader>
          <CardContent>
            {/* Placeholder for Word Ninja game */}
            <div className="flex aspect-video w-full items-center justify-center rounded-lg bg-secondary">
              <p className="text-muted-foreground">Word Ninja Coming Soon!</p>
            </div>
          </CardContent>
        </Card>
        
        <FocusTapsGame />

      </div>
    </div>
  )
}
