
import { ShareTalentDialog } from "@/components/share-talent-dialog";
import { TalentCard } from "@/components/talent-card";
import { Sparkles, Star } from "lucide-react";

const mockTalents = [
    {
        id: "1",
        title: "Acoustic Guitar Cover",
        userId: "user2",
        author: "MusicianMia",
        avatarId: "user-avatar-3",
        mediaId: "talent-singing",
        likes: 1200,
        comments: 85,
    },
    {
        id: "2",
        title: "Abstract Oil Painting",
        userId: "user3",
        author: "PainterPete",
        avatarId: "user-avatar-2",
        mediaId: "talent-painting",
        likes: 856,
        comments: 42,
    },
    {
        id: "3",
        title: "Homemade Pasta Tutorial",
        userId: "user4",
        author: "ChefCharlie",
        avatarId: "user-avatar-4",
        mediaId: "talent-cooking",
        likes: 2300,
        comments: 150,
    }
]

export default function TalentHubPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Star className="h-10 w-10 text-primary" />
          <div>
            <h1 className="font-headline text-4xl font-bold">Talent Hub</h1>
            <p className="text-muted-foreground">
              Discover the amazing skills in our community.
            </p>
          </div>
        </div>
        <ShareTalentDialog />
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {mockTalents.map(talent => (
            <TalentCard key={talent.id} talent={talent} />
        ))}
      </div>
    </div>
  );
}
