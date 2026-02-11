import Link from 'next/link';
import { Sparkles, Twitter, Facebook, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-card">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Sparkles className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg">Spotless Spaces</span>
          </div>
          <nav className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 mb-4 md:mb-0">
            <Link href="/#services" className="text-sm text-foreground/80 hover:text-foreground">
              Services
            </Link>
            <Link href="/#booking" className="text-sm text-foreground/80 hover:text-foreground">
              Book Now
            </Link>
            <Link href="/#faq" className="text-sm text-foreground/80 hover:text-foreground">
              FAQ
            </Link>
            <Link href="/gallery" className="text-sm text-foreground/80 hover:text-foreground">
              Gallery
            </Link>
          </nav>
          <div className="flex space-x-4">
            <Link href="#" className="text-foreground/60 hover:text-foreground">
              <Twitter className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-foreground/60 hover:text-foreground">
              <Facebook className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-foreground/60 hover:text-foreground">
              <Instagram className="h-5 w-5" />
            </Link>
          </div>
        </div>
        <div className="mt-8 text-center text-sm text-foreground/60">
          © {new Date().getFullYear()} nova tech stdio llc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
