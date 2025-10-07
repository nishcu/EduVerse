
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Heart, MessageCircle, MoreVertical, Share2, ShieldAlert } from "lucide-react";
import Image from "next/image";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { formatDistanceToNow } from "date-fns";
import { Skeleton } from "./ui/skeleton";

function PostSkeleton() {
    return (
        <Card className="shadow-md overflow-hidden">
            <CardHeader className="flex flex-row items-start gap-4 p-4">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-3 w-16" />
                    </div>
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                </div>
            </CardHeader>
            <CardFooter className="p-2 flex justify-around">
                <Skeleton className="h-8 w-20" />
                <Skeleton className="h-8 w-20" />
                <Skeleton className="h-8 w-20" />
            </CardFooter>
        </Card>
    )
}

export function PostsFeed() {
    const firestore = useFirestore();

    const postsQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'posts'), orderBy('createdAt', 'desc'));
    }, [firestore]);

    const { data: posts, isLoading } = useCollection(postsQuery);

    if (isLoading) {
        return (
            <div className="mx-auto max-w-2xl space-y-6">
                <PostSkeleton />
                <PostSkeleton />
            </div>
        )
    }

    return (
        <div className="mx-auto max-w-2xl space-y-6">
            {posts?.map(post => {
                const postTimestamp = post.createdAt?.toDate();
                return (
                    <Card key={post.id} className="shadow-md overflow-hidden">
                        <CardHeader className="flex flex-row items-start gap-4 p-4">
                            <Avatar>
                                {post.authorAvatarUrl && <Image src={post.authorAvatarUrl} alt={post.authorName} width={40} height={40} />}
                                <AvatarFallback>{post.authorName?.charAt(0) || 'U'}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <div className="flex items-center gap-2">
                                    <span className="font-bold">{post.authorName}</span>
                                    <span className="text-sm text-muted-foreground">@{post.authorHandle}</span>
                                    {postTimestamp && <span className="text-sm text-muted-foreground">· {formatDistanceToNow(postTimestamp, { addSuffix: true })}</span>}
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
                        {post.mediaUrl && (
                            <CardContent className="p-0">
                                <Image src={post.mediaUrl} alt="Post image" width={600} height={400} className="w-full h-auto object-cover" />
                            </CardContent>
                        )}
                        <CardFooter className="p-2 flex justify-around">
                            <Button variant="ghost" className="flex items-center gap-2 text-muted-foreground">
                                <Heart className="h-4 w-4" />
                                <span>{post.likes || 0}</span>
                            </Button>
                            <Button variant="ghost" className="flex items-center gap-2 text-muted-foreground">
                                <MessageCircle className="h-4 w-4" />
                                <span>{post.comments?.length || 0}</span>
                            </Button>
                            <Button variant="ghost" className="flex items-center gap-2 text-muted-foreground">
                                <Share2 className="h-4 w-4" />
                                <span>{post.shares || 0}</span>
                            </Button>
                        </CardFooter>
                    </Card>
                );
            })}
        </div>
    );
}
