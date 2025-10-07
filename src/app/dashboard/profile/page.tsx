
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserPosts } from "@/components/user-posts";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CheckCircle, Edit, GraduationCap, Languages, ShieldCheck, UserPlus, Users } from "lucide-react";
import Image from "next/image";

// Mock user data based on the new schema
const userProfile = {
  name: "Alex",
  handle: "alex_learner",
  bio: "8th-grade student passionate about science and coding. Future astronaut and part-time gamer. Exploring the universe, one equation at a time!",
  role: "student",
  willingToTutor: true,
  medium: ["English", "Spanish"],
  isParentalVerified: true,
  avatarId: "user-avatar",
  followers: 5678,
  following: 1234,
};

export default function ProfilePage() {
  const avatar = PlaceHolderImages.find(p => p.id === userProfile.avatarId);

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <Card className="overflow-hidden shadow-lg">
        <div className="h-32 bg-gradient-to-r from-primary to-accent" />
        <CardContent className="p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-end -mt-20 sm:-mt-16 gap-4">
            <Avatar className="h-32 w-32 border-4 border-background bg-background">
              {avatar && <Image src={avatar.imageUrl} alt={userProfile.name} width={128} height={128} data-ai-hint={avatar.imageHint} />}
              <AvatarFallback>AL</AvatarFallback>
            </Avatar>
            <div className="flex-1 pb-2">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h1 className="font-headline text-3xl font-bold">{userProfile.name}</h1>
                  <p className="text-muted-foreground">@{userProfile.handle}</p>
                </div>
                <div className="flex items-center gap-2 mt-2 sm:mt-0">
                  <Button size="sm" variant="outline"><Edit className="mr-2 h-4 w-4" /> Edit Profile</Button>
                  <Button size="sm"><UserPlus className="mr-2 h-4 w-4" /> Follow</Button>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span className="font-semibold">{userProfile.following}</span> Following
                  </div>
                  <div className="flex items-center gap-1">
                      <UserPlus className="h-4 w-4" />
                      <span className="font-semibold">{userProfile.followers}</span> Followers
                  </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Profile Details & Posts */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left column for details */}
        <div className="space-y-8 lg:col-span-1">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline">About {userProfile.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm">{userProfile.bio}</p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-primary" />
                  <span>Role: <Badge variant="secondary">{userProfile.role}</Badge></span>
                </div>
                {userProfile.willingToTutor && (
                    <div className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <span>Willing to Tutor</span>
                    </div>
                )}
                {userProfile.isParentalVerified && (
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-blue-500" />
                    <span>Parental Verified</span>
                  </div>
                )}
              </div>
              <div>
                <h4 className="font-semibold flex items-center gap-2 mb-2"><Languages className="h-5 w-5 text-primary" /> Languages</h4>
                <div className="flex flex-wrap gap-2">
                    {userProfile.medium.map(lang => <Badge key={lang}>{lang}</Badge>)}
                </div>
              </div>
            </CardContent>
          </Card>

           <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline">Achievements</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Coming soon!</p>
            </CardContent>
          </Card>
        </div>

        {/* Right column for posts */}
        <div className="space-y-8 lg:col-span-2">
          <UserPosts />
        </div>
      </div>
    </div>
  );
}
