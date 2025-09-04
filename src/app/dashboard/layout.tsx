
'use client';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
  SidebarGroup,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import {
  Users,
  Bell,
  Settings,
  LayoutDashboard,
  HeartPulse,
  ListMusic,
  FolderKanban,
  Music4,
  DollarSign,
  BrainCircuit,
  Bot,
  BedDouble,
  Smile,
  BookOpen,
  Phone,
  Stethoscope,
  LogOut,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);
  const [user, setUser] = useState<{ email: string; role: string } | null>(null);

  useEffect(() => {
    setIsClient(true);
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        if (parsedUser.role === 'admin') {
            setUser(parsedUser);
        } else {
            router.push('/login');
        }
    } else {
      router.push('/login');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    router.push('/login');
  };

  const isActive = (path: string) => {
    return pathname.startsWith(path);
  };

  const menuItems = [
    { href: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard /> },
    { href: '/dashboard/users', label: 'App Users', icon: <Users /> },
  ];

  const appFeatures = [
    { href: '/chat', label: 'AI Chatbot', icon: <Bot /> },
    { href: '/sleep', label: 'Sleep & Relax', icon: <BedDouble /> },
    { href: '/music', label: 'Healing Music', icon: <Music4 /> },
    { href: '/meditation', label: 'Meditation', icon: <Stethoscope /> },
    { href: '/mood-tracker', label: 'Mood Tracker', icon: <Smile /> },
    { href: '/blogs', label: 'Wellness Hub', icon: <BookOpen /> },
    { href: '/sos', label: 'SOS & Crisis', icon: <Phone /> },
  ];

  if (!isClient || !user) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <BrainCircuit className="h-12 w-12 animate-spin text-accent" />
      </div>
    );
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <BrainCircuit className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold font-headline text-primary">
              MindMate
            </span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarGroup>
                <SidebarGroupLabel>Main</SidebarGroupLabel>
                {menuItems.map((item) => (
                    <SidebarMenuItem key={item.label}>
                        <SidebarMenuButton asChild isActive={pathname === item.href} tooltip={{ children: item.label }}>
                            <Link href={item.href}>
                                {item.icon}
                                <span>{item.label}</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel>App Features</SidebarGroupLabel>
              {appFeatures.map((item) => (
                <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton asChild isActive={isActive(item.href)} tooltip={{ children: item.label }}>
                        <Link href={item.href}>
                            {item.icon}
                            <span>{item.label}</span>
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarGroup>
            
            <SidebarGroup>
              <SidebarGroupLabel>System</SidebarGroupLabel>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={isActive('/dashboard/notifications')}
                  tooltip={{ children: 'Notification Panel' }}
                >
                  <Link href="#">
                    <Bell />
                    <span>Notification Panel</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={isActive('/dashboard/subscriptions')}
                  tooltip={{ children: 'Subscription Plans' }}
                >
                  <Link href="#">
                    <DollarSign />
                    <span>Subscription Plans</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={isActive('/dashboard/settings')}
                  tooltip={{ children: 'Configuration' }}
                >
                  <Link href="#">
                    <Settings />
                    <span>Configuration</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarGroup>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <div className="flex items-center gap-2 mb-4">
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>AD</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="font-semibold text-sm">Admin</span>
              <span className="text-xs text-muted-foreground">
                {user.email}
              </span>
            </div>
          </div>
           <Button variant="outline" size="sm" onClick={handleLogout} className="w-full">
                <LogOut className="mr-2 h-4 w-4" />
                Logout
            </Button>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex items-center justify-between p-4 bg-background border-b">
          <SidebarTrigger />
          <h2 className="text-xl font-semibold">Dashboard</h2>
          <Button asChild>
            <Link href="/">Go to Homepage</Link>
          </Button>
        </header>
        <main className="p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
