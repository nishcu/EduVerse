
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Star, Coins, Banknote, ShieldQuestion, Handshake } from "lucide-react";
import Link from "next/link";

const monetizationCards = [
    {
        title: "Point Economy",
        description: "Control points awarded for activities across the platform.",
        icon: Star,
        href: "/dashboard/admin/monetization/economy",
    },
    {
        title: "Student Subscriptions",
        description: "Create and manage monthly subscription tiers for students.",
        icon: Coins,
        href: "/dashboard/admin/monetization/subscriptions",
    },
    {
        title: "Partner Subscriptions",
        description: "Manage subscription plans for partner organizations.",
        icon: Handshake,
        href: "/dashboard/admin/monetization/partner-subscriptions",
    },
    {
        title: "Coin Bundles",
        description: "Define coin packages that users can purchase with real money.",
        icon: Banknote,
        href: "/dashboard/admin/monetization/coin-bundles",
    },
     {
        title: "Payouts & KYC",
        description: "Manage user payout requests and KYC verification.",
        icon: ShieldQuestion,
        href: "/dashboard/admin/monetization/payouts",
    },
];

export default function MonetizationPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <DollarSign className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold">Monetization</h1>
          <p className="text-muted-foreground">
            Manage your platform's economy, subscriptions, and financial systems.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {monetizationCards.map((card) => (
            <Link href={card.href} key={card.title} className="group">
                <Card className="shadow-lg hover:shadow-xl transition-all h-full flex flex-col hover:-translate-y-1">
                    <CardHeader className="flex-row items-center gap-4 space-y-0">
                        <card.icon className="h-10 w-10 text-primary" />
                        <div className="flex-1">
                            <CardTitle className="font-headline text-2xl">{card.title}</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <p className="text-muted-foreground">{card.description}</p>
                    </CardContent>
                </Card>
            </Link>
        ))}
      </div>
    </div>
  );
}

    