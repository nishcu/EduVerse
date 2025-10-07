
'use client';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle, Send } from 'lucide-react';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

const subjects = [
  "Mathematics",
  "Science",
  "English",
  "History",
  "Geography",
  "Biology",
  "Chemistry",
  "Physics",
  "Computer Science",
  "Art",
  "Music",
  "Mythology",
  "Entertainment",
  "General Knowledge",
  "Current Affairs",
  "Environmental Science",
  "Civics",
  "Economics",
  "Cooking",
  "Games & Challenges",
  "Other"
];

export function CreatePostDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create Post
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>Create a New Post</DialogTitle>
          <DialogDescription>
            Share your thoughts, ask a question, or post a video.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="post-content">What's on your mind?</Label>
            <Textarea
              id="post-content"
              placeholder="Start typing..."
              className="min-h-[120px]"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
                <Label htmlFor="post-type">Post Type</Label>
                 <Select defaultValue="text">
                    <SelectTrigger id="post-type">
                        <SelectValue placeholder="Select post type" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="text">Text Post</SelectItem>
                        <SelectItem value="image">Image</SelectItem>
                        <SelectItem value="video">Video</SelectItem>
                        <SelectItem value="question">Question</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="grid gap-2">
                <Label htmlFor="post-subject">Subject</Label>
                <Select defaultValue="other">
                    <SelectTrigger id="post-subject">
                        <SelectValue placeholder="Select subject" />
                    </SelectTrigger>
                    <SelectContent>
                      {subjects.map((subject) => (
                        <SelectItem key={subject} value={subject.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}>
                          {subject}
                        </SelectItem>
                      ))}
                    </SelectContent>
                </Select>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">
            <Send className="mr-2 h-4 w-4" />
            Post
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
