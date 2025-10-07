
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
import { Textarea } from './ui/textarea';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from './ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from '@/hooks/use-toast';
import { Handshake } from 'lucide-react';

const allSubjects = [
  "Mathematics", "Science", "English", "History", "Geography", "Biology",
  "Chemistry", "Physics", "Computer Science", "Art", "Music", "Mythology",
  "Entertainment", "General Knowledge", "Current Affairs", "Environmental Science",
  "Civics", "Economics", "Cooking", "Games & Challenges", "Other"
];

const becomeTutorSchema = z.object({
  bio: z.string().min(50, 'Bio must be at least 50 characters long.'),
  subjects: z.array(z.string()).min(1, 'Please select at least one subject.'),
});


export function BecomeTutorDialog() {
  const form = useForm<z.infer<typeof becomeTutorSchema>>({
    resolver: zodResolver(becomeTutorSchema),
    defaultValues: {
      bio: '',
      subjects: [],
    }
  });

  const onSubmit = (values: z.infer<typeof becomeTutorSchema>) => {
    console.log('Tutor Application Submitted:', values);
    toast({
      title: "Application Sent!",
      description: "Your application to become a tutor has been submitted for review.",
    });
    // Here you would typically call a server action to save the application
    // and update the user's role upon approval.
    // For now, we just log it and show a success message.
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary"><Handshake className="mr-2 h-4 w-4" /> Become a Tutor</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle>Become a Tutor</DialogTitle>
          <DialogDescription>
            Share your knowledge, help others learn, and earn rewards.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 py-4">
            <FormField
              control={form.control}
              name="bio"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Bio</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Tell students about your expertise, teaching style, and why you want to be a tutor. (Min. 50 characters)"
                      className="min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="subjects"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Subjects You Can Teach</FormLabel>
                  <Controller
                    control={form.control}
                    name="subjects"
                    render={({ field: { onChange, value } }) => (
                        <Select onValueChange={(val) => onChange([...(value || []), val])}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select subjects..." />
                            </SelectTrigger>
                            <SelectContent className="max-h-60">
                            {allSubjects.map(subject => (
                                <SelectItem key={subject} value={subject} disabled={value?.includes(subject)}>
                                {subject}
                                </SelectItem>
                            ))}
                            </SelectContent>
                        </Select>
                    )}
                   />
                  <div className="mt-2 flex flex-wrap gap-2">
                    {field.value?.map(subject => (
                      <div key={subject} className="flex items-center gap-1 bg-secondary text-secondary-foreground rounded-full px-2 py-0.5 text-sm">
                        {subject}
                        <button type="button" onClick={() => field.onChange(field.value.filter(s => s !== subject))} className="text-muted-foreground hover:text-foreground">
                          &times;
                        </button>
                      </div>
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button type="submit">Submit Application</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
