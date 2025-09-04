
'use client';

import { Stethoscope, Menu, LayoutDashboard, LogIn, UserPlus, LogOut } from 'lucide-react';
import Link from 'next/link';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Separator } from './ui/separator';
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

export default function Header() {
  const [user, setUser] = useState<{ email: string, role: string } | null>(null);
  const [isClient, setIsClient] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsClient(true);
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    router.push('/login');
  };

  const navLinks = [
    { href: '/chat', label: 'AI Chat' },
    { href: '/sleep', label: 'Sleep & Relax' },
    { href: '/music', label: 'Healing Music' },
    { href: '/meditation', label: 'Meditation' },
    { href: '/mood-tracker', label: 'Mood Tracker' },
    { href: '/blogs', label: 'Blogs' },
    { href: '/professionals', label: 'Professionals' },
    { href: '/sos', label: 'SOS' },
    { href: '/quiz', label: 'Quiz' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2" aria-label="Soulease Home">
          <Stethoscope className="h-8 w-8 text-accent" />
          <span className="text-xl font-bold font-sans text-primary">
            Soulease
          </span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
            <Button variant="ghost" asChild>
                <Link href="/">Home</Link>
            </Button>
          {navLinks.map((link) => (
            <Button variant="ghost" asChild key={link.label}>
              <Link href={link.href}>{link.label}</Link>
            </Button>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          {isClient && user ? (
            <>
               {user.role === 'admin' && (
                <Button asChild variant="outline">
                    <Link href="/dashboard" className="flex items-center gap-2">
                        <LayoutDashboard className="h-4 w-4" />
                        <span>Dashboard</span>
                    </Link>
                </Button>
               )}
              <Button onClick={handleLogout}>
                 <LogOut className="mr-2 h-4 w-4" />
                  Logout
              </Button>
            </>
          ) : (
             <>
                <Button asChild variant="ghost">
                  <Link href="/login">
                    <LogIn className="mr-2 h-4 w-4" />
                    Login
                  </Link>
                </Button>
                <Button asChild>
                  <Link href="/signup">
                     <UserPlus className="mr-2 h-4 w-4" />
                    Sign Up
                  </Link>
                </Button>
              </>
          )}
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="md:hidden">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="dark bg-background">
            <nav className="grid gap-6 text-lg font-medium mt-8">
              <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
                <Stethoscope className="h-6 w-6 text-accent" />
                <span className="text-xl font-bold font-sans text-primary">Soulease</span>
              </Link>
              <Link href="/" className="hover:text-foreground">Home</Link>
              {navLinks.map((link) => (
                 <Link href={link.href} key={link.label} className="text-muted-foreground hover:text-foreground">
                    {link.label}
                </Link>
              ))}
              <Separator />
               <div className="grid gap-4">
                  {isClient && user ? (
                    <>
                       {user.role === 'admin' && (
                        <Button asChild>
                            <Link href="/dashboard" className="flex items-center gap-2">
                                <LayoutDashboard className="h-4 w-4" />
                                <span>Dashboard</span>
                            </Link>
                        </Button>
                       )}
                      <Button onClick={handleLogout}>
                        <LogOut className="mr-2 h-4 w-4" />
                        Logout
                      </Button>
                    </>
                  ) : (
                     <>
                        <Button asChild>
                          <Link href="/login">
                            <LogIn className="mr-2 h-4 w-4" />
                            Login
                          </Link>
                        </Button>
                        <Button asChild variant="outline">
                          <Link href="/signup">
                             <UserPlus className="mr-2 h-4 w-4" />
                            Sign Up
                          </Link>
                        </Button>
                      </>
                  )}
               </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
