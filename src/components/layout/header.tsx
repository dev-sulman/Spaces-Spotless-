"use client";

import Link from "next/link";
import { Menu, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Sparkles className="h-6 w-6 text-primary" />
            <span className="font-bold sm:inline-block">
              Spotless Spaces
            </span>
          </Link>
          <nav className="hidden items-center gap-6 text-sm md:flex">
            <Link
              href="/#services"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Services
            </Link>
            <Link
              href="/#booking"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Book Now
            </Link>
            <Link
              href="/#faq"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              FAQ
            </Link>
            <Link
              href="/gallery"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Gallery
            </Link>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="pr-0">
              <Link href="/" className="mr-6 flex items-center space-x-2" onClick={() => setIsOpen(false)}>
                <Sparkles className="h-6 w-6 text-primary" />
                <span className="font-bold">Spotless Spaces</span>
              </Link>
              <div className="my-4 h-[calc(100vh-8rem)] pb-10 pl-6">
                <div className="flex flex-col space-y-3">
                  <Link href="/#services" className="text-foreground" onClick={() => setIsOpen(false)}>Services</Link>
                  <Link href="/#booking" className="text-foreground/60" onClick={() => setIsOpen(false)}>Book Now</Link>
                  <Link href="/#faq" className="text-foreground/60" onClick={() => setIsOpen(false)}>FAQ</Link>
                  <Link href="/gallery" className="text-foreground/60" onClick={() => setIsOpen(false)}>Gallery</Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
          <nav className="hidden md:flex items-center gap-2">
            <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/#booking">Get a Quote</Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
