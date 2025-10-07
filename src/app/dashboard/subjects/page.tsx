
import Link from 'next/link';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import {
  Book,
  Atom,
  Languages,
  Landmark,
  Globe,
  Dna,
  FlaskConical,
  Calculator,
  Code,
  Paintbrush,
  Music,
  Scroll,
  Clapperboard,
  Lightbulb,
  Newspaper,
  Leaf,
  Scale,
  CookingPot,
  Gamepad2,
  LucideIcon,
  BookOpen
} from 'lucide-react';

const allSubjects = [
  "Mathematics", "Science", "English", "History", "Geography", "Biology",
  "Chemistry", "Physics", "Computer Science", "Art", "Music", "Mythology",
  "Entertainment", "General Knowledge", "Current Affairs", "Environmental Science",
  "Civics", "Economics", "Cooking", "Games & Challenges", "Other"
];

const iconMap: Record<string, LucideIcon> = {
  mathematics: Calculator,
  science: Atom,
  english: Languages,
  history: Landmark,
  geography: Globe,
  biology: Dna,
  chemistry: FlaskConical,
  physics: Atom,
  'computer-science': Code,
  art: Paintbrush,
  music: Music,
  mythology: Scroll,
  entertainment: Clapperboard,
  'general-knowledge': Lightbulb,
  'current-affairs': Newspaper,
  'environmental-science': Leaf,
  civics: Scale,
  economics: Scale,
  cooking: CookingPot,
  'games-challenges': Gamepad2,
};

export default function SubjectsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <BookOpen className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold">Explore Subjects</h1>
          <p className="text-muted-foreground">
            Find your favorite topics and discover new areas of interest.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {allSubjects.map((subject) => {
          const subjectKey = subject.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
          const Icon = iconMap[subjectKey] || Book;

          return (
            <Link href={`/dashboard/subjects/${subjectKey}`} key={subject} className="group">
              <Card className="h-full transform transition-all hover:-translate-y-1 hover:bg-primary/5 hover:shadow-xl">
                <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                  <Icon className="mb-4 h-10 w-10 text-primary transition-transform group-hover:scale-110" />
                  <CardTitle className="font-semibold text-base">{subject}</CardTitle>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
