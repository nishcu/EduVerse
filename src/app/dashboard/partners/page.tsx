
'use client';

import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Handshake, Zap, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BecomePartnerDialog } from "@/components/become-partner-dialog";
import { useState, useEffect } from "react";
import { getAllPartnersAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";


export default function PartnersPage() {
    const [partners, setPartners] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        const fetchPartners = async () => {
            setLoading(true);
            const result = await getAllPartnersAction();
            if (result.success) {
                setPartners(result.data);
            } else {
                toast({ variant: 'destructive', title: 'Error', description: 'Could not load partners.'});
            }
            setLoading(false);
        }
        fetchPartners();
    }, [toast]);

    return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Handshake className="h-10 w-10 text-primary" />
          <div>
            <h1 className="font-headline text-4xl font-bold">Our Partners</h1>
            <p className="text-muted-foreground">
              Collaborating with the best to enrich your learning experience.
            </p>
          </div>
        </div>
        <BecomePartnerDialog />
      </div>

      {loading && <div className="flex justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>}
      
      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {partners.map(partner => {
                const logo = PlaceHolderImages.find(p => partner.logoUrl && p.imageUrl.includes(partner.logoUrl));
                return (
                    <Card key={partner.id} className="shadow-lg transition-all hover:shadow-xl hover:-translate-y-1">
                        <CardHeader className="flex-row gap-6 space-y-0 items-center">
                            {partner.logoUrl && (
                                <div className="w-20 h-20 relative flex-shrink-0">
                                    <Image 
                                        src={partner.logoUrl}
                                        alt={`${partner.name} logo`}
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                            )}
                            <div className="flex-1">
                                <CardTitle className="font-headline text-2xl">{partner.name}</CardTitle>
                                <CardDescription>{partner.tagline}</CardDescription>
                            </div>
                        </CardHeader>
                        <CardFooter>
                            <Button variant="outline" asChild>
                                <Link href={`/dashboard/partners/${partner.id}`}>Learn More</Link>
                            </Button>
                        </CardFooter>
                    </Card>
                )
            })}
        </div>
      )}

    </div>
  );
}
