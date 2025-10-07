
'use client';

import { PostsFeed } from "@/components/posts-feed";
import { Button } from "@/components/ui/button";
import { ArrowLeft, BookOpen } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

function SubjectHeader() {
  const params = useParams();
  const subject = typeof params.subject === 'string' ? params.subject : '';
  const formattedSubject = subject.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  return (
    <div className="flex items-center gap-4">
        <Button asChild variant="outline" size="icon">
          <Link href="/dashboard/subjects">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="font-headline text-4xl font-bold">{formattedSubject}</h1>
          <p className="text-muted-foreground">
            Posts, questions, and discussions about {formattedSubject}.
          </p>
        </div>
      </div>
  );
}


export default function IndividualSubjectPage() {
  return (
    <div className="space-y-8">
      <SubjectHeader />
      <div className="border-t border-border pt-8">
        <PostsFeed />
      </div>
    </div>
  );
}
