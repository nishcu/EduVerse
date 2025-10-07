
'use client';

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserPosts } from "@/components/user-posts";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CheckCircle, Edit, GraduationCap, Languages, Mail, MapPin, School, Shield, ShieldAlert, ShieldCheck, Sprout, UserPlus, Users } from "lucide-react";
import Image from "next/image";
import { EditProfileDialog } from "@/components/edit-profile-dialog";

// Mock user data based on the new schema
const userProfile = {
  name: "Alex",
  handle: "alex_learner",
  bio: "8th-grade student passionate about science and coding. Future astronaut and part-time gamer. Exploring the universe, one equation at a time!",
  role: "student",
  willingToTutor: false,
  medium: ["English"],
  avatarId: "user-avatar",
  followers: 5678,
  following: 1234,
  school: "Spring Hills Middle School",
  grade: "8",
  location: "Not Set",
  syllabus: "CBSE",
  interests: ["Cricket", "Chess", "Painting"],
  achievements: [
    { id: '1', title: 'Word Ninja Master', description: 'Achieved a score of 10,000 in Word Ninja.', icon: 'Swords' },
    { id: '2', title: 'Science Whiz', description: 'Completed all lessons in the Physics module.', icon: 'FlaskConical' },
    { id: '3', title: 'Community Helper', description: 'Answered 50 questions in the study rooms.', icon: 'HeartHandshake' },
  ],
  // New fields for parental controls
  parentEmail: "parent@example.com",
  isParentalVerified: true,
};


const AchievementIcon = ({ icon }: { icon: string }) => {
    switch (icon) {
        case 'Swords': return <Image src="/assets/achievements/swords.png" alt="Swords" width={48} height={48} />;
        case 'FlaskConical': return <Image src="/assets/achievements/flask.png" alt="Flask" width={48} height={48} />;
        case 'HeartHandshake': return <Image src="/assets/achievements/handshake.png" alt="Handshake" width={48} height={48} />;
        default: return <Image src="/assets/achievements/default.png" alt="Achievement" width={48} height={48} />;
    }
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
                  <EditProfileDialog user={userProfile} />
                  <Button size="sm"><UserPlus className="mr-2 h-4 w-4" /> Follow</Button>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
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
              <div className="space-y-3 text-sm text-foreground">
                <div className="flex items-start gap-2">
                  <GraduationCap className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Syllabus/Stream: <Badge variant="secondary">{userProfile.syllabus}</Badge></span>
                </div>
                 <div className="flex items-start gap-2">
                  <School className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>{userProfile.school}, Class {userProfile.grade}</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Area: {userProfile.location}</span>
                </div>
                 <div className="flex items-start gap-2">
                  <Languages className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Medium: {userProfile.medium.map(lang => <Badge key={lang} className="mx-1">{lang}</Badge>)}</span>
                </div>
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
               <div>
                <h4 className="font-semibold flex items-center gap-2 mb-2"><Sprout className="h-5 w-5 text-primary" /> Sports & Interests</h4>
                <div className="flex flex-wrap gap-2">
                    {userProfile.interests.map(interest => <Badge variant="outline" key={interest}>{interest}</Badge>)}
                </div>
              </div>
            </CardContent>
          </Card>

           <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline">Achievements</CardTitle>
            </CardHeader>
            <CardContent>
               <div className="grid grid-cols-3 gap-4 text-center">
                    {userProfile.achievements.map((achievement) => (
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

        {/* Right column for posts */}
        <div className="space-y-8 lg:col-span-2">
          <UserPosts />
        </div>
      </div>
    </div>
  );
}

