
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
import { Sparkles, Upload } from 'lucide-react';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

export function ShareTalentDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <Sparkles className="mr-2 h-4 w-4" />
          Share your talent
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>Showcase Your Talent</DialogTitle>
          <DialogDescription>
            Share a video or image of your talent with the community.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="talent-title">Title</Label>
            <Input id="talent-title" placeholder="e.g., My Piano Cover of 'Clair de Lune'" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
                <Label htmlFor="talent-category">Category</Label>
                 <Select defaultValue="art">
                    <SelectTrigger id="talent-category">
                        <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="art">Art</SelectItem>
                        <SelectItem value="music">Music</SelectItem>
                        <SelectItem value="performance">Performance</SelectItem>
                        <SelectItem value="mini-skits">Mini Skits</SelectItem>
                        <SelectItem value="puppet-show">Puppet Show</SelectItem>
                        <SelectItem value="story-telling">Story Telling</SelectItem>
                        <SelectItem value="magic">Magic</SelectItem>
                        <SelectItem value="comedy">Comedy</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                </Select>
            </div>
             <div className="grid gap-2">
                <Label htmlFor="talent-media">Upload Media</Label>
                <Input id="talent-media" type="file" />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="talent-description">Description</Label>
            <Textarea
              id="talent-description"
              placeholder="Tell us a bit about your talent and what you're sharing."
              className="min-h-[100px]"
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">
            <Upload className="mr-2 h-4 w-4" />
            Share Now
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
