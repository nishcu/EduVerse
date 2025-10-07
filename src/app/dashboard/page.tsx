
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Activity,
  Award,
  BookOpen,
  BrainCircuit,
  DollarSign,
  Gamepad2,
  Sparkles,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const dashboardCards = [
  {
    title: 'Knowledge Points',
    value: '1,250',
    icon: BrainCircuit,
    description: '+50 this week',
    color: 'text-blue-500',
  },
  {
    title: 'Wallet Balance',
    value: '$42.50',
    icon: DollarSign,
    description: 'View transactions',
    link: '/dashboard/wallet',
    color: 'text-green-500',
  },
  {
    title: 'Recent Achievements',
    value: '3',
    icon: Award,
    description: 'Word Ninja Master',
    color: 'text-yellow-500',
  },
  {
    title: 'Active Study Rooms',
    value: '2',
    icon: Users,
    description: 'Join a room',
    link: '/dashboard/study-rooms',
    color: 'text-purple-500',
  },
];

const featureCards = [
  { title: 'Brain Lab', icon: Sparkles, link: '/dashboard/ai-tools' },
  { title: 'My Classes', icon: BookOpen, link: '/dashboard/my-classes' },
  { title: 'Games', icon: Gamepad2, link: '/dashboard/games' },
  { title: 'Your Posts', icon: Activity, link: '/dashboard/profile' },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-4xl font-bold tracking-tight">
          Welcome back, Alex!
        </h1>
        <p className="text-muted-foreground">
          Here&apos;s a snapshot of your learning journey today.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {dashboardCards.map((card) => (
          <Card key={card.title} className="shadow-lg transition-transform hover:scale-105">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
              <card.icon className={`h-5 w-5 ${card.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{card.value}</div>
              <p className="text-xs text-muted-foreground">
                {card.link ? <Link href={card.link} className="hover:underline">{card.description}</Link> : card.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Quick Access</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            {featureCards.map((feature) => (
              <Link href={feature.link} key={feature.title} className="group">
                <Card className="flex h-full flex-col items-center justify-center p-6 text-center transition-colors hover:bg-secondary">
                  <feature.icon className="mb-2 h-10 w-10 text-primary transition-transform group-hover:scale-110" />
                  <p className="font-semibold">{feature.title}</p>
                </Card>
              </Link>
            ))}
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Continue Learning</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="flex items-center justify-between rounded-lg bg-secondary p-4">
                <div>
                    <h3 className="font-semibold">Introduction to Algebra</h3>
                    <p className="text-sm text-muted-foreground">Lesson 3 of 10</p>
                </div>
                <Button asChild><Link href="/dashboard/my-classes/course-1">Resume</Link></Button>
             </div>
             <div className="flex items-center justify-between rounded-lg bg-secondary p-4">
                <div>
                    <h3 className="font-semibold">Word Ninja Practice</h3>
                    <p className="text-sm text-muted-foreground">Daily Challenge</p>
                </div>
                <Button asChild><Link href="/dashboard/games">Play</Link></Button>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
