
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
import { Edit, Save } from 'lucide-react';
import { Textarea } from './ui/textarea';

// This should be replaced with the actual User type from your data model
type UserProfile = {
  name: string;
  handle: string;
  bio: string;
  avatarId: string;
  school: string;
  grade: string;
  medium: string[];
  interests: string[];
  parentEmail?: string;
};

export function EditProfileDialog({ user }: { user: UserProfile }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline"><Edit className="mr-2 h-4 w-4" /> Edit Profile</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>Edit Your Profile</DialogTitle>
          <DialogDescription>
            Make changes to your profile. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="handle" className="text-right">
              Pseudonym
            </Label>
            <Input id="handle" defaultValue={user.handle} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="avatarUrl" className="text-right">
              Avatar URL
            </Label>
            <Input id="avatarUrl" defaultValue={`https://picsum.photos/seed/${user.avatarId}/200/200`} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="bio" className="text-right">
              Bio
            </Label>
            <Textarea id="bio" defaultValue={user.bio} className="col-span-3" placeholder="Tell everyone a little about yourself" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="school" className="text-right">
              School
            </Label>
            <Input id="school" defaultValue={user.school} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="class" className="text-right">
              Class
            </Label>
            <Input id="class" defaultValue={user.grade} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="parentEmail" className="text-right">
              Parent's Email
            </Label>
            <Input id="parentEmail" type="email" defaultValue={user.parentEmail || ''} className="col-span-3" placeholder="parent@example.com" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="languages" className="text-right">
              Languages
            </Label>
            <Input id="languages" defaultValue={user.medium.join(', ')} className="col-span-3" placeholder="Enter languages separated by commas." />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="interests" className="text-right">
              Sports & Interests
            </Label>
            <Input id="interests" defaultValue={user.interests.join(', ')} className="col-span-3" placeholder="e.g., Cricket, Chess, Painting" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">
            <Save className="mr-2 h-4 w-4" />
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
