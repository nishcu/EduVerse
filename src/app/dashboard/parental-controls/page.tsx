
'use client';

import { ChildView } from "@/components/child-view";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { ShieldCheck } from "lucide-react";
import { useState } from "react";

type ControlsState = {
  spending: boolean;
  chat: boolean;
  timelimit: boolean;
  reports: boolean;
};

const initialControls: ControlsState = {
  spending: false,
  chat: false,
  timelimit: false,
  reports: true,
};

const controlMetadata = [
  { id: "spending", label: "Disable In-App Spending", description: "Prevent all wallet transactions." },
  { id: "chat", label: "Restrict Chat to Friends Only", description: "Only allow messaging with approved contacts." },
  { id: "timelimit", label: "Set Daily Time Limit (2 hours)", description: "Get a notification when the limit is reached." },
  { id: "reports", label: "Enable Weekly Activity Reports", description: "Receive an email summary of your child's progress." },
];

export default function ParentalControlsPage() {
  const [controls, setControls] = useState<ControlsState>(initialControls);

  const handleControlChange = (controlId: keyof ControlsState, checked: boolean) => {
    setControls(prev => ({ ...prev, [controlId]: checked }));
    // In a real app, you would call a server action here to persist the change.
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <ShieldCheck className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold">Parental Controls</h1>
          <p className="text-muted-foreground">
            Manage your child&apos;s experience and keep them safe.
          </p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <Card className="shadow-lg lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Control Panel</CardTitle>
            <CardDescription>Use these settings to customize the platform rules.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {controlMetadata.map((control) => (
              <div key={control.id} className="flex items-center justify-between rounded-lg border p-4">
                <div className="space-y-0.5">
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
          <ChildView />
        </div>
      </div>
    </div>
  );
}
