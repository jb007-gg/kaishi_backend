
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Facebook, Twitter, Youtube, Instagram, Send } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto max-w-7xl px-4 pt-16 pb-8">
        {/* Lead Gen Section */}
        <div className="bg-gray-800 p-8 rounded-lg mb-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Register for Information
          </h2>
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
            Get the latest news, updates, and promotional offers from Electron Motors directly to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <Input
              type="email"
              placeholder="Enter your email address"
              className="bg-gray-700 border-gray-600 text-white placeholder:text-gray-400 h-12 flex-grow"
              aria-label="Email for registration"
            />
            <Button type="submit" size="lg" className="bg-primary hover:bg-primary/90 h-12">
              Register <Send className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </div>

        {/* Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8 text-sm">
          <div>
            <h3 className="font-semibold text-white mb-4">About Us</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="hover:text-primary transition-colors">Our Story</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Press</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Investor Relations</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Showrooms</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="hover:text-primary transition-colors">Find a Store</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Test Drive</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Fleet & Business</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Support</h3>
            <ul className="space-y-3">
              <li><p className="font-bold">Hotline: <Link href="tel:18001234" className="hover:text-primary transition-colors">1800 1234</Link></p></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">FAQ</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Warranty</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Connect With Us</h3>
            <div className="flex space-x-5">
              <Link href="#" aria-label="Facebook" className="hover:text-primary transition-colors"><Facebook size={22} /></Link>
              <Link href="#" aria-label="Twitter" className="hover:text-primary transition-colors"><Twitter size={22} /></Link>
              <Link href="#" aria-label="Instagram" className="hover:text-primary transition-colors"><Instagram size={22} /></Link>
              <Link href="#" aria-label="YouTube" className="hover:text-primary transition-colors"><Youtube size={22} /></Link>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 pt-8 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Electron Motors. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
