'use client';

import { useState, useEffect } from 'react';
import { getAllPartnersAction, approvePartnerAction, deactivatePartnerAction } from '@/app/actions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Check, Handshake, X, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// This would come from your data model
type Partner = {
  id: string;
  name: string;
  contactEmail: string;
  status: 'active' | 'pending' | 'inactive';
};

export default function PartnerManagementPage() {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    async function fetchPartners() {
      const result = await getAllPartnersAction();
      if (result.success) {
        setPartners(result.data);
      } else {
        toast({ variant: 'destructive', title: "Error", description: result.error });
      }
      setLoading(false);
    }
    fetchPartners();
  }, [toast]);

  const handleApprove = async (partnerId: string) => {
    const result = await approvePartnerAction(partnerId);
    if(result.success) {
        toast({ title: 'Partner Approved', description: `Partner has been approved and is now active.` });
        setPartners(partners.map(p => p.id === partnerId ? {...p, status: 'active'} : p));
    } else {
        toast({ variant: 'destructive', title: 'Error', description: result.error });
    }
  }
  
  const handleDeactivate = async (partnerId: string) => {
    const result = await deactivatePartnerAction(partnerId);
     if(result.success) {
        toast({ variant: 'destructive', title: 'Partner Deactivated', description: `Partner has been deactivated.` });
        setPartners(partners.map(p => p.id === partnerId ? {...p, status: 'inactive'} : p));
    } else {
        toast({ variant: 'destructive', title: 'Error', description: result.error });
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Handshake className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold">Partner Management</h1>
          <p className="text-muted-foreground">Approve, view, and manage partner organizations.</p>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>All Partners</CardTitle>
          <CardDescription>A list of all partner organizations in the system.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Organization</TableHead>
                <TableHead>Contact Email</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading && <TableRow><TableCell colSpan={4} className="h-24 text-center"><Loader2 className="h-6 w-6 animate-spin mx-auto" /></TableCell></TableRow>}
              {!loading && partners.map((partner) => (
                <TableRow key={partner.id}>
                  <TableCell className="font-medium">{partner.name}</TableCell>
                  <TableCell>{partner.contactEmail}</TableCell>
                  <TableCell>
                    <Badge variant={partner.status === 'active' ? 'default' : partner.status === 'pending' ? 'secondary' : 'destructive'}>
                      {partner.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {partner.status === 'pending' && (
                        <Button size="sm" onClick={() => handleApprove(partner.id)}>
                            <Check className="mr-2 h-4 w-4" /> Approve
                        </Button>
                    )}
                     {partner.status === 'active' && (
                        <Button size="sm" variant="destructive" onClick={() => handleDeactivate(partner.id)}>
                            <X className="mr-2 h-4 w-4" /> Deactivate
                        </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
               {!loading && partners.length === 0 && (
                <TableRow>
                    <TableCell colSpan={4} className="text-center h-24">No partners found.</TableCell>
                </TableRow>
               )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
