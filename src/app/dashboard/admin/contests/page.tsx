
'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format } from 'date-fns';
import { getContestsAction, saveContestAction, deleteContestAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { CalendarIcon, Coins, Loader2, MoreHorizontal, PlusCircle, Trophy, Trash2 } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

type Contest = {
    id: string;
    title: string;
    description: string;
    status: 'upcoming' | 'live' | 'finished';
    startDate: string;
    endDate: string;
    entryFee: number;
    prize: string;
};

const contestSchema = z.object({
  title: z.string().min(3, "Title is required."),
  description: z.string().min(10, "Description is required."),
  status: z.enum(['upcoming', 'live', 'finished']),
  startDate: z.date({ required_error: "Start date is required." }),
  endDate: z.date({ required_error: "End date is required." }),
  entryFee: z.coerce.number().int().min(0, "Entry fee cannot be negative.").default(0),
  prize: z.string().min(3, "Prize description is required."),
}).refine(data => data.endDate > data.startDate, {
  message: "End date must be after start date.",
  path: ["endDate"],
});

function ContestDialog({ contest, onSave, children }: { contest?: Contest | null, onSave: (c: Contest) => void, children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof contestSchema>>({
    resolver: zodResolver(contestSchema),
  });

  useEffect(() => {
    if (isOpen) {
        if (contest) {
        form.reset({
            title: contest.title,
            description: contest.description,
            status: contest.status,
            startDate: new Date(contest.startDate),
            endDate: new Date(contest.endDate),
            entryFee: contest.entryFee || 0,
            prize: contest.prize || '',
        });
        } else {
        form.reset({
            title: '',
            description: '',
            status: 'upcoming',
            startDate: undefined,
            endDate: undefined,
            entryFee: 0,
            prize: '',
        });
        }
    }
  }, [contest, form, isOpen]);

  const onSubmit = async (values: z.infer<typeof contestSchema>) => {
    const result = await saveContestAction({
      id: contest?.id,
      ...values,
      startDate: values.startDate.toISOString(),
      endDate: values.endDate.toISOString(),
    });

    if (result.success && result.data) {
      onSave(result.data as Contest);
      toast({ title: "Contest Saved", description: `"${result.data.title}" has been saved.` });
      setIsOpen(false);
    } else {
      toast({ variant: "destructive", title: "Error", description: result.error });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle>{contest ? 'Edit Contest' : 'Create New Contest'}</DialogTitle>
          <DialogDescription>Fill in the details for the contest below.</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4 max-h-[70vh] overflow-y-auto pr-2">
             <FormField control={form.control} name="title" render={({ field }) => (
                <FormItem><FormLabel>Title</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
             )} />
            <FormField control={form.control} name="description" render={({ field }) => (
                <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="entryFee" render={({ field }) => (
                    <FormItem><FormLabel>Entry Fee (Coins)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="prize" render={({ field }) => (
                    <FormItem><FormLabel>Prize</FormLabel><FormControl><Input placeholder="e.g. 5,000 Coins" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
            </div>
            <div className="grid grid-cols-3 gap-4">
                <FormField control={form.control} name="status" render={({ field }) => (
                    <FormItem><FormLabel>Status</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl>
                            <SelectContent>
                                <SelectItem value="upcoming">Upcoming</SelectItem>
                                <SelectItem value="live">Live</SelectItem>
                                <SelectItem value="finished">Finished</SelectItem>
                            </SelectContent>
                        </Select>
                    <FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="startDate" render={({ field }) => (
                    <FormItem className="flex flex-col"><FormLabel>Start Date</FormLabel>
                        <Popover><PopoverTrigger asChild>
                            <FormControl>
                                <Button variant={"outline"} className={cn("pl-3 text-left font-normal", !field.value && "text-muted-foreground")}>
                                    {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                            </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start"><Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus /></PopoverContent></Popover>
                    <FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="endDate" render={({ field }) => (
                    <FormItem className="flex flex-col"><FormLabel>End Date</FormLabel>
                        <Popover><PopoverTrigger asChild>
                            <FormControl>
                                <Button variant={"outline"} className={cn("pl-3 text-left font-normal", !field.value && "text-muted-foreground")}>
                                    {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                            </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start"><Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus /></PopoverContent></Popover>
                    <FormMessage /></FormItem>
                )} />
            </div>
            <DialogFooter className='pt-4'>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Contest
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

export default function ContestManagementPage() {
  const [contests, setContests] = useState<Contest[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    async function fetchContests() {
      const result = await getContestsAction();
      if (result.success) {
        setContests(result.data);
      } else {
        toast({ variant: 'destructive', title: "Error", description: result.error });
      }
      setLoading(false);
    }
    fetchContests();
  }, [toast]);

  const handleSave = (savedContest: Contest) => {
    setContests(prev => {
        const index = prev.findIndex(c => c.id === savedContest.id);
        if (index > -1) {
            const newContests = [...prev];
            newContests[index] = savedContest;
            return newContests.sort((a,b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());
        }
        return [savedContest, ...prev].sort((a,b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());
    });
  }

  const handleDelete = async (contestId: string) => {
    if (!window.confirm("Are you sure you want to delete this contest?")) return;

    const result = await deleteContestAction(contestId);
    if(result.success) {
        setContests(prev => prev.filter(c => c.id !== contestId));
        toast({ title: "Contest Deleted", description: "The contest has been permanently removed." });
    } else {
        toast({ variant: 'destructive', title: "Error", description: result.error });
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Trophy className="h-10 w-10 text-primary" />
          <div>
            <h1 className="font-headline text-4xl font-bold">Contest Management</h1>
            <p className="text-muted-foreground">Create, manage, and conclude platform-wide contests.</p>
          </div>
        </div>
        <ContestDialog onSave={handleSave}>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" /> Create New Contest
            </Button>
        </ContestDialog>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>All Contests</CardTitle>
          <CardDescription>A list of all contests in the system.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Dates</TableHead>
                <TableHead>Entry Fee</TableHead>
                <TableHead>Prize</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading && <TableRow><TableCell colSpan={6} className="h-24 text-center"><Loader2 className="h-6 w-6 animate-spin mx-auto" /></TableCell></TableRow>}
              {!loading && contests.map((contest) => (
                <TableRow key={contest.id}>
                  <TableCell className="font-medium">{contest.title}</TableCell>
                  <TableCell>
                    <Badge variant={contest.status === 'live' ? 'destructive' : 'secondary'}>
                      {contest.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{format(new Date(contest.startDate), "PP")} - {format(new Date(contest.endDate), "PP")}</TableCell>
                   <TableCell className="flex items-center gap-1">
                       <Coins className="h-4 w-4 text-amber-500" />
                       {contest.entryFee || 0}
                    </TableCell>
                  <TableCell>{contest.prize}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                         <ContestDialog contest={contest} onSave={handleSave}>
                            <div className='relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50'>
                                Edit
                            </div>
                        </ContestDialog>
                        <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(contest.id)}>
                          <Trash2 className="mr-2 h-4 w-4" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

    