
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Handshake, Zap } from "lucide-react";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const partners = [
    {
        id: "partner-khan",
        name: "Khan Academy",
        description: "Providing world-class educational resources and video tutorials across all subjects.",
        logoId: "partner-logo-khan",
        link: "#",
    },
    {
        id: "partner-natgeo",
        name: "National Geographic",
        description: "Inspiring the next generation of explorers with stunning content about our world.",
        logoId: "partner-logo-natgeo",
        link: "#",
    },
    {
        id: "partner-nasa",
        name: "NASA",
        description: "Fueling curiosity with exclusive content and challenges from the final frontier.",
        logoId: "partner-logo-nasa",
        link: "#",
    },
    {
        id: "partner-codeorg",
        name: "Code.org",
        description: "Expanding access to computer science in schools and empowering young coders.",
        logoId: "partner-logo-codeorg",
        link: "#",
    }
]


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
        <Button variant="secondary"><Zap className="mr-2 h-4 w-4" /> Become a Partner</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {partners.map(partner => {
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
                            <CardDescription>{partner.description}</CardDescription>
                        </div>
                    </CardHeader>
                    <CardFooter>
                        <Button variant="outline" asChild>
                            <a href={partner.link} target="_blank" rel="noopener noreferrer">Learn More</a>
                        </Button>
                    </CardFooter>
                </Card>
            )
        })}
      </div>

    </div>
  );
}
