
'use client';

import { useState, useEffect } from 'react';
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Heart, MessageCircle, MoreVertical, Share2, ShieldAlert, Loader2 } from "lucide-react";
import Image from "next/image";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { formatDistanceToNow } from "date-fns";
import { getUserPostsAction } from "@/app/actions";
import { useUser } from '@/firebase';

export function UserPosts() {
    const { user } = useUser();
    const [posts, setPosts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            if (user) {
                setLoading(true);
                const result = await getUserPostsAction(user.uid);
                if (result.success) {
                    setPosts(result.data);
                }
                setLoading(false);
            }
        }
        fetchPosts();
    }, [user]);

    if (loading) {
        return <div className="flex justify-center p-8"><Loader2 className="animate-spin" /></div>
    }

    if (posts.length === 0) {
        return (
            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle className="font-headline">My Posts</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground text-center py-8">You haven't made any posts yet.</p>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card className="shadow-lg">
            <CardHeader>
                <CardTitle className="font-headline">My Posts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                {posts.map(post => {
                    const postTimestamp = post.createdAt ? new Date(post.createdAt) : new Date();

                    return (
                        <Card key={post.id} className="shadow-md overflow-hidden">
                            <CardHeader className="flex flex-row items-start gap-4 p-4">
                                <Avatar>
                                    {post.authorAvatarUrl && <Image src={post.authorAvatarUrl} alt={post.authorName} width={40} height={40} />}
                                    <AvatarFallback>{post.authorName.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold">{post.authorName}</span>
                                        <span className="text-sm text-muted-foreground">@{post.authorHandle}</span>
                                        <span className="text-sm text-muted-foreground">· {formatDistanceToNow(postTimestamp, { addSuffix: true })}</span>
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
                                    <span>{post.likes}</span>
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
            </CardContent>
        </Card>
    );
}
