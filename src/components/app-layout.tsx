
'use client';

import { usePathname } from 'next/navigation';
import Header from '@/components/header';
import Footer from '@/components/footer';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const noHeaderFooter = ['/login', '/signup'].includes(pathname) || pathname.startsWith('/dashboard');

  return (
    <>
      {!noHeaderFooter && <Header />}
      <main className="flex-grow">{children}</main>
      {!noHeaderFooter && <Footer />}
    </>
  );
}
