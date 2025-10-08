
'use client';

import { useState, useEffect } from 'react';
import { getSubscriptionPlansAction, getCoinBundlesAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, CreditCard, Coins, Loader2, Star } from "lucide-react";
import { Skeleton } from '@/components/ui/skeleton';
import type { SubscriptionPlan } from '@/app/dashboard/admin/monetization/subscriptions/page';
import type { CoinBundle } from '@/app/dashboard/admin/monetization/coin-bundles/page';

function SubscriptionPlanCard({ plan }: { plan: SubscriptionPlan }) {
    const [isSubscribing, setIsSubscribing] = useState(false);
    const { toast } = useToast();

    const handleSubscribe = () => {
        setIsSubscribing(true);
        // Simulate API call
        setTimeout(() => {
            toast({
                title: "Subscribed!",
                description: `You are now subscribed to the ${plan.name} plan.`,
            });
            setIsSubscribing(false);
        }, 1500);
    }
    
    return (
        <Card className="flex flex-col shadow-lg border-primary border-2">
            <CardHeader>
                <CardTitle className="font-headline text-2xl text-primary flex items-center gap-2"><Star /> {plan.name}</CardTitle>
                <CardDescription>
                    <span className="text-3xl font-bold text-foreground">₹{plan.price}</span>
                    <span className="text-muted-foreground"> / month</span>
                </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-3">
                <p className="font-semibold text-sm">Includes:</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                    {plan.features.map(feature => (
                        <li key={feature} className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-green-500" />
                            <span>{feature}</span>
                        </li>
                    ))}
                </ul>
            </CardContent>
            <CardFooter>
                <Button className="w-full" onClick={handleSubscribe} disabled={isSubscribing}>
                    {isSubscribing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Upgrade to Pro
                </Button>
            </CardFooter>
        </Card>
    );
}

function CoinBundleCard({ bundle }: { bundle: CoinBundle }) {
    const [isPurchasing, setIsPurchasing] = useState(false);
    const { toast } = useToast();

    const handlePurchase = () => {
        setIsPurchasing(true);
        // Simulate API call
        setTimeout(() => {
            toast({
                title: "Purchase Complete!",
                description: `You have purchased ${bundle.coins.toLocaleString()} coins.`,
            });
            setIsPurchasing(false);
        }, 1500);
    }

    return (
        <Card className="flex flex-col shadow-lg text-center">
            <CardHeader>
                <CardTitle className="font-headline text-3xl text-primary">{bundle.coins.toLocaleString('en-IN')} Coins</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
                 <p className="text-2xl font-bold text-foreground">for ₹{bundle.price}</p>
            </CardContent>
            <CardFooter>
                <Button variant="secondary" className="w-full" onClick={handlePurchase} disabled={isPurchasing}>
                     {isPurchasing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Purchase
                </Button>
            </CardFooter>
        </Card>
    );
}

export default function BillingPage() {
    const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
    const [bundles, setBundles] = useState<CoinBundle[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        async function fetchData() {
            setLoading(true);
            try {
                const [plansResult, bundlesResult] = await Promise.all([
                    getSubscriptionPlansAction(),
                    getCoinBundlesAction()
                ]);

                if (plansResult.success) {
                    setPlans(plansResult.data);
                } else {
                    toast({ variant: 'destructive', title: "Error", description: plansResult.error });
                }

                if (bundlesResult.success) {
                    setBundles(bundlesResult.data.sort((a: CoinBundle,b: CoinBundle) => a.price - b.price));
                } else {
                    toast({ variant: 'destructive', title: "Error", description: bundlesResult.error });
                }
            } catch (error) {
                toast({ variant: 'destructive', title: "Error", description: "Failed to load billing information." });
            }
            setLoading(false);
        }
        fetchData();
    }, [toast]);
    
    return (
        <div className="space-y-12">
            <div className="flex items-center gap-4">
                <CreditCard className="h-10 w-10 text-primary" />
                <div>
                <h1 className="font-headline text-4xl font-bold">Billing & Subscriptions</h1>
                <p className="text-muted-foreground">
                    Upgrade your plan or purchase more Knowledge Coins.
                </p>
                </div>
            </div>
            
            <div className="space-y-6">
                 <h2 className="font-headline text-3xl font-bold">Subscription Plan</h2>
                 <div className="max-w-sm">
                    {loading && <Skeleton className="h-[400px] w-full" />}
                    {!loading && plans.length > 0 && <SubscriptionPlanCard plan={plans[0]} />}
                    {!loading && plans.length === 0 && <p className="text-muted-foreground">No subscription plans are currently available.</p>}
                 </div>
            </div>

            <div className="space-y-6">
                 <h2 className="font-headline text-3xl font-bold">Purchase Knowledge Coins</h2>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {loading && Array.from({length: 4}).map((_, i) => <Skeleton key={i} className="h-56 w-full" />)}
                    {!loading && bundles.map(bundle => (
                        <CoinBundleCard key={bundle.id} bundle={bundle} />
                    ))}
                    {!loading && bundles.length === 0 && <p className="text-muted-foreground col-span-full">No coin bundles are available for purchase right now.</p>}
                 </div>
            </div>
        </div>
    );
}
