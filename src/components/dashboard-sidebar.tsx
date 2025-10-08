
'use client';

import {
  BarChart3,
  Book,
  BookOpen,
  Brain,
  Coins,
  Film,
  Gamepad2,
  Gift,
  Handshake,
  HelpCircle,
  LayoutGrid,
  LifeBuoy,
  MessageSquare,
  School,
  Shield,
  ShieldCheck,
  ShoppingCart,
  Trophy,
  UserCircle,
  Users,
  Wallet,
  DollarSign,
  CreditCard,
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  SidebarMenuSkeleton,
} from './ui/sidebar';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Logo } from './logo';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

const studentMenuItems = [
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
      ],
    },
    {
      label: 'Marketplace',
      items: [
        { href: '/dashboard/wallet', label: 'Wallet', icon: Wallet },
        { href: '/dashboard/rewards', label: 'Rewards', icon: Gift },
        { href: '/dashboard/shop', label: 'Shop', icon: ShoppingCart },
        { href: '/dashboard/tutors', label: 'Tutors', icon: School },
        { href: '/dashboard/partners', label: 'Partners', icon: Handshake },
        { href: '/dashboard/billing', label: 'Billing', icon: CreditCard },
      ],
    },
     { href: '/dashboard/support', label: 'Support', icon: LifeBuoy },
  ];
  
const parentMenuItems = [
    { href: '/dashboard/parental-controls', label: 'Parental Controls', icon: ShieldCheck },
    { href: '/dashboard/profile', label: 'My Profile', icon: UserCircle },
    { href: '/dashboard/support', label: 'Support', icon: LifeBuoy },
];

const adminMenuItems = [
    { href: '/dashboard/admin', label: 'Admin Dashboard', icon: Shield },
    { href: '/dashboard/admin/users', label: 'User Management', icon: Users },
    { href: '/dashboard/admin/partners', label: 'Partner Management', icon: Handshake },
    { href: '/dashboard/admin/contests', label: 'Contest Management', icon: Trophy },
    { href: '/dashboard/admin/content', label: 'Content Moderation', icon: Book },
    { href: '/dashboard/admin/monetization', label: 'Monetization', icon: DollarSign },
    { href: '/dashboard/profile', label: 'My Profile', icon: UserCircle },
    { href: '/dashboard/support', label: 'Support', icon: LifeBuoy },
]

export function DashboardSidebar({ userRole, isLoading }: { userRole?: 'student' | 'parent' | 'admin', isLoading: boolean }) {
  const pathname = usePathname();
  
  const getMenuItems = () => {
    switch (userRole) {
        case 'parent': return parentMenuItems;
        case 'admin': return adminMenuItems;
        default: return studentMenuItems;
    }
  }

  const menuItems = getMenuItems();

  return (
    <Sidebar>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
         {isLoading ? (
            <div className="p-2 space-y-2">
                <SidebarMenuSkeleton showIcon />
                <SidebarMenuSkeleton showIcon />
                <SidebarMenuSkeleton showIcon />
            </div>
         ) : (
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
                            isActive={pathname === subItem.href || (subItem.href === '/dashboard/admin/monetization' && pathname.startsWith('/dashboard/admin/monetization'))}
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
                        isActive={pathname === item.href || (item.href === '/dashboard/admin' && pathname.startsWith('/dashboard/admin'))}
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
         )}
      </SidebarContent>
      <SidebarFooter>
        {userRole === 'student' && (
            <Card className="m-2 bg-primary/10 border-primary/20">
                <CardContent className="p-4 text-center">
                    <p className="text-sm font-semibold mb-2">Upgrade to Pro</p>
                    <p className="text-xs text-muted-foreground mb-4">Unlock all features and get unlimited access.</p>
                    <Button size="sm" className="w-full" asChild>
                        <Link href="/dashboard/billing">Upgrade</Link>
                    </Button>
                </CardContent>
            </Card>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
