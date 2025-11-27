import Link from 'next/link';
import { Car, Twitter, Facebook, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Car className="h-6 w-6 text-primary" />
              <span className="font-bold font-headline text-lg">Electron Motors</span>
            </Link>
            <p className="text-muted-foreground text-sm">
              Driving the future, sustainably.
            </p>
          </div>
          <div className="col-span-1">
            <h3 className="font-semibold mb-4">Vehicles</h3>
            <ul className="space-y-2">
              <li><Link href="/vehicles/aura" className="text-sm text-muted-foreground hover:text-primary">Electron Aura</Link></li>
              <li><Link href="/vehicles/nebula" className="text-sm text-muted-foreground hover:text-primary">Electron Nebula</Link></li>
              <li><Link href="/vehicles/pulse" className="text-sm text-muted-foreground hover:text-primary">Electron Pulse</Link></li>
            </ul>
          </div>
          <div className="col-span-1">
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">About Us</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Careers</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Press</Link></li>
            </ul>
          </div>
          <div className="col-span-1">
             <h3 className="font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Twitter size={20} />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Facebook size={20} />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Instagram size={20} />
                <span className="sr-only">Instagram</span>
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Electron Motors. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
