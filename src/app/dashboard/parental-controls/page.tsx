
'use client';

import { ChildView } from "@/components/child-view";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { ShieldCheck, User } from "lucide-react";
import { useState, useEffect } from "react";
import { ControlsState, updateChildControlsAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";

const initialControls: ControlsState = {
  spending: false,
  chat: false,
  timelimit: false,
  reports: true,
  aiTools: true,
  talentHub: true,
  shop: false,
  publicPosts: true,
  studyRooms: true,
  tutorContact: false,
};

const controlMetadata = [
  { id: "spending", label: "Disable In-App Spending", description: "Prevent all wallet transactions and item purchases." },
  { id: "chat", label: "Restrict Chat to Friends Only", description: "Only allow messaging with approved contacts." },
  { id: "tutorContact", label: "Disable Contacting Tutors", description: "Prevent the child from initiating contact with tutors." },
  { id: "publicPosts", label: "Disable Public Posts", description: "Prevent the child from creating new public posts." },
  { id: "talentHub", label: "Disable Talent Hub", description: "Hide the Talent & Entertainment section completely." },
  { id: "shop", label: "Disable Shop Access", description: "Prevent the child from viewing the user-to-user marketplace." },
  { id: "studyRooms", label: "Disable Public Study Rooms", description: "Prevent joining study rooms that are not private or invite-only." },
  { id: "aiTools", label: "Disable AI Tools", description: "Turn off access to the AI Task Generator in the Brain Lab." },
  { id: "timelimit", label: "Set Daily Time Limit (2 hours)", description: "Get a notification when the limit is reached." },
  { id: "reports", label: "Enable Weekly Activity Reports", description: "Receive an email summary of your child's progress." },
];

const mockChildren = [
    { id: "child-1", name: "Alex", grade: "8", school: "Spring Hills Middle", avatarId: "user-avatar", parentalControls: initialControls },
    { id: "child-2", name: "Ben", grade: "5", school: "Oakwood Elementary", avatarId: "user-avatar-2", parentalControls: { ...initialControls, chat: true, shop: true } },
];


export default function ParentalControlsPage() {
  const [selectedChild, setSelectedChild] = useState(mockChildren[0]);
  const [controls, setControls] = useState<ControlsState>(selectedChild.parentalControls);
  const { toast } = useToast();

  useEffect(() => {
    setControls(selectedChild.parentalControls);
  }, [selectedChild]);

  const handleControlChange = async (controlId: keyof ControlsState, checked: boolean) => {
    const newControls = { ...controls, [controlId]: checked };
    setControls(newControls);

    const result = await updateChildControlsAction(selectedChild.id, newControls);

    if (result.success) {
      // In a real app with a real DB, you might not need this client-side update
      const childIndex = mockChildren.findIndex(c => c.id === selectedChild.id);
      mockChildren[childIndex].parentalControls = newControls;

      toast({
        title: "Settings Saved",
        description: `Your settings for ${selectedChild.name} have been updated.`,
      });
    } else {
      toast({
        variant: "destructive",
        title: "Error Saving",
        description: result.error,
      });
      // Revert optimistic update on failure
      setControls(controls);
    }
  };
  
  const handleChildChange = (childName: string) => {
    const child = mockChildren.find(c => c.name === childName);
    if(child) {
        setSelectedChild(child);
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
            <ShieldCheck className="h-10 w-10 text-primary" />
            <div>
            <h1 className="font-headline text-4xl font-bold">Parental Controls</h1>
            <p className="text-muted-foreground">
                Manage your child's experience and keep them safe.
            </p>
            </div>
        </div>
        
        <div className="w-64">
            <Label>Select Child</Label>
            <Select onValueChange={handleChildChange} value={selectedChild.name}>
                <SelectTrigger>
                    <div className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        <SelectValue placeholder="Select a child..." />
                    </div>
                </SelectTrigger>
                <SelectContent>
                    {mockChildren.map(child => (
                        <SelectItem key={child.name} value={child.name}>
                            {child.name}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <Card className="shadow-lg lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Control Panel for {selectedChild.name}</CardTitle>
            <CardDescription>Use these settings to customize the platform rules for your child.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {controlMetadata.map((control) => (
              <div key={control.id} className="flex items-start justify-between rounded-lg border p-4">
                <div className="space-y-0.5 pr-4">
                  <Label htmlFor={control.id} className="text-base">
                    {control.label}
                  </Label>
                  <p className="text-sm text-muted-foreground">{control.description}</p>
                </div>
                <Switch 
                  id={control.id} 
                  checked={controls[control.id as keyof ControlsState]}
                  onCheckedChange={(checked) => handleControlChange(control.id as keyof ControlsState, checked)}
                />
              </div>
            ))}
          </CardContent>
        </Card>
        <div className="lg:col-span-1">
          <ChildView child={selectedChild} />
        </div>
      </div>
    </div>
  );
}
