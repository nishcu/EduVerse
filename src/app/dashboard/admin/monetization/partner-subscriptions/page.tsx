
'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getPartnerSubscriptionPlansAction, savePartnerSubscriptionPlanAction, deletePartnerSubscriptionPlanAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Check, Handshake, Loader2, PlusCircle, Trash2 } from "lucide-react";
import { Skeleton } from '@/components/ui/skeleton';

export type PartnerSubscriptionPlan = {
    id: string;
    name: string;
    price: number;
    features: string[];
};

const planSchema = z.object({
  name: z.string().min(3, "Plan name is required."),
  price: z.coerce.number().int().positive("Price must be a positive number."),
  features: z.string().min(1, "Please list at least one feature."),
});

function PlanDialog({ plan, onSave, children }: { plan?: PartnerSubscriptionPlan | null, onSave: (c: PartnerSubscriptionPlan) => void, children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof planSchema>>({
    resolver: zodResolver(planSchema),
  });

  useEffect(() => {
    if (isOpen) {
        if (plan) {
            form.reset({
                name: plan.name,
                price: plan.price,
                features: plan.features.join('\n'),
            });
        } else {
            form.reset({
                name: '',
                price: undefined,
                features: '',
            });
        }
    }
  }, [plan, form, isOpen]);

  const onSubmit = async (values: z.infer<typeof planSchema>) => {
    const result = await savePartnerSubscriptionPlanAction({
      id: plan?.id,
      ...values,
      features: values.features.split('\n').filter(f => f.trim() !== ''),
    });

    if (result.success && result.data) {
      onSave(result.data as PartnerSubscriptionPlan);
      toast({ title: "Plan Saved", description: `The plan "${result.data.name}" has been saved.` });
      setIsOpen(false);
    } else {
      toast({ variant: "destructive", title: "Error", description: result.error });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{plan ? 'Edit Partner Plan' : 'Create New Partner Plan'}</DialogTitle>
          <DialogDescription>Define the details for the partner subscription plan.</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
             <FormField control={form.control} name="name" render={({ field }) => (
                <FormItem><FormLabel>Plan Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
             )} />
             <FormField control={form.control} name="price" render={({ field }) => (
                <FormItem><FormLabel>Price (₹ per month)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
             )} />
            <FormField control={form.control} name="features" render={({ field }) => (
                <FormItem><FormLabel>Features (one per line)</FormLabel><FormControl><Textarea className="min-h-[120px]" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <DialogFooter className='pt-4'>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Plan
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

export default function PartnerSubscriptionPlansPage() {
    const [plans, setPlans] = useState<PartnerSubscriptionPlan[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        async function fetchPlans() {
            const result = await getPartnerSubscriptionPlansAction();
            if (result.success) {
                setPlans(result.data);
            } else {
                toast({ variant: 'destructive', title: "Error", description: result.error });
            }
            setLoading(false);
        }
        fetchPlans();
    }, [toast]);

    const handleSave = (savedPlan: PartnerSubscriptionPlan) => {
        setPlans(prev => {
            const index = prev.findIndex(c => c.id === savedPlan.id);
            if (index > -1) {
                const newPlans = [...prev];
                newPlans[index] = savedPlan;
                return newPlans;
            }
            return [...prev, savedPlan];
        });
    }

    const handleDelete = async (planId: string) => {
        if (!window.confirm("Are you sure you want to delete this plan?")) return;
        const result = await deletePartnerSubscriptionPlanAction(planId);
        if(result.success) {
            setPlans(prev => prev.filter(c => c.id !== planId));
            toast({ title: "Plan Deleted", description: "The partner plan has been permanently removed." });
        } else {
            toast({ variant: 'destructive', title: "Error", description: result.error });
        }
    }

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Handshake className="h-10 w-10 text-primary" />
                    <div>
                    <h1 className="font-headline text-4xl font-bold">Partner Subscriptions</h1>
                    <p className="text-muted-foreground">
                        Create and manage subscription tiers for organizations.
                    </p>
                    </div>
                </div>
                 <PlanDialog onSave={handleSave}>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add New Plan
                    </Button>
                </PlanDialog>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {loading && Array.from({length: 2}).map((_, i) => (
                    <Card key={i}><CardHeader><Skeleton className="h-6 w-2/4" /><Skeleton className="h-8 w-1/3" /></CardHeader><CardContent><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-full mt-2" /></CardContent><CardFooter><Skeleton className="h-10 w-full" /></CardFooter></Card>
                ))}
                {!loading && plans.map(plan => (
                    <Card key={plan.id} className="flex flex-col shadow-lg">
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl">{plan.name}</CardTitle>
                            <CardDescription>
                                <span className="text-3xl font-bold text-foreground">₹{plan.price.toLocaleString('en-IN')}</span>
                                <span className="text-muted-foreground"> / month</span>
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow space-y-3">
                            <p className="font-semibold text-sm">Features:</p>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                {plan.features.map(feature => (
                                    <li key={feature} className="flex items-center gap-2">
                                        <Check className="h-4 w-4 text-green-500" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                        <CardFooter className="gap-2">
                            <PlanDialog plan={plan} onSave={handleSave}>
                                <Button variant="outline" className="w-full">Edit Plan</Button>
                            </PlanDialog>
                            <Button variant="destructive" size="icon" onClick={() => handleDelete(plan.id)}><Trash2 className="h-4 w-4" /></Button>
                        </CardFooter>
                    </Card>
                ))}
                 {!loading && (
                     <PlanDialog onSave={handleSave}>
                        <Card className="flex flex-col items-center justify-center border-2 border-dashed h-full min-h-[400px] cursor-pointer hover:bg-secondary">
                            <CardContent className="text-center p-6">
                                <PlusCircle className="h-8 w-8 text-muted-foreground mx-auto mb-2"/>
                                <p className="font-semibold">Add New Plan</p>
                                <p className="text-sm text-muted-foreground mt-1">Create a new partner subscription tier.</p>
                            </CardContent>
                        </Card>
                    </PlanDialog>
                 )}
            </div>
        </div>
    )
}
