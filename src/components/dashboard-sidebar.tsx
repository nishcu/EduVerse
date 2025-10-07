

'use client';

import {
  BarChart3,
  Book,
  BookOpen,
  Brain,
  BrainCircuit,
  Film,
  FlaskConical,
  Gamepad2,
  Gift,
  GraduationCap,
  Handshake,
  HeartHandshake,
  HelpCircle,
  LayoutGrid,
  MessageSquare,
  School,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Trophy,
  UserCircle,
  Users,
  Wallet,
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from './ui/sidebar';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Logo } from './logo';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

const menuItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutGrid },
    { href: '/dashboard/profile', label: 'Profile', icon: UserCircle },
    { href: '/dashboard/posts', label: 'Posts', icon: LayoutGrid },
    {
      label: 'Learning',
      items: [
        { href: '/dashboard/ai-tools', label: 'Brain Lab', icon: Brain },
        { href: '/dashboard/brain-quest', label: 'Brain Quest', icon: HelpCircle },
        { href: '/dashboard/my-classes', label: 'My Classes', icon: BookOpen },
        { href: '/dashboard/subjects', label: 'Subjects', icon: Book },
        { href: '/dashboard/study-rooms', label: 'Study Rooms', icon: Users },
      ],
    },
    {
      label: 'Engagement',
      items: [
        { href: '/dashboard/chat', label: 'Chat', icon: MessageSquare },
        { href: '/dashboard/contests', label: 'Contests', icon: Trophy },
        { href: '/dashboard/leaderboard', label: 'Leaderboard', icon: BarChart3 },
        { href: '/dashboard/talent-hub', label: 'Entertainment', icon: Film },
      ],
    },
    {
      label: 'Recreation',
      items: [
        { href: '/dashboard/games', label: 'Games', icon: Gamepad2 },
        {
          href: '#',
          label: 'Chess',
          icon: () => (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M12 2a2.5 2.5 0 0 1 2.5 2.5c0 .74-.31 1.42-.82 1.91L10.5 9.5l1.5 1.5 3.18-3.18a2.5 2.5 0 0 1 4.32 1.59 2.5 2.5 0 0 1-1.23 2.17l-4.27 2.44 2 2 1.5-1.5 2.18-2.18a2.5 2.5 0 0 1 4.32 1.59 2.5 2.5 0 0 1-1.23 2.17l-5.77 3.33c-.7.4-1.5.4-2.2 0L5.23 18a2.5 2.5 0 0 1-1.23-2.17 2.5 2.5 0 0 1 4.32-1.59L10.5 12l-2-2-1.5 1.5-3.18 3.18a2.5 2.5 0 0 1-4.32-1.59A2.5 2.5 0 0 1 4.23 9.4l4.27-2.44-2-2-1.5 1.5L2.82 8.64a2.5 2.5 0 0 1-1.23-2.17 2.5 2.5 0 0 1 4.32-1.59L9.5 8.5l1.5-1.5-3.18-3.18A2.5 2.5 0 0 1 8.5 2.5 2.5 2.5 0 0 1 12 2z" />
            </svg>
          ),
        },
      ],
    },
    {
      label: 'Marketplace',
      items: [
        { href: '/dashboard/wallet', label: 'Wallet', icon: Wallet },
        { href: '/dashboard/rewards', label: 'Rewards', icon: Gift },
        { href: '/dashboard/shop', label: 'Shop', icon: ShoppingCart },
        { href: '/dashboard/tutors', label: 'Tutors', icon: School },
        { href: '#', label: 'Partners', icon: Handshake },
      ],
    },
    {
      label: 'Account',
      items: [
        { href: '/dashboard', label: 'Student', icon: GraduationCap },
        { href: '/dashboard/parental-controls', label: 'Parent', icon: HeartHandshake },
        { href: '/dashboard/parental-controls', label: 'Parental Controls', icon: ShieldCheck },
      ],
    },
  ];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item, index) => (
            <div key={index}>
              {item.items ? (
                <div className="mt-2">
                  <p className="px-4 text-xs font-semibold uppercase text-muted-foreground tracking-wider">
                    {item.label}
                  </p>
                  <SidebarMenu className="py-2">
                    {item.items.map((subItem) => (
                      <SidebarMenuItem key={subItem.label}>
                        <SidebarMenuButton
                          asChild
                          isActive={pathname === subItem.href}
                        >
                          <Link href={subItem.href}>
                            <subItem.icon />
                            <span>{subItem.label}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </div>
              ) : (
                <SidebarMenuItem>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                  >
                    <Link href={item.href!}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )}
            </div>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Card className="m-2 bg-primary/10 border-primary/20">
            <CardContent className="p-4 text-center">
                <p className="text-sm font-semibold mb-2">Upgrade to Pro</p>
                <p className="text-xs text-muted-foreground mb-4">Unlock all features and get unlimited access.</p>
                <Button size="sm" className="w-full">Upgrade</Button>
            </CardContent>
        </Card>
      </SidebarFooter>
    </Sidebar>
  );
}
