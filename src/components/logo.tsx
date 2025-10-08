import { GraduationCap } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/dashboard" className={cn('flex items-center gap-2 text-primary', className)}>
      <GraduationCap className="h-8 w-8" />
      <span className="text-2xl font-headline font-bold">EduVerse</span>
    </Link>
  );
}
