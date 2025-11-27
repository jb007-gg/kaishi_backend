
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Car, Menu, Globe, User, LifeBuoy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

const navLinks = [
  { href: '/vehicles', label: 'Cars' },
  { href: '/e-scooters/zgoo', label: 'E-Scooters' },
  { href: '/financing', label: 'Financing' },
  { href: '/test-drive', label: 'Test Drive' },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Car className="h-8 w-8 text-primary" />
          <span className="font-bold font-headline text-2xl">
            Electron
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.label} href={link.href} className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                {link.label}
            </Link>
          ))}
        </nav>

        {/* Utility Icons */}
        <div className="hidden lg:flex items-center gap-4">
            <Button variant="ghost" size="icon">
                <User />
                <span className="sr-only">Account</span>
            </Button>
            <Button variant="ghost" size="icon">
                <Globe />
                <span className="sr-only">Language</span>
            </Button>
            <Button variant="ghost" size="icon">
                <LifeBuoy />
                <span className="sr-only">Support</span>
            </Button>
        </div>


        {/* Mobile Navigation */}
        <div className="lg:hidden">
          <Sheet
            open={isMobileMenuOpen}
            onOpenChange={setIsMobileMenuOpen}
          >
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
              <div className="p-4">
                <div className="mb-6">
                   <Link href="/" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
                    <Car className="h-6 w-6 text-primary" />
                    <span className="font-bold font-headline text-lg">
                      Electron
                    </span>
                  </Link>
                </div>
                <div className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="block p-3 rounded-md hover:bg-muted font-medium"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <hr/>
                   <div className="flex items-center gap-4 pt-4">
                        <Button variant="ghost" size="icon">
                            <User />
                            <span className="sr-only">Account</span>
                        </Button>
                        <Button variant="ghost" size="icon">
                            <Globe />
                            <span className="sr-only">Language</span>
                        </Button>
                        <Button variant="ghost" size="icon">
                            <LifeBuoy />
                            <span className="sr-only">Support</span>
                        </Button>
                    </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
