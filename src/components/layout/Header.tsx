
'use client';

import * as React from 'react';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, User, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/about', label: 'Giới thiệu' },
  { href: '/e-scooters', label: 'Xe máy điện' },
  { href: '#', label: 'Phụ kiện' },
  {
    label: 'Dịch vụ & Hướng dẫn',
    children: [
      {
        href: '/warranty-policy',
        title: 'Chính sách bảo hành',
        description: 'Thông tin chi tiết về chính sách bảo hành sản phẩm.',
      },
      {
        href: '/user-manuals',
        title: 'Hướng dẫn sử dụng',
        description: 'Tài liệu hướng dẫn sử dụng các dòng xe.',
      },
      {
        href: '/service-centers',
        title: 'Trung tâm dịch vụ',
        description: 'Tìm kiếm các trung tâm dịch vụ gần bạn.',
      },
    ],
  },
  { href: '#', label: 'Đại lý' },
  { href: '/news', label: 'Tin tức' },
];

const ListItem = React.forwardRef<
  React.ElementRef<'a'>,
  React.ComponentPropsWithoutRef<'a'>
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            'block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = 'ListItem';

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
    <>
      <div className="bg-primary text-primary-foreground text-xs text-center py-1.5 px-4">
        <span>Giao hàng miễn phí cho tất cả các đơn đặt hàng</span>
      </div>
      <header
        className={cn(
          'sticky top-0 z-50 w-full',
          isBookingPage
            ? 'bg-white shadow-md'
            : 'border-b border-transparent bg-background transition-shadow',
          hasScrolled &&
            !isBookingPage &&
            'shadow-md border-border/40 bg-background/95 backdrop-blur-sm'
        )}
      >
        <div className="container mx-auto flex h-20 items-center justify-between px-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logo.png"
              alt="Kaishi Electric Vehicles"
              width={120}
              height={38}
              className="h-10 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <NavigationMenu
            className={cn('hidden lg:flex', isBookingPage && 'hidden')}
          >
            <NavigationMenuList>
              {navLinks.map((link) =>
                link.children ? (
                  <NavigationMenuItem key={link.label}>
                    <NavigationMenuTrigger>{link.label}</NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
                        {link.children.map((component) => (
                          <ListItem
                            key={component.title}
                            title={component.title}
                            href={component.href}
                          >
                            {component.description}
                          </ListItem>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                ) : (
                  <NavigationMenuItem key={link.label}>
                    <Link href={link.href!} passHref>
                      <NavigationMenuLink
                        className={navigationMenuTriggerStyle()}
                      >
                        {link.label}
                      </NavigationMenuLink>
                    </Link>
                  </NavigationMenuItem>
                )
              )}
            </NavigationMenuList>
          </NavigationMenu>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild className="hidden sm:flex">
              <Link href="/login">
                <User className="mr-2" />
                <span>Tài khoản</span>
              </Link>
            </Button>
            <Button asChild className={cn(isBookingPage && 'hidden')}>
              <Link href="/test-drive">Đăng ký tư vấn</Link>
            </Button>
          </div>

          {/* Mobile Navigation Trigger */}
          <div className={cn('lg:hidden', isBookingPage ? 'hidden' : 'flex')}>
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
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
                    <Link
                      href="/"
                      className="flex items-center gap-2"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Image
                        src="/logo.png"
                        alt="Kaishi Electric Vehicles"
                        width={150}
                        height={48}
                        className="h-12 w-auto object-contain"
                      />
                    </Link>
                  </div>
                  <div className="flex flex-col gap-1">
                    {navLinks.map((link) => (
                       <Link
                          key={link.label}
                          href={link.href || '#'}
                          className="block p-3 rounded-md hover:bg-muted font-medium"
                          onClick={() => {
                            if (!link.children) setIsMobileMenuOpen(false);
                          }}
                        >
                          {link.label}
                        </Link>
                    ))}
                    <hr />
                    <div className="flex flex-col gap-4 pt-4">
                      <Button variant="outline" asChild>
                        <Link
                          href="/login"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <User className="mr-2" />
                          Tài khoản
                        </Link>
                      </Button>
                      <Button asChild>
                        <Link
                          href="/test-drive"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          Đăng ký tư vấn
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}
