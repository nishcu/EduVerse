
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
import { Edit, Save } from 'lucide-react';
import { Textarea } from './ui/textarea';
import { useUser } from '@/firebase';
import { useFirestore } from '@/firebase/provider';
import { doc, setDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from './ui/form';
import { useState } from 'react';

// This should be replaced with the actual User type from your data model
type UserProfile = {
  id: string;
  name: string;
  handle: string;
  role: 'student' | 'parent';
  bio?: string;
  avatarUrl?: string;
  school?: string;
  grade?: string;
  syllabus?: string;
  medium?: string[];
  interests?: string[];
  parentEmail?: string;
};

const studentProfileSchema = z.object({
  name: z.string().min(1, "Name is required"),
  handle: z.string().min(3, "Username must be at least 3 characters"),
  bio: z.string().optional(),
  avatarUrl: z.string().url("Please enter a valid URL.").optional().or(z.literal('')),
  school: z.string().optional(),
  grade: z.string().optional(),
  syllabus: z.string().optional(),
  parentEmail: z.string().email("Please enter a valid email").optional().or(z.literal('')),
  interests: z.string().optional(),
});

const parentProfileSchema = z.object({
  name: z.string().min(1, "Name is required"),
  handle: z.string().min(3, "Username must be at least 3 characters"),
  bio: z.string().optional(),
  avatarUrl: z.string().url("Please enter a valid URL.").optional().or(z.literal('')),
});

const getProfileSchema = (role: 'student' | 'parent') => {
  return role === 'parent' ? parentProfileSchema : studentProfileSchema;
};


export function EditProfileDialog({ user }: { user: UserProfile }) {
  const { user: authUser } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);

  const form = useForm({
    resolver: zodResolver(getProfileSchema(user.role)),
    defaultValues: {
      name: user.name || '',
      handle: user.handle || '',
      bio: user.bio || '',
      avatarUrl: user.avatarUrl || '',
      // Student specific fields
      school: user.school || '',
      grade: user.grade || '',
      syllabus: user.syllabus || '',
      parentEmail: user.parentEmail || '',
      interests: user.interests?.join(', ') || '',
    },
  });

  const onSubmit = async (values: any) => {
    if (!authUser || !firestore) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "You must be logged in to edit your profile.",
      });
      return;
    }

    const userDocRef = doc(firestore, 'users', authUser.uid);
    
    try {
      // Only include student-specific fields if the user is a student
      const dataToSave = {
        name: values.name,
        handle: values.handle,
        bio: values.bio,
        avatarUrl: values.avatarUrl,
        ...(user.role === 'student' && {
            school: values.school,
            grade: values.grade,
            syllabus: values.syllabus,
            parentEmail: values.parentEmail,
            interests: values.interests ? values.interests.split(',').map((item:string) => item.trim()) : [],
        })
      };
      
      await setDoc(userDocRef, dataToSave, { merge: true });
      toast({
        title: "Profile Updated",
        description: "Your profile has been saved successfully.",
      });
      setIsOpen(false);
    } catch (error) {
      console.error("Error updating profile:", error);
      toast({
        variant: "destructive",
        title: "Update Failed",
        description: "Could not save your profile. Please try again.",
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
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
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4 max-h-[70vh] overflow-y-auto pr-2">
             <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="handle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Username</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="bio"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bio</FormLabel>
                  <FormControl><Textarea placeholder="Tell everyone a little about yourself" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="avatarUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Avatar URL</FormLabel>
                  <FormControl><Input placeholder="https://your-image-url.com/photo.jpg" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {user.role === 'student' && (
                <>
                    <div className='grid grid-cols-2 gap-4'>
                        <FormField
                        control={form.control}
                        name="school"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>School</FormLabel>
                            <FormControl><Input {...field} /></FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <FormField
                        control={form.control}
                        name="grade"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Class/Grade</FormLabel>
                            <FormControl><Input {...field} /></FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    </div>
                    <FormField
                        control={form.control}
                        name="syllabus"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Syllabus / Stream</FormLabel>
                            <FormControl><Input placeholder="e.g. CBSE, ICSE" {...field} /></FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="parentEmail"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Parent's Email</FormLabel>
                            <FormControl><Input type="email" placeholder="parent@example.com" {...field} /></FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="interests"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Sports & Interests</FormLabel>
                            <FormControl><Input placeholder="Enter interests separated by commas" {...field} /></FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </>
            )}

            <DialogFooter className="pt-4">
              <Button type="submit" disabled={form.formState.isSubmitting}>
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
