
'use client';

import { useState, useEffect } from 'react';
import { getReportedPostsAction, dismissReportAction, deletePostAsAdminAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Book, Check, Loader2, MoreHorizontal, Trash2, XCircle } from "lucide-react";

type ReportedPost = {
  id: string;
  content: string;
  authorName: string;
  reportCount: number;
};

export default function ContentModerationPage() {
  const [reportedPosts, setReportedPosts] = useState<ReportedPost[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    async function fetchReportedPosts() {
      setLoading(true);
      const result = await getReportedPostsAction();
      if (result.success) {
        setReportedPosts(result.data as ReportedPost[]);
      } else {
        toast({ variant: 'destructive', title: 'Error', description: result.error });
      }
      setLoading(false);
    }
    fetchReportedPosts();
  }, [toast]);

  const handleDismiss = async (postId: string) => {
    const result = await dismissReportAction(postId);
    if (result.success) {
      setReportedPosts(prev => prev.filter(p => p.id !== postId));
      toast({ title: 'Report Dismissed', description: 'The post is no longer in the queue.' });
    } else {
      toast({ variant: 'destructive', title: 'Error', description: result.error });
    }
  };

  const handleDelete = async (postId: string) => {
    if (!window.confirm("Are you sure you want to permanently delete this post?")) return;
    const result = await deletePostAsAdminAction(postId);
    if (result.success) {
      setReportedPosts(prev => prev.filter(p => p.id !== postId));
      toast({ variant: 'destructive', title: 'Post Deleted', description: 'The post has been removed.' });
    } else {
      toast({ variant: 'destructive', title: 'Error', description: result.error });
    }
  };


  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Book className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold">Content Moderation</h1>
          <p className="text-muted-foreground">
            Review reported content to maintain a safe community.
          </p>
        </div>
      </div>
      <Card>
        <CardHeader>
            <CardTitle>Reported Content Queue</CardTitle>
            <CardDescription>This is where reported posts, comments, and talent hub entries will appear for review.</CardDescription>
        </CardHeader>
        <CardContent>
            {loading ? (
                <div className="flex items-center justify-center h-48">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            ) : reportedPosts.length === 0 ? (
                <div className="flex items-center justify-center h-48 border-2 border-dashed rounded-lg">
                    <p className="text-muted-foreground">The content moderation queue is currently empty.</p>
                </div>
            ) : (
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Content</TableHead>
                            <TableHead>Author</TableHead>
                            <TableHead>Reports</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {reportedPosts.map(post => (
                            <TableRow key={post.id}>
                                <TableCell className="max-w-sm">
                                    <p className="truncate">{post.content}</p>
                                </TableCell>
                                <TableCell>{post.authorName}</TableCell>
                                <TableCell>
                                    <Badge variant="destructive">{post.reportCount}</Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem onClick={() => handleDismiss(post.id)}>
                                                <Check className="mr-2 h-4 w-4" /> Dismiss Reports
                                            </DropdownMenuItem>
                                            <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(post.id)}>
                                                <Trash2 className="mr-2 h-4 w-4" /> Delete Post
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
