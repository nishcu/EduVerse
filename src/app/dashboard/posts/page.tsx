import { PostsFeed } from "@/components/posts-feed";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LayoutGrid, PlusCircle } from "lucide-react";

export default function PostsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <LayoutGrid className="h-10 w-10 text-primary" />
          <div>
            <h1 className="font-headline text-4xl font-bold">Posts</h1>
            <p className="text-muted-foreground">
              Discover what the community is sharing.
            </p>
          </div>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create Post
        </Button>
      </div>

      <Tabs defaultValue="foryou" className="w-full">
        <TabsList className="grid w-full grid-cols-3 md:w-auto md:inline-flex">
          <TabsTrigger value="foryou">For You</TabsTrigger>
          <TabsTrigger value="following">Following</TabsTrigger>
          <TabsTrigger value="trending">Trending</TabsTrigger>
        </TabsList>
        <TabsContent value="foryou">
          <PostsFeed />
        </TabsContent>
        <TabsContent value="following">
          <PostsFeed />
        </TabsContent>
        <TabsContent value="trending">
          <PostsFeed />
        </TabsContent>
      </Tabs>
    </div>
  )
}
