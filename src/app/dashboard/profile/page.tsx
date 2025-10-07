import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserCircle } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <UserCircle className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold">Profile</h1>
          <p className="text-muted-foreground">
            View and edit your personal information.
          </p>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This page is under construction.</p>
        </CardContent>
      </Card>
    </div>
  );
}
