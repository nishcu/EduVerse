
'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Star, MessageSquare } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from './ui/badge';

type Tutor = {
    id: string;
    name: string;
    handle: string;
    avatarId: string;
    subjects: string[];
    rating: number;
    bio: string;
};

type TutorCardProps = {
  tutor: Tutor;
};

export function TutorCard({ tutor }: TutorCardProps) {
    const avatar = PlaceHolderImages.find(p => p.id === tutor.avatarId);

  return (
    <Card className="flex flex-col shadow-lg transition-transform hover:scale-105 hover:shadow-xl">
      <CardHeader className="flex-col items-center text-center pb-4">
        <Avatar className="h-24 w-24 mb-4 border-4 border-primary">
            {avatar && <Image src={avatar.imageUrl} alt={tutor.name} width={96} height={96} data-ai-hint={avatar.imageHint} />}
            <AvatarFallback>{tutor.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className='relative'>
            <CardTitle className="font-headline text-xl">{tutor.name}</CardTitle>
            <CardDescription>@{tutor.handle}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-4 text-center">
        <div className="flex items-center justify-center gap-1 text-amber-500">
            <Star className="h-5 w-5 fill-current" />
            <span className="font-bold text-lg">{tutor.rating.toFixed(1)}</span>
        </div>
        <p className="text-sm text-muted-foreground px-4">
            {tutor.bio}
        </p>
        <div>
            <h4 className="font-semibold text-xs uppercase text-muted-foreground tracking-wider mb-2">Subjects</h4>
            <div className="flex flex-wrap justify-center gap-2">
                {tutor.subjects.map(subject => (
                    <Badge key={subject} variant="secondary">{subject}</Badge>
                ))}
            </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">
            <MessageSquare className="mr-2 h-4 w-4" />
            Message Tutor
        </Button>
      </CardFooter>
    </Card>
  );
}
