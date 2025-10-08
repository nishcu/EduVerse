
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
import { Loader2, Star, Save, Coins } from 'lucide-react';
import { getEconomySettingsAction, updateEconomySettingsAction, type EconomySettings } from '@/app/actions';

const economySettingsSchema = z.object({
  pointsForCreatingEvent: z.coerce.number().int().min(0),
  pointsForJoiningEvent: z.coerce.number().int().min(0),
  pointsForAskingQuestion: z.coerce.number().int().min(0),
  pointsForAnsweringQuestion: z.coerce.number().int().min(0),
  pointsForVideoPost: z.coerce.number().int().min(0),
  pointsForCreatingQuiz: z.coerce.number().int().min(0),
  rewardForGameWin: z.coerce.number().int().min(0),
  costForGamePlay: z.coerce.number().int().min(0),
  costForAITask: z.coerce.number().int().min(0),
  costForAIFeed: z.coerce.number().int().min(0),
  costForAIRecommendations: z.coerce.number().int().min(0),
  costForAITranslation: z.coerce.number().int().min(0),
});

type EconomySettingsFormValues = z.infer<typeof economySettingsSchema>;

const earningFields: { name: keyof EconomySettingsFormValues; label: string; description: string }[] = [
    { name: 'pointsForCreatingEvent', label: 'Creating an Event', description: 'User creates a new study room or debate.' },
    { name: 'pointsForJoiningEvent', label: 'Joining an Event', description: 'Host earns for each student that joins.' },
    { name: 'pointsForAskingQuestion', label: 'Asking a Question', description: 'User posts a new question in the Q&A feed.' },
    { name: 'pointsForAnsweringQuestion', label: 'Answering a Question', description: 'User provides a reply to a question.' },
    { name: 'pointsForVideoPost', label: 'Creating a Video Post', description: 'For posting an entertainment or educational video.' },
    { name: 'pointsForCreatingQuiz', label: 'Creating a Quiz/Game', description: 'User creates new learning activities.' },
    { name: 'rewardForGameWin', label: 'Winning a Brain Game', description: 'Awarded for winning a brain game.' },
];

const spendingFields: { name: keyof EconomySettingsFormValues; label: string; description: string }[] = [
    { name: 'costForGamePlay', label: 'Playing a Game', description: 'Cost for one play of any brain game.' },
    { name: 'costForAITask', label: 'AI Task Generation', description: 'Deducted for generating a creative task in the Brain Lab.'},
    { name: 'costForAIFeed', label: 'AI "For You" Feed', description: 'Deducted for getting personalized content recommendations.' },
    { name: 'costForAIRecommendations', label: 'AI Recommendations', description: 'Deducted for using special AI recommendation features.' },
    { name: 'costForAITranslation', label: 'Language Translation', description: 'Deducted for using AI-powered language translation.' },
];


export default function EconomyManagementPage() {
  const { toast } = useToast();
  const [isLoadingData, setIsLoadingData] = useState(true);

  const form = useForm<EconomySettingsFormValues>({
    resolver: zodResolver(economySettingsSchema),
    defaultValues: {
      pointsForCreatingEvent: 0,
      pointsForJoiningEvent: 0,
      pointsForAskingQuestion: 0,
      pointsForAnsweringQuestion: 0,
      pointsForVideoPost: 0,
      pointsForCreatingQuiz: 0,
      rewardForGameWin: 0,
      costForGamePlay: 0,
      costForAITask: 0,
      costForAIFeed: 0,
      costForAIRecommendations: 0,
      costForAITranslation: 0,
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
          <h1 className="font-headline text-4xl font-bold">Points System</h1>
          <p className="text-muted-foreground">Control how users earn and spend Knowledge Coins across the platform.</p>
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
                            <h2 className="text-xl font-semibold font-headline mb-1 flex items-center gap-2">
                                <Star className="h-5 w-5 text-yellow-500" />
                                Knowledge Coin Earnings
                            </h2>
                            <p className="text-muted-foreground text-sm mb-6">Define how many coins users earn for their contributions.</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                            <h2 className="text-xl font-semibold font-headline mb-1 flex items-center gap-2">
                                <Coins className="h-5 w-5 text-red-500" />
                                Coin Usage (Spending)
                            </h2>
                            <p className="text-muted-foreground text-sm mb-6">Set the coin cost for using special AI features.</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
