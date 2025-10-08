
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Handshake, PlusCircle, Trash2 } from "lucide-react";


const mockPlans = [
    {
        id: "partner_basic",
        name: "Basic Partner",
        price: 2499,
        features: [
            "Listing on Partner Page",
            "Up to 5 Courses",
            "Standard Support",
        ]
    },
    {
        id: "partner_featured",
        name: "Featured Partner",
        price: 9999,
        features: [
            "Featured on Partner Page",
            "Unlimited Courses",
            "Homepage Placement",
            "Dedicated Support Manager",
            "Co-hosted Contests",
        ]
    }
];

export default function PartnerSubscriptionPlansPage() {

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
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add New Plan
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {mockPlans.map(plan => (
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
                            <Button variant="outline" className="w-full">Edit Plan</Button>
                            <Button variant="destructive" size="icon"><Trash2 className="h-4 w-4" /></Button>
                        </CardFooter>
                    </Card>
                ))}
                 <Card className="flex flex-col items-center justify-center border-2 border-dashed h-full">
                    <CardContent className="text-center p-6">
                        <Button size="lg" variant="outline">
                            <PlusCircle className="mr-2 h-4 w-4"/>
                            Add New Plan
                        </Button>
                        <p className="text-sm text-muted-foreground mt-2">Create a new partner subscription tier.</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

    