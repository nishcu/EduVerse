
'use client';

import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Handshake, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockPartners } from "@/lib/partners-data";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"


function BecomePartnerDialog() {
    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="secondary"><Zap className="mr-2 h-4 w-4" /> Become a Partner</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                <AlertDialogTitle>Organizational Partnerships</AlertDialogTitle>
                <AlertDialogDescription>
                    Our platform partners are educational institutions and organizations. The partner onboarding process is handled manually by our team and is not an individual user signup.
                    <br/><br/>
                    If your organization is interested in becoming a partner, please contact us at <b class='text-foreground'>partnerships@eduverse.com</b> to begin the discussion.
                </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogAction>Got it!</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}

export default function PartnersPage() {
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {mockPartners.map(partner => {
            const logo = PlaceHolderImages.find(p => p.id === partner.logoId);
            return (
                <Card key={partner.id} className="shadow-lg transition-all hover:shadow-xl hover:-translate-y-1">
                    <CardHeader className="flex-row gap-6 space-y-0 items-center">
                        {logo && (
                            <div className="w-20 h-20 relative flex-shrink-0">
                                <Image 
                                    src={logo.imageUrl}
                                    alt={`${partner.name} logo`}
                                    fill
                                    className="object-contain"
                                    data-ai-hint={logo.imageHint}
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

    </div>
  );
}
