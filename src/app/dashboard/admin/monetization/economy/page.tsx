
'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Star, Save } from 'lucide-react';
import { getEconomySettingsAction, updateEconomySettingsAction } from '@/app/actions';

const economySettingsSchema = z.object({
  pointsForPost: z.coerce.number().int().min(0, "Must be a positive number"),
  pointsForQuiz: z.coerce.number().int().min(0, "Must be a positive number"),
  rewardForGameWin: z.coerce.number().int().min(0, "Must be a positive number"),
  costForGamePlay: z.coerce.number().int().min(0, "Must be a positive number"),
  pointsForDailySession: z.coerce.number().int().min(0, "Must be a positive number"),
  pointsForHelping: z.coerce.number().int().min(0, "Must be a positive number"),
  pointsForAITask: z.coerce.number().int().min(0, "Must be a positive number"),
});

type EconomySettingsFormValues = z.infer<typeof economySettingsSchema>;

const earningFields: { name: keyof EconomySettingsFormValues; label: string; description: string }[] = [
    { name: 'pointsForPost', label: 'Points for New Post', description: 'Awarded when a user creates a new post.' },
    { name: 'pointsForQuiz', label: 'Points for Quiz Completion', description: 'Awarded for successfully completing a quiz.' },
    { name: 'rewardForGameWin', label: 'Reward for Game Win', description: 'Awarded for winning a game in the arcade.' },
    { name: 'pointsForDailySession', label: 'Daily Session Bonus', description: 'Bonus points for completing all daily brain-lab games.' },
    { name: 'pointsForHelping', label: 'Points for Helping Others', description: 'Awarded for a helpful answer in a Study Room.' },
];

const spendingFields: { name: keyof EconomySettingsFormValues; label: string; description: string }[] = [
    { name: 'pointsForAITask', label: 'Cost per AI Task', description: 'Deducted when a user generates a task in the Brain Lab.' },
    { name: 'costForGamePlay', label: 'Cost per Game Play', description: 'Deducted for each game played in the arcade.' },
];


export default function EconomyManagementPage() {
  const { toast } = useToast();
  const [isLoadingData, setIsLoadingData] = useState(true);

  const form = useForm<EconomySettingsFormValues>({
    resolver: zodResolver(economySettingsSchema),
    defaultValues: {
      pointsForPost: 0,
      pointsForQuiz: 0,
      rewardForGameWin: 0,
      costForGamePlay: 0,
      pointsForDailySession: 0,
      pointsForHelping: 0,
      pointsForAITask: 0,
    },
  });

  useEffect(() => {
    async function fetchSettings() {
      setIsLoadingData(true);
      const result = await getEconomySettingsAction();
      if (result.success && result.data) {
        form.reset(result.data);
      } else {
        toast({
            variant: "destructive",
            title: "Error",
            description: result.error || "Could not load economy settings.",
        })
      }
      setIsLoadingData(false);
    }
    fetchSettings();
  }, [form, toast]);

  const onSubmit = async (values: EconomySettingsFormValues) => {
    const result = await updateEconomySettingsAction(values);

    if (result.success) {
      toast({
        title: 'Settings Saved',
        description: 'The platform economy settings have been updated.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Star className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold">Point Economy</h1>
          <p className="text-muted-foreground">Control points awarded and redeemed for activities across the platform.</p>
        </div>
      </div>
      <Card>
        <CardContent className='pt-6'>
            {isLoadingData ? (
                 <div className="flex items-center justify-center h-96">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            ) : (
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-12">
                        <div>
                            <h2 className="text-xl font-semibold font-headline mb-1">Earning Points</h2>
                            <p className="text-muted-foreground text-sm mb-6">Define how many Knowledge Coins users earn for completing tasks.</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {earningFields.map(({ name, label, description }) => (
                                    <FormField
                                        key={name}
                                        control={form.control}
                                        name={name}
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>{label}</FormLabel>
                                                <FormControl>
                                                    <Input type="number" placeholder="e.g., 50" {...field} />
                                                </FormControl>
                                                <p className='text-sm text-muted-foreground'>{description}</p>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                ))}
                            </div>
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold font-headline mb-1">Spending Points</h2>
                            <p className="text-muted-foreground text-sm mb-6">Set the cost for using premium features or playing games.</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {spendingFields.map(({ name, label, description }) => (
                                    <FormField
                                        key={name}
                                        control={form.control}
                                        name={name}
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>{label}</FormLabel>
                                                <FormControl>
                                                    <Input type="number" placeholder="e.g., 5" {...field} />
                                                </FormControl>
                                                <p className='text-sm text-muted-foreground'>{description}</p>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                ))}
                            </div>
                        </div>


                        <Button type="submit" disabled={form.formState.isSubmitting}>
                            {form.formState.isSubmitting ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                <Save className="mr-2 h-4 w-4" />
                            )}
                            Save Changes
                        </Button>
                    </form>
                </Form>
            )}
        </CardContent>
      </Card>
    </div>
  );
}

    