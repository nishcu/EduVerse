
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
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
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import { Handshake, Loader2, Send, Zap } from 'lucide-react';

const partnerApplicationSchema = z.object({
  organizationName: z.string().min(2, "Organization name is required."),
  entityType: z.string({ required_error: "Please select an entity type." }),
  contactEmail: z.string().email("Please enter a valid email address."),
  message: z.string().min(10, "Please provide a brief message.").optional(),
});

type PartnerApplicationValues = z.infer<typeof partnerApplicationSchema>;

export function BecomePartnerDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<PartnerApplicationValues>({
    resolver: zodResolver(partnerApplicationSchema),
    defaultValues: {
        organizationName: "",
        contactEmail: "",
        message: "",
    },
  });

  const onSubmit = async (values: PartnerApplicationValues) => {
    setIsSubmitting(true);
    console.log("Partner Application Submitted:", values);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    setIsSubmitting(false);
    setIsOpen(false);
    form.reset();

    toast({
      title: "Application Sent!",
      description: "Thank you for your interest. Our partnerships team will contact you shortly.",
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="secondary"><Zap className="mr-2 h-4 w-4" /> Become a Partner</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>Become an EduVerse Partner</DialogTitle>
          <DialogDescription>
            Interested in reaching the next generation of learners? Fill out this form, and our team will get in touch.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="organizationName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Organization Name</FormLabel>
                  <FormControl><Input placeholder="e.g., Acme University" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
                <FormField
                control={form.control}
                name="entityType"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Type of Entity</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select an entity type" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="non-profit">Non-Profit</SelectItem>
                                <SelectItem value="educational-institution">Educational Institution</SelectItem>
                                <SelectItem value="corporation">Corporation</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                        </Select>
                    <FormMessage />
                    </FormItem>
                )}
                />
                 <FormField
                    control={form.control}
                    name="contactEmail"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Contact Email</FormLabel>
                        <FormControl><Input type="email" placeholder="contact@yourorg.com" {...field} /></FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                 />
            </div>
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Message (Optional)</FormLabel>
                  <FormControl><Textarea placeholder="Tell us a bit about your organization and goals..." {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit" disabled={isSubmitting}>
                 {isSubmitting ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Send className="mr-2 h-4 w-4" />
                )}
                Submit Application
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
