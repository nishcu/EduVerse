
import { ContestCard } from "@/components/contest-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy } from "lucide-react";

const mockContests = [
  {
    id: "1",
    title: "Annual Science Fair",
    description: "Showcase your most innovative science project. Open to all grades.",
    status: "Live",
    endDate: "2023-12-31",
  },
  {
    id: "2",
    title: "Creative Writing Challenge",
    description: "Submit your best short story or poem. The theme is 'The Future'.",
    status: "Live",
    endDate: "2023-11-30",
  },
  {
    id: "3",
    title: "Math Olympiad",
    description: "Test your problem-solving skills against the best in the school.",
    status: "Upcoming",
    startDate: "2024-01-15",
  },
];

export default function ContestsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Trophy className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold">Contests</h1>
          <p className="text-muted-foreground">
            Test your skills and win amazing prizes.
          </p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <h2 className="font-headline text-3xl font-bold mb-6">Current & Upcoming</h2>
            <div className="space-y-6">
                {mockContests.map(contest => (
                    <ContestCard key={contest.id} contest={contest} />
                ))}
            </div>
        </div>
        <div className="lg:col-span-1">
            <Card className="shadow-lg sticky top-8">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">About Contests</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-muted-foreground">
                    <p>Contests on EduVerse Architect run throughout the year, with winners announced at the end of each academic session.</p>
                    <p>Your participation in quizzes, challenges, the Talent Hub, and general community engagement is automatically considered for various awards. No separate entry is needed for most contests!</p>
                    <p>Keep an eye on the leaderboards to track your progress and see how you stack up against your peers. Good luck!</p>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
