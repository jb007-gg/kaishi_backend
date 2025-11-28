
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/about', label: 'Giới thiệu' },
  { href: '/e-scooters', label: 'Xe máy điện' },
  { href: '#', label: 'Dịch vụ hậu mãi' },
  { href: '/news', label: 'Tin tức' },
  { href: '#', label: 'Pin & Trạm sạc' },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const pathname = usePathname();
  const isBookingPage = pathname.startsWith('/booking');

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  return (
    <header className={cn(
        "sticky top-0 z-50 w-full",
        isBookingPage ? 'bg-white shadow-md' : 'border-b border-transparent bg-background transition-shadow',
        hasScrolled && !isBookingPage && "shadow-md border-border/40 bg-background/95 backdrop-blur-sm"
    )}>
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
            <Image 
                src="/images/logo_kaishi.png" 
                alt="Kaishi Electric Vehicles"
                width={120}
                height={38}
                className="h-10 w-auto object-contain"
                priority
            />
        </Link>

        {/* Desktop Navigation */}
        <nav className={cn("hidden lg:flex items-center gap-6", isBookingPage && "hidden")}>
          {navLinks.map((link) => (
            <Link key={link.label} href={link.href} className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
           <Button variant="ghost" asChild>
                <Link href="/login">
                    <User className="mr-2" />
                    <span className="hidden sm:inline">Tài khoản</span>
                </Link>
            </Button>
            <Button asChild className={cn(isBookingPage && "hidden")}>
                <Link href="/test-drive">Đăng ký lái thử</Link>
            </Button>
        </div>


        {/* Mobile Navigation Trigger */}
        <div className={cn("lg:hidden", isBookingPage ? 'hidden' : 'flex')}>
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
                     <Image 
                        src="/images/logo_kaishi.png" 
                        alt="Kaishi Electric Vehicles"
                        width={150}
                        height={48}
                        className="h-12 w-auto object-contain"
                     />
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
                            <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                                <User className="mr-2" />
                                Tài khoản
                            </Link>
                        </Button>
                         <Button asChild>
                            <Link href="/test-drive" onClick={() => setIsMobileMenuOpen(false)}>Đăng ký lái thử</Link>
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
