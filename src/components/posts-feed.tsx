import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Heart, MessageCircle, MoreVertical, Share2, ShieldAlert } from "lucide-react";
import Image from "next/image";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";

const posts = [
    {
        id: 1,
        author: "Dr. Evelyn Reed",
        handle: "evelyn_astro",
        avatarId: "user-avatar-1",
        time: "2h ago",
        content: "Just finished a simulation of a black hole's event horizon. The physics is mind-bending! What's a space topic that fascinates you all? #astrophysics #science",
        image: null,
        likes: 128,
        comments: 15,
        shares: 7,
        reportCount: 2,
    },
    {
        id: 2,
        author: "ArtStudent_Leo",
        handle: "leonardo_draws",
        avatarId: "user-avatar-2",
        time: "5h ago",
        content: "My latest project: a charcoal drawing of the Roman Colosseum. Tried to capture the texture and history. What do you think?",
        imageId: "post-image-1",
        likes: 342,
        comments: 45,
        shares: 22,
        reportCount: 12,
    },
    {
        id: 3,
        author: "Alex",
        handle: "alex_learner",
        avatarId: "user-avatar",
        time: "1d ago",
        content: "Just hit a new high score in Word Ninja! 🥷 My vocabulary is definitely getting a workout. Who wants to challenge me?",
        image: null,
        likes: 77,
        comments: 23,
        shares: 3,
        reportCount: 0,
    },
];

export function PostsFeed() {
    return (
        <div className="mx-auto max-w-2xl space-y-6">
            {posts.map(post => {
                const avatar = PlaceHolderImages.find(p => p.id === post.avatarId);
                const postImage = post.imageId ? PlaceHolderImages.find(p => p.id === post.imageId) : null;

                return (
                    <Card key={post.id} className="shadow-md overflow-hidden">
                        <CardHeader className="flex flex-row items-start gap-4 p-4">
                            <Avatar>
                                {avatar && <Image src={avatar.imageUrl} alt={post.author} width={40} height={40} data-ai-hint={avatar.imageHint} />}
                                <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <div className="flex items-center gap-2">
                                    <span className="font-bold">{post.author}</span>
                                    <span className="text-sm text-muted-foreground">@{post.handle}</span>
                                    <span className="text-sm text-muted-foreground">· {post.time}</span>
                                </div>
                                <p className="mt-1 text-sm">{post.content}</p>
                            </div>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                        <MoreVertical className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuItem>
                                        <ShieldAlert className="mr-2 h-4 w-4" />
                                        <span>Report Abuse</span>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </CardHeader>
                        {postImage && (
                            <CardContent className="p-0">
                                <Image src={postImage.imageUrl} alt="Post image" width={600} height={400} className="w-full h-auto object-cover" data-ai-hint={postImage.imageHint} />
                            </CardContent>
                        )}
                        <CardFooter className="p-2 flex justify-around">
                            <Button variant="ghost" className="flex items-center gap-2 text-muted-foreground">
                                <Heart className="h-4 w-4" />
                                <span>{post.likes}</span>
                            </Button>
                            <Button variant="ghost" className="flex items-center gap-2 text-muted-foreground">
                                <MessageCircle className="h-4 w-4" />
                                <span>{post.comments}</span>
                            </Button>
                            <Button variant="ghost" className="flex items-center gap-2 text-muted-foreground">
                                <Share2 className="h-4 w-4" />
                                <span>{post.shares}</span>
                            </Button>
                        </CardFooter>
                    </Card>
                );
            })}
        </div>
    );
}
