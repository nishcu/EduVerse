
'use client';

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Heart, MessageSquare } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "./ui/badge";

type TalentEntry = {
    id: string;
    title: string;
    userId: string;
    author: string;
    avatarId: string;
    mediaId: string;
    likes: number;
    comments: number;
    category: string;
};

type TalentCardProps = {
  talent: TalentEntry;
};

export function TalentCard({ talent }: TalentCardProps) {
    const media = PlaceHolderImages.find(p => p.id === talent.mediaId);
    const avatar = PlaceHolderImages.find(p => p.id === talent.avatarId);

  return (
    <Card className="overflow-hidden shadow-lg transition-transform hover:scale-105">
      {media && (
        <div className="relative">
            <CardContent className="p-0">
                <Image
                    src={media.imageUrl}
                    alt={talent.title}
                    width={600}
                    height={400}
                    className="aspect-video w-full object-cover"
                    data-ai-hint={media.imageHint}
                />
            </CardContent>
            <Badge className="absolute top-2 right-2">{talent.category}</Badge>
        </div>
      )}
      <CardHeader className="flex-row items-center gap-3 p-4">
        <Avatar>
            {avatar && <Image src={avatar.imageUrl} alt={talent.author} width={40} height={40} data-ai-hint={avatar.imageHint} />}
            <AvatarFallback>{talent.author.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <h3 className="font-semibold leading-tight">{talent.title}</h3>
          <p className="text-sm text-muted-foreground">by @{talent.author}</p>
        </div>
      </CardHeader>
      <CardFooter className="flex justify-around p-2 pt-0">
         <Button variant="ghost" className="flex items-center gap-2 text-muted-foreground">
            <Heart className="h-4 w-4" />
            <span>{talent.likes}</span>
        </Button>
        <Button variant="ghost" className="flex items-center gap-2 text-muted-foreground">
            <MessageSquare className="h-4 w-4" />
            <span>{talent.comments}</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
