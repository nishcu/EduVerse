
'use client';

import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowLeft, BookOpen, Briefcase, Handshake, Mail, Trophy, Users, Globe } from 'lucide-react';
import { PartnerCourseCard } from '@/components/partner-course-card';
import { PartnerContestCard } from '@/components/partner-contest-card';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';

export default function PartnerProfilePage() {
    const params = useParams();
    const router = useRouter();
    const firestore = useFirestore();
    const partnerId = params.partnerId as string;

    const partnerRef = useMemoFirebase(() => {
        if (!firestore || !partnerId) return null;
        return doc(firestore, 'partners', partnerId);
    }, [firestore, partnerId]);

    const { data: partner, isLoading } = useDoc(partnerRef);
    
    // In a real app, courses and contests would be fetched from Firestore
    const partnerCourses: any[] = [];
    const partnerContests: any[] = [];

    if (isLoading) {
        return <div>Loading partner...</div>
    }

    if (!partner) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold">Partner Not Found</h2>
                <p className="text-muted-foreground">The partner you are looking for does not exist.</p>
                <Button asChild className="mt-4">
                    <Link href="/dashboard/partners">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Partners
                    </Link>
                </Button>
            </div>
        );
    }

    const logo = PlaceHolderImages.find(p => p.imageUrl.includes(partner.name.toLowerCase()));
    
    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="relative -mx-4 md:-mx-6 lg:-mx-8 -mt-4 md:-mt-6 lg:-mt-8">
                <div className="h-48 bg-gradient-to-r from-primary to-accent" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col sm:flex-row sm:items-end -mt-24 gap-4">
                        <div className="bg-background p-2 rounded-lg shadow-lg shrink-0">
                           {partner.logoUrl && (
                                <Image 
                                    src={partner.logoUrl} 
                                    alt={`${partner.name} logo`}
                                    width={128}
                                    height={128}
                                    className="object-contain rounded-md"
                                />
                           )}
                        </div>
                        <div className="flex-1 pb-4">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                <h1 className="font-headline text-3xl md:text-4xl font-bold text-white shadow-sm">{partner.name}</h1>
                                <div className="flex items-center gap-2">
                                     <Button asChild variant="secondary">
                                        <a href={partner.website} target="_blank" rel="noopener noreferrer">
                                            <Globe className="mr-2" /> Visit Website
                                        </a>
                                    </Button>
                                    <Button>
                                        <Mail className="mr-2" /> Contact
                                    </Button>
                                </div>
                            </div>
                            <p className="text-lg text-primary-foreground font-medium mt-1">{partner.tagline}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>About {partner.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="text-muted-foreground space-y-4">
                            <p>{partner.description}</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Our Courses</CardTitle>
                            <CardDescription>Courses offered in partnership with {partner.name}.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {partnerCourses.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {partnerCourses.map(course => (
                                        <PartnerCourseCard key={course.id} course={course} />
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center text-muted-foreground py-12">
                                     <BookOpen className="h-12 w-12 mx-auto text-gray-300" />
                                     <p className="mt-4 font-semibold">Courses coming soon!</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                     <Card>
                        <CardHeader>
                            <CardTitle>Upcoming Contests & Batches</CardTitle>
                            <CardDescription>Join our upcoming events and learning cohorts.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             {partnerContests.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {partnerContests.map(contest => (
                                        <PartnerContestCard key={contest.id} contest={contest} />
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center text-muted-foreground py-12">
                                    <Trophy className="h-12 w-12 mx-auto text-gray-300" />
                                    <p className="mt-4 font-semibold">No contests or batches scheduled right now.</p>
                                </div>
                             )}
                        </CardContent>
                    </Card>

                </div>
                <div className="lg:col-span-1 space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Our Impact</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-4">
                                <Users className="h-8 w-8 text-primary" />
                                <div>
                                    <p className="font-bold text-2xl">{partner.stats?.studentsTaught.toLocaleString('en-US')}+</p>
                                    <p className="text-sm text-muted-foreground">Students Taught</p>
                                </div>
                            </div>
                             <div className="flex items-center gap-4">
                                <BookOpen className="h-8 w-8 text-primary" />
                                <div>
                                    <p className="font-bold text-2xl">{partner.stats?.courses}</p>
                                    <p className="text-sm text-muted-foreground">Courses Offered</p>
                                </div>
                            </div>
                             <div className="flex items-center gap-4">
                                <Briefcase className="h-8 w-8 text-primary" />
                                <div>
                                    <p className="font-bold text-2xl">{partner.stats?.tutors}</p>
                                    <p className="text-sm text-muted-foreground">Expert Tutors</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Admissions</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-sm text-muted-foreground">Learn more about joining programs offered by {partner.name}.</p>
                            <Button className="w-full">View Admission Details</Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
             <div className="flex justify-start mt-8">
                <Button variant="outline" onClick={() => router.push('/dashboard/partners')}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to All Partners
                </Button>
            </div>
        </div>
    );
}
