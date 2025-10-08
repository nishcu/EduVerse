
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Book, Handshake, Shield, Users, DollarSign, Trophy } from "lucide-react";
import Link from "next/link";

const adminCards = [
    {
        title: "User Management",
        description: "View, edit, and manage all users.",
        icon: Users,
        href: "/dashboard/admin/users",
    },
    {
        title: "Partner Management",
        description: "Approve, view, and manage partner organizations.",
        icon: Handshake,
        href: "/dashboard/admin/partners",
    },
    {
        title: "Contest Management",
        description: "Create, manage, and conclude platform-wide contests.",
        icon: Trophy,
        href: "/dashboard/admin/contests",
    },
    {
        title: "Content Moderation",
        description: "Review reported posts, comments, and talent hub entries.",
        icon: Book,
        href: "/dashboard/admin/content",
    },
     {
        title: "Monetization",
        description: "Manage subscriptions, coin bundles, payouts, and economy.",
        icon: DollarSign,
        href: "/dashboard/admin/monetization",
    },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Shield className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold">Super Admin Panel</h1>
          <p className="text-muted-foreground">
            Manage all aspects of the EduVerse platform.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {adminCards.map((card) => (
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

    