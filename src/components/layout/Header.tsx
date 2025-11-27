
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/#introduction', label: 'Introduction' },
  { href: '/e-scooters/zgoo', label: 'E-Scooters' },
  { href: '#', label: 'Accessories' },
  { href: '#', label: 'After-sales Service' },
  { href: '#', label: 'Battery & Charging' },
];

const KaishiLogo = () => (
    <svg 
      width="150" 
      height="40" 
      viewBox="0 0 240 60"
      xmlns="http://www.w3.org/2000/svg" 
      className="h-10 w-auto"
    >
        <defs>
            <path id="hexagon" d="M30 0 L60 15 L60 45 L30 60 L0 45 L0 15 Z" />
        </defs>
        
        <g>
            <use href="#hexagon" fill="#A41C20" />
            <text 
              x="30" y="38" 
              fontFamily="Georgia, serif" 
              fontSize="28" 
              fill="#F0D060" 
              textAnchor="middle" 
              fontStyle="italic"
              fontWeight="bold">
                KS
            </text>
        </g>

        <text x="75" y="40" fontFamily="sans-serif" fontSize="32" fill="currentColor" fontWeight="bold">
            KAISHI
        </text>
    </svg>
);


export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  return (
    <header className={cn(
        "sticky top-0 z-50 w-full border-b border-transparent bg-background transition-shadow",
        hasScrolled && "shadow-md border-border/40 bg-background/95 backdrop-blur-sm"
    )}>
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <KaishiLogo />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.label} href={link.href} className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-4">
           <Button variant="ghost" asChild>
                <Link href="#">
                    <User className="mr-2" />
                    Account
                </Link>
            </Button>
            <Button asChild>
                <Link href="/test-drive">Register for Test Drive</Link>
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
                <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="p-4">
                <div className="mb-6">
                   <Link href="/" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
                    <KaishiLogo />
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
                   <div className="flex flex-col gap-4 pt-4">
                        <Button variant="outline" asChild>
                            <Link href="#" onClick={() => setIsMobileMenuOpen(false)}>
                                <User className="mr-2" />
                                Account
                            </Link>
                        </Button>
                         <Button asChild>
                            <Link href="/test-drive" onClick={() => setIsMobileMenuOpen(false)}>Register for Test Drive</Link>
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
