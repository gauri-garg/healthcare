
import Link from 'next/link';
import { BrainCircuit } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-background border-t border-white/10 mt-auto">
      <div className="container mx-auto px-4 py-8 md:px-6">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <BrainCircuit className="h-8 w-8 text-accent" />
              <span className="text-xl font-bold font-headline text-primary">
                Soulease
              </span>
            </Link>
            <p className="text-muted-foreground text-sm">
              Soulease is for wellness support, not a replacement for professional therapy.
            </p>
          </div>
          <div>
            <h3 className="font-semibold font-headline mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-muted-foreground hover:text-foreground">Home</Link></li>
              <li><Link href="/#features" className="text-muted-foreground hover:text-foreground">Features</Link></li>
              <li><Link href="/chat" className="text-muted-foreground hover:text-foreground">AI Chat</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-foreground">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold font-headline mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Privacy Policy</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Terms of Service</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold font-headline mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              {/* Social links can be added here */}
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-white/10 pt-4 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Soulease. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
