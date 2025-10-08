
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Banknote, PlusCircle, Trash2 } from "lucide-react";


const mockBundles = [
    { id: "bundle_1", coins: 499, price: 99 },
    { id: "bundle_2", coins: 1499, price: 199 },
    { id: "bundle_3", coins: 5999, price: 499 },
    { id: "bundle_4", coins: 12999, price: 999 },
];

export default function CoinBundlesPage() {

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
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add New Bundle
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {mockBundles.map(bundle => (
                    <Card key={bundle.id} className="flex flex-col shadow-lg text-center">
                        <CardHeader>
                            <CardTitle className="font-headline text-3xl text-primary">{bundle.coins.toLocaleString('en-IN')} Coins</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow">
                             <p className="text-2xl font-bold text-foreground">for ₹{bundle.price}</p>
                        </CardContent>
                        <CardFooter className="gap-2">
                            <Button variant="outline" className="w-full">Edit Bundle</Button>
                            <Button variant="destructive" size="icon"><Trash2 className="h-4 w-4" /></Button>
                        </CardFooter>
                    </Card>
                ))}
                 <Card className="flex flex-col items-center justify-center border-2 border-dashed h-full min-h-52">
                    <CardContent className="text-center p-6">
                        <Button size="lg" variant="outline">
                            <PlusCircle className="mr-2 h-4 w-4"/>
                            Add New Bundle
                        </Button>
                        <p className="text-sm text-muted-foreground mt-2">Create a new coin package.</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
