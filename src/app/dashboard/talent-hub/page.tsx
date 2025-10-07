
import { ShareTalentDialog } from "@/components/share-talent-dialog";
import { TalentCard } from "@/components/talent-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Film } from "lucide-react";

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
        category: "Music",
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
        category: "Art",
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
        category: "Story Telling",
    },
    {
        id: "4",
        title: "Magic Trick Revealed",
        userId: "user1",
        author: "MagicMax",
        avatarId: "user-avatar-1",
        mediaId: "talent-magic",
        likes: 1800,
        comments: 110,
        category: "Magic",
    }
]

export default function TalentHubPage() {
  const categories = ["All", "Music", "Art", "Performance", "Mini Skits", "Puppet Show", "Story Telling", "Magic", "Comedy"];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Film className="h-10 w-10 text-primary" />
          <div>
            <h1 className="font-headline text-4xl font-bold">Talent & Entertainment</h1>
            <p className="text-muted-foreground">
              Showcase your creative talents and discover performances from others.
            </p>
          </div>
        </div>
        <ShareTalentDialog />
      </div>

      <Tabs defaultValue="All" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-5 h-auto">
            {categories.map(category => (
                <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
            ))}
        </TabsList>
        {categories.map(category => (
            <TabsContent key={category} value={category}>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 pt-6">
                    {mockTalents
                        .filter(talent => category === "All" || talent.category === category)
                        .map(talent => (
                            <TalentCard key={talent.id} talent={talent} />
                        ))
                    }
                </div>
            </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
