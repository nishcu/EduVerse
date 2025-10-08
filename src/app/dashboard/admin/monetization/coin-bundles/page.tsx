
'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getCoinBundlesAction, saveCoinBundleAction, deleteCoinBundleAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Loader2, MoreHorizontal, PlusCircle, Banknote, Trash2 } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Skeleton } from '@/components/ui/skeleton';


export type CoinBundle = {
    id: string;
    coins: number;
    price: number;
};

const bundleSchema = z.object({
  coins: z.coerce.number().int().positive("Coins must be a positive number."),
  price: z.coerce.number().int().positive("Price must be a positive number."),
});

function BundleDialog({ bundle, onSave, children }: { bundle?: CoinBundle | null, onSave: (c: CoinBundle) => void, children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof bundleSchema>>({
    resolver: zodResolver(bundleSchema),
  });

  useEffect(() => {
    if (isOpen) {
        if (bundle) {
            form.reset({
                coins: bundle.coins,
                price: bundle.price,
            });
        } else {
            form.reset({
                coins: undefined,
                price: undefined,
            });
        }
    }
  }, [bundle, form, isOpen]);

  const onSubmit = async (values: z.infer<typeof bundleSchema>) => {
    const result = await saveCoinBundleAction({
      id: bundle?.id,
      ...values,
    });

    if (result.success && result.data) {
      onSave(result.data as CoinBundle);
      toast({ title: "Bundle Saved", description: `The bundle has been saved.` });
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
          <DialogTitle>{bundle ? 'Edit Coin Bundle' : 'Create New Coin Bundle'}</DialogTitle>
          <DialogDescription>Define the number of coins and the price in real currency.</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
             <FormField control={form.control} name="coins" render={({ field }) => (
                <FormItem><FormLabel>Number of Coins</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
             )} />
            <FormField control={form.control} name="price" render={({ field }) => (
                <FormItem><FormLabel>Price (₹)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <DialogFooter className='pt-4'>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Bundle
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}


export default function CoinBundlesPage() {
    const [bundles, setBundles] = useState<CoinBundle[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        async function fetchBundles() {
            const result = await getCoinBundlesAction();
            if (result.success) {
                setBundles(result.data);
            } else {
                toast({ variant: 'destructive', title: "Error", description: result.error });
            }
            setLoading(false);
        }
        fetchBundles();
    }, [toast]);

    const handleSave = (savedBundle: CoinBundle) => {
        setBundles(prev => {
            const index = prev.findIndex(c => c.id === savedBundle.id);
            if (index > -1) {
                const newBundles = [...prev];
                newBundles[index] = savedBundle;
                return newBundles.sort((a,b) => a.price - b.price);
            }
            return [...prev, savedBundle].sort((a,b) => a.price - b.price);
        });
    }

    const handleDelete = async (bundleId: string) => {
        if (!window.confirm("Are you sure you want to delete this bundle?")) return;
        const result = await deleteCoinBundleAction(bundleId);
        if(result.success) {
            setBundles(prev => prev.filter(c => c.id !== bundleId));
            toast({ title: "Bundle Deleted", description: "The coin bundle has been permanently removed." });
        } else {
            toast({ variant: 'destructive', title: "Error", description: result.error });
        }
    }


    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Banknote className="h-10 w-10 text-primary" />
                    <div>
                    <h1 className="font-headline text-4xl font-bold">Coin Bundles</h1>
                    <p className="text-muted-foreground">
                        Define coin packages that users can purchase with real money.
                    </p>
                    </div>
                </div>
                 <BundleDialog onSave={handleSave}>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" /> Add New Bundle
                    </Button>
                </BundleDialog>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                 {loading && Array.from({length: 4}).map((_, i) => (
                    <Card key={i}><CardHeader><Skeleton className="h-6 w-3/4" /></CardHeader><CardContent><Skeleton className="h-8 w-1/2" /></CardContent><CardFooter><Skeleton className="h-10 w-full" /></CardFooter></Card>
                ))}
                {!loading && bundles.map(bundle => (
                    <Card key={bundle.id} className="flex flex-col shadow-lg text-center">
                        <CardHeader>
                            <CardTitle className="font-headline text-3xl text-primary">{bundle.coins.toLocaleString('en-IN')} Coins</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow">
                             <p className="text-2xl font-bold text-foreground">for ₹{bundle.price}</p>
                        </CardContent>
                        <CardFooter className="gap-2">
                             <BundleDialog bundle={bundle} onSave={handleSave}>
                                 <Button variant="outline" className="w-full">Edit</Button>
                             </BundleDialog>
                            <Button variant="destructive" size="icon" onClick={() => handleDelete(bundle.id)}><Trash2 className="h-4 w-4" /></Button>
                        </CardFooter>
                    </Card>
                ))}
                 {!loading && (
                     <BundleDialog onSave={handleSave}>
                        <Card className="flex flex-col items-center justify-center border-2 border-dashed h-full min-h-52 cursor-pointer hover:bg-secondary">
                            <CardContent className="text-center p-6">
                                <PlusCircle className="h-8 w-8 text-muted-foreground mx-auto mb-2"/>
                                <p className="font-semibold">Add New Bundle</p>
                                <p className="text-sm text-muted-foreground mt-1">Create a new coin package.</p>
                            </CardContent>
                        </Card>
                    </BundleDialog>
                 )}
            </div>
        </div>
    )
}
