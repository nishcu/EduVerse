'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserPosts } from "@/components/user-posts";
import { CheckCircle, Edit, GraduationCap, Languages, Mail, MapPin, School, ShieldAlert, ShieldCheck, Sprout, UserPlus, Users, Swords, FlaskConical, HeartHandshake, Award, UserMinus, Loader2 } from "lucide-react";
import Image from "next/image";
import { EditProfileDialog } from "@/components/edit-profile-dialog";
import { useUser, useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { Skeleton } from "@/components/ui/skeleton";
import { ChildView } from "@/components/child-view";
import { AddChildDialog } from "@/components/add-child-dialog";
import { findUserByHandleAction, toggleFollowAction } from "@/app/actions";
import { useEffect, useState, useOptimistic, useMemo } from "react";
import { useToast } from "@/hooks/use-toast";
import { collection, query, where, documentId } from "firebase/firestore";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useParams, useRouter, useSearchParams } from "next/navigation";

const AchievementIcon = ({ icon }: { icon: string }) => {
    switch (icon) {
        case 'Swords': return <Swords className="h-12 w-12 text-primary" />;
        case 'FlaskConical': return <FlaskConical className="h-12 w-12 text-primary" />;
        case 'HeartHandshake': return <HeartHandshake className="h-12 w-12 text-primary" />;
        default: return <Award className="h-12 w-12 text-primary" />;
    }
};

function ProfileSkeleton() {
    return (
        <div className="space-y-8">
             <Card className="overflow-hidden shadow-lg">
                <Skeleton className="h-32 w-full" />
                <CardContent className="p-4 sm:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-end -mt-20 sm:-mt-16 gap-4">
                        <Skeleton className="h-32 w-32 rounded-full border-4 border-background" />
                        <div className="flex-1 pb-2 space-y-2">
                             <Skeleton className="h-8 w-48" />
                             <Skeleton className="h-5 w-32" />
                             <Skeleton className="h-5 w-64 mt-4" />
                        </div>
                    </div>
                </CardContent>
            </Card>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                <div className="space-y-8 lg:col-span-1">
                    <Card className="shadow-lg">
                        <CardHeader><CardTitle className="font-headline">About</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-5/6" />
                            <div className="space-y-3 pt-4">
                                <Skeleton className="h-5 w-3/4" />
                                <Skeleton className="h-5 w-2/3" />
                                <Skeleton className="h-5 w-3/4" />
                                <Skeleton className="h-5 w-1/2" />
                            </div>
                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-2">
                    <Card><CardHeader><Skeleton className="h-6 w-32" /></CardHeader><CardContent><Skeleton className="h-48 w-full" /></CardContent></Card>
                </div>
            </div>
        </div>
    )
}

function FollowButton({ isFollowing, targetUserId }: { isFollowing: boolean, targetUserId: string }) {
    const { toast } = useToast();
    const [optimisticIsFollowing, setOptimisticIsFollowing] = useOptimistic(
        isFollowing,
        (state) => !state
    );
    const [isPending, setIsPending] = useState(false);

    const handleFollow = async () => {
        setIsPending(true);
        setOptimisticIsFollowing(!isFollowing);
        const result = await toggleFollowAction(targetUserId, isFollowing);
        if (!result.success) {
            toast({
                variant: 'destructive',
                title: 'Error',
                description: result.error,
            });
            // Revert optimistic update
            setOptimisticIsFollowing(isFollowing);
        }
        setIsPending(false);
    }
    
    return (
        <Button size="sm" onClick={handleFollow} disabled={isPending}>
            {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : (optimisticIsFollowing ? <UserMinus className="mr-2 h-4 w-4" /> : <UserPlus className="mr-2 h-4 w-4" />)}
            {optimisticIsFollowing ? 'Following' : 'Follow'}
        </Button>
    )
}

function UserList({ userIds }: { userIds: string[] }) {
    const firestore = useFirestore();
    const usersQuery = useMemoFirebase(() => {
        if (!firestore || userIds.length === 0) return null;
        return query(collection(firestore, "users"), where(documentId(), "in", userIds));
    }, [firestore, userIds]);

    const { data: users, isLoading } = useCollection(usersQuery);

    if (isLoading) {
        return <div className="p-4"><Loader2 className="animate-spin" /></div>
    }

    if (!users || users.length === 0) {
        return <p className="text-muted-foreground p-4 text-center">No users to display.</p>
    }

    return (
        <div className="space-y-2">
            {users.map(user => (
                <div key={user.id} className="flex items-center justify-between p-2 rounded-md hover:bg-secondary">
                    <div className="flex items-center gap-3">
                        <Avatar>
                            <AvatarImage src={user.avatarUrl} alt={user.name} />
                            <AvatarFallback>{user.name?.charAt(0) || 'U'}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold">{user.name}</p>
                            <p className="text-sm text-muted-foreground">@{user.handle}</p>
                        </div>
                    </div>
                     <Button asChild variant="outline" size="sm">
                        <Link href={`/dashboard/profile/${user.handle}`}>View Profile</Link>
                    </Button>
                </div>
            ))}
        </div>
    )
}


function StudentProfile({ userProfile, currentUser }: { userProfile: any, currentUser: any }) {
    const isOwnProfile = userProfile.id === currentUser?.uid;
    const isFollowing = currentUser?.following?.includes(userProfile.id);
    const searchParams = useSearchParams();
    const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'posts');

    const mockAchievements = [
        { id: '1', title: 'Word Ninja Master', description: 'Achieved a score of 10,000 in Word Ninja.', icon: 'Swords' },
        { id: '2', title: 'Science Whiz', description: 'Completed all lessons in the Physics module.', icon: 'FlaskConical' },
        { id: '3', title: 'Community Helper', description: 'Answered 50 questions in the study rooms.', icon: 'HeartHandshake' },
    ];
    
    return (
        <div className="space-y-8">
            <Card className="overflow-hidden shadow-lg">
                <div className="h-32 bg-gradient-to-r from-primary to-accent" />
                <CardContent className="p-4 sm:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-end -mt-20 sm:-mt-16 gap-4">
                        <Avatar className="h-32 w-32 border-4 border-background bg-background shrink-0">
                            {userProfile.avatarUrl && <Image src={userProfile.avatarUrl} alt={userProfile.name} width={128} height={128} />}
                            <AvatarFallback>{userProfile.name?.charAt(0) || 'U'}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 pb-2">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                <div>
                                    <h1 className="font-headline text-3xl font-bold">{userProfile.name}</h1>
                                    <p className="text-muted-foreground">@{userProfile.handle}</p>
                                </div>
                                <div className="flex items-center gap-2 mt-2 sm:mt-0 shrink-0">
                                    {isOwnProfile ? (
                                        <EditProfileDialog user={userProfile} />
                                    ) : (
                                        <FollowButton isFollowing={isFollowing} targetUserId={userProfile.id} />
                                    )}
                                </div>
                            </div>
                            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                                <button onClick={() => setActiveTab('following')} className="flex items-center gap-1 hover:text-primary">
                                    <Users className="h-4 w-4" />
                                    <span className="font-semibold">{userProfile.following?.length || 0}</span> Following
                                </button>
                                <button onClick={() => setActiveTab('followers')} className="flex items-center gap-1 hover:text-primary">
                                    <UserPlus className="h-4 w-4" />
                                    <span className="font-semibold">{userProfile.followers?.length || 0}</span> Followers
                                </button>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Tabs value={activeTab} onValueChange={setActiveTab}>
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    <div className="space-y-8 lg:col-span-1">
                        <Card className="shadow-lg">
                            <CardHeader><CardTitle className="font-headline">About {userProfile.name}</CardTitle></CardHeader>
                            <CardContent className="space-y-4">
                                <p className="text-sm">{userProfile.bio || "This user hasn't written a bio yet."}</p>
                                <div className="space-y-3 text-sm text-foreground">
                                    {userProfile.syllabus && (
                                        <div className="flex items-start gap-2">
                                            <GraduationCap className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                                            <span>Syllabus/Stream: <Badge variant="secondary">{userProfile.syllabus}</Badge></span>
                                        </div>
                                    )}
                                    {(userProfile.school || userProfile.grade) && (
                                        <div className="flex items-start gap-2">
                                            <School className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                                            <span>{userProfile.school}{userProfile.school && userProfile.grade && ", "}{userProfile.grade ? `Class ${userProfile.grade}`: ''}</span>
                                        </div>
                                    )}
                                    {userProfile.location && (
                                        <div className="flex items-start gap-2">
                                            <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                                            <span>Area: {userProfile.location}</span>
                                        </div>
                                    )}
                                    {userProfile.medium?.length > 0 && (
                                        <div className="flex items-start gap-2">
                                            <Languages className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                                            <span>Medium: {userProfile.medium.map((lang: string) => <Badge key={lang} className="mx-1">{lang}</Badge>)}</span>
                                        </div>
                                    )}
                                    <div className="flex items-start gap-2">
                                        {userProfile.isParentalVerified ? <ShieldCheck className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" /> : <ShieldAlert className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />}
                                        <div>
                                            <span>Parental Control: {userProfile.isParentalVerified ? 'Verified' : 'Not Verified'}</span>
                                            {userProfile.parentEmail && (
                                                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                                    <Mail className="h-3 w-3" />
                                                    <span>{userProfile.parentEmail}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                {userProfile.interests?.length > 0 && (
                                    <div>
                                        <h4 className="font-semibold flex items-center gap-2 mb-2"><Sprout className="h-5 w-5 text-primary" /> Sports & Interests</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {userProfile.interests.map((interest: string) => <Badge variant="outline" key={interest}>{interest}</Badge>)}
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        <Card className="shadow-lg">
                            <CardHeader><CardTitle className="font-headline">Achievements</CardTitle></CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-3 gap-4 text-center">
                                    {mockAchievements.map((achievement) => (
                                        <div key={achievement.id} className="flex flex-col items-center gap-2">
                                            <div className="relative">
                                                <AchievementIcon icon={achievement.icon} />
                                                <div className="absolute -bottom-1 -right-1 bg-background rounded-full p-0.5">
                                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                                </div>
                                            </div>
                                            <p className="text-xs font-semibold leading-tight">{achievement.title}</p>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="lg:col-span-2">
                        <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="posts">Posts</TabsTrigger>
                            <TabsTrigger value="followers">Followers</TabsTrigger>
                            <TabsTrigger value="following">Following</TabsTrigger>
                        </TabsList>
                        <TabsContent value="posts" className="mt-6">
                            <UserPosts />
                        </TabsContent>
                        <TabsContent value="followers" className="mt-6">
                            <Card><CardContent className="p-2"><UserList userIds={userProfile.followers || []} /></CardContent></Card>
                        </TabsContent>
                        <TabsContent value="following" className="mt-6">
                             <Card><CardContent className="p-2"><UserList userIds={userProfile.following || []} /></CardContent></Card>
                        </TabsContent>
                    </div>
                </div>
            </Tabs>
        </div>
    );
}

function ParentProfile({ userProfile }: { userProfile: any }) {
    const avatar = userProfile.avatarUrl ? { imageUrl: userProfile.avatarUrl, imageHint: 'user avatar' } : { imageUrl: 'https://picsum.photos/seed/parent/128/128', imageHint: 'parent avatar' };
    // MOCK: This would come from a query in a real app
    const [children, setChildren] = useState([
        { id: "child-1", name: "Alex", grade: "8", school: "Spring Hills Middle", avatarId: "user-avatar"},
        { id: "child-2", name: "Ben", grade: "5", school: "Oakwood Elementary", avatarId: "user-avatar-2"},
    ]);
    
    const handleChildAdded = (newChild: any) => {
        setChildren(currentChildren => [...currentChildren, newChild]);
    };
    
    return (
         <div className="space-y-8">
            <Card className="overflow-hidden shadow-lg">
                <div className="h-32 bg-gradient-to-r from-purple-400 to-indigo-500" />
                <CardContent className="p-4 sm:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-end -mt-20 sm:-mt-16 gap-4">
                        <Avatar className="h-32 w-32 border-4 border-background bg-background shrink-0">
                            {avatar && <Image src={avatar.imageUrl} alt={userProfile.name} width={128} height={128} data-ai-hint={avatar.imageHint} />}
                            <AvatarFallback>{userProfile.name?.charAt(0) || 'P'}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 pb-2">
                             <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                <div>
                                    <h1 className="font-headline text-3xl font-bold">{userProfile.name}</h1>
                                    <p className="text-muted-foreground">@{userProfile.handle}</p>
                                </div>
                                <div className="flex items-center gap-2 mt-2 sm:mt-0 shrink-0">
                                    <EditProfileDialog user={userProfile} />
                                </div>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                <div className="space-y-8 lg:col-span-1">
                    <Card className="shadow-lg">
                        <CardHeader>
                            <CardTitle className="font-headline">About {userProfile.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-sm">{userProfile.bio || "This user hasn't written a bio yet."}</p>
                            <div className="space-y-3 text-sm text-foreground border-t pt-4">
                                <div className="flex items-start gap-2">
                                    <Mail className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                                    <span>{userProfile.email}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
                
                <div className="lg:col-span-2 space-y-6">
                     <Card className="shadow-lg">
                        <CardHeader>
                            <CardTitle className="font-headline flex items-center gap-2">
                                <Users />
                                My Children
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                           {children.map(child => (
                                <ChildView key={child.id} child={child} />
                           ))}
                        </CardContent>
                    </Card>
                    <AddChildDialog onChildAdded={handleChildAdded} />
                </div>
            </div>
        </div>
    );
}


export default function ProfilePage() {
    const params = useParams();
    const { user: authUser, isUserLoading } = useUser();
    const [profileData, setProfileData] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const handle = params.handle as string;

    useEffect(() => {
        const fetchProfile = async () => {
            if (handle) {
                setIsLoading(true);
                const result = await findUserByHandleAction(handle);
                if (result.success) {
                    setProfileData(result.data);
                    setError(null);
                } else {
                    setError(result.error);
                }
                setIsLoading(false);
            }
        };
        fetchProfile();
    }, [handle]);


    if (isLoading || isUserLoading) {
        return <ProfileSkeleton />;
    }

    if (error) {
        return <div className="text-center py-10">{error}</div>;
    }
    
    if (!profileData) {
        return <div className="text-center py-10">User profile not found.</div>;
    }

    if (profileData.role === 'parent') {
        return <ParentProfile userProfile={profileData} />
    }
    
    return <StudentProfile userProfile={profileData} currentUser={authUser} />;
}
