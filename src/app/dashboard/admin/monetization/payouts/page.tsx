
'use client';

import { useState, useEffect } from 'react';
import { getPendingKycUsersAction, approveKycAction, rejectKycAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Loader2, ShieldQuestion, X } from "lucide-react";

type KycUser = {
  id: string;
  name: string;
  email: string;
  kycStatus: 'pending' | 'verified' | 'rejected' | 'not_submitted';
};

export default function PayoutsPage() {
  const [pendingUsers, setPendingUsers] = useState<KycUser[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    async function fetchPendingUsers() {
      setLoading(true);
      const result = await getPendingKycUsersAction();
      if (result.success) {
        setPendingUsers(result.data as KycUser[]);
      } else {
        toast({ variant: 'destructive', title: 'Error', description: result.error });
      }
      setLoading(false);
    }
    fetchPendingUsers();
  }, [toast]);

  const handleApprove = async (userId: string) => {
    const result = await approveKycAction(userId);
    if (result.success) {
      setPendingUsers(prev => prev.filter(u => u.id !== userId));
      toast({ title: 'KYC Approved', description: 'The user is now verified.' });
    } else {
      toast({ variant: 'destructive', title: 'Error', description: result.error });
    }
  };

  const handleReject = async (userId: string) => {
    const result = await rejectKycAction(userId);
    if (result.success) {
      setPendingUsers(prev => prev.filter(u => u.id !== userId));
      toast({ variant: 'destructive', title: 'KYC Rejected', description: 'The user has been notified.' });
    } else {
      toast({ variant: 'destructive', title: 'Error', description: result.error });
    }
  };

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
            {loading ? (
                <div className="flex items-center justify-center h-48">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            ) : pendingUsers.length === 0 ? (
                 <div className="flex items-center justify-center h-48 border-2 border-dashed rounded-lg">
                    <p className="text-muted-foreground">The KYC queue is currently empty.</p>
                </div>
            ) : (
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>User Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {pendingUsers.map(user => (
                            <TableRow key={user.id}>
                                <TableCell>{user.name}</TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell>
                                    <Badge variant="secondary">{user.kycStatus}</Badge>
                                </TableCell>
                                <TableCell className="text-right space-x-2">
                                    <Button size="sm" onClick={() => handleApprove(user.id)}>
                                        <Check className="mr-2 h-4 w-4" /> Approve
                                    </Button>
                                    <Button size="sm" variant="destructive" onClick={() => handleReject(user.id)}>
                                        <X className="mr-2 h-4 w-4" /> Reject
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            )}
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
