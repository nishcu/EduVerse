
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldQuestion } from "lucide-react";

export default function PayoutsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <ShieldQuestion className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold">Payouts & KYC</h1>
          <p className="text-muted-foreground">
            Manage user payout requests and KYC verification.
          </p>
        </div>
      </div>
      <Card>
        <CardHeader>
            <CardTitle>Pending KYC Verifications</CardTitle>
            <CardDescription>This is where user submissions for KYC will appear for your review.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex items-center justify-center h-48 border-2 border-dashed rounded-lg">
                <p className="text-muted-foreground">The KYC queue is currently empty.</p>
            </div>
        </CardContent>
      </Card>
       <Card>
        <CardHeader>
            <CardTitle>Pending Payout Requests</CardTitle>
            <CardDescription>Review and approve payout requests from verified users.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex items-center justify-center h-48 border-2 border-dashed rounded-lg">
                <p className="text-muted-foreground">There are no pending payout requests.</p>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
