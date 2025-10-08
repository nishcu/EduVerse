
'use client';

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from './ui/button';
import { Bell, Award, UserPlus, Gift } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { formatDistanceToNowStrict } from 'date-fns';

const mockNotifications = [
    {
        id: 1,
        type: 'new_follower',
        actor: 'MusicianMia',
        timestamp: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
        read: false,
    },
    {
        id: 2,
        type: 'welcome',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
        read: false,
    },
    {
        id: 3,
        type: 'contest_win',
        contest: 'Weekly Science Quiz',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48), // 2 days ago
        read: true,
    }
];

const getNotificationIcon = (type: string) => {
    switch (type) {
        case 'new_follower': return <UserPlus className="h-5 w-5 text-primary" />;
        case 'contest_win': return <Award className="h-5 w-5 text-yellow-500" />;
        default: return <Gift className="h-5 w-5 text-accent" />;
    }
}

const getNotificationText = (notification: any) => {
    switch (notification.type) {
        case 'new_follower': return <><span className="font-bold">{notification.actor}</span> started following you.</>;
        case 'contest_win': return <>Congratulations! You won the <span className="font-bold">{notification.contest}</span>.</>;
        case 'welcome': return <>Welcome to <span className="font-bold">EduVerse Architect!</span> Explore and start learning.</>;
        default: return "You have a new notification.";
    }
}

export function NotificationDropdown() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full relative">
          <Bell className="h-5 w-5" />
          {mockNotifications.some(n => !n.read) && (
             <span className="absolute top-1.5 right-1.5 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
            </span>
          )}
          <span className="sr-only">Toggle notifications</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        <Tabs defaultValue="all" className="w-full">
            <div className='p-4 border-b'>
                <h3 className="text-lg font-medium">Notifications</h3>
            </div>
            <TabsList className="w-full grid grid-cols-2 rounded-none">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="unread">Unread</TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="max-h-96 overflow-y-auto">
                <div className="divide-y">
                    {mockNotifications.map(notification => (
                        <div key={notification.id} className="p-4 flex items-start gap-4 hover:bg-secondary">
                            <div className="mt-1">
                                {getNotificationIcon(notification.type)}
                            </div>
                            <div className="flex-1">
                                <p className="text-sm">{getNotificationText(notification)}</p>
                                <p className="text-xs text-muted-foreground mt-1">
                                    {formatDistanceToNowStrict(notification.timestamp, { addSuffix: true })}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </TabsContent>
            <TabsContent value="unread">
                 <div className="divide-y">
                    {mockNotifications.filter(n => !n.read).map(notification => (
                        <div key={notification.id} className="p-4 flex items-start gap-4 hover:bg-secondary">
                            <div className="mt-1">
                                {getNotificationIcon(notification.type)}
                            </div>
                            <div className="flex-1">
                                <p className="text-sm">{getNotificationText(notification)}</p>
                                <p className="text-xs text-muted-foreground mt-1">
                                    {formatDistanceToNowStrict(notification.timestamp, { addSuffix: true })}
                                </p>
                            </div>
                        </div>
                    ))}
                     {mockNotifications.filter(n => !n.read).length === 0 && (
                        <p className="text-center text-sm text-muted-foreground p-8">No unread notifications.</p>
                     )}
                </div>
            </TabsContent>
        </Tabs>
      </PopoverContent>
    </Popover>
  );
}
