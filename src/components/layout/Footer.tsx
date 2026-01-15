
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-300">
      <div className="container mx-auto max-w-7xl px-4 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          {/* Column 1: Company Info */}
          <div className="space-y-4">
             <Link href="/">
                <Image 
                    src="/logo.png" 
                    alt="Kaishi Việt Nhật Logo"
                    width={160}
                    height={40}
                    className="h-10 w-auto object-contain"
                />
            </Link>
            <p className="font-bold text-sm">CÔNG TY TNHH KAISHI VIỆT NHẬT</p>
            <p className="text-xs">Mã Số Thuế: 2400938556</p>
            <p className="text-xs">Địa chỉ: Ccn Nham Sơn – Yên Lư, TT Nham Biền, Huyện Yên Dũng, Bắc Giang, Việt Nam</p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-bold text-base mb-4">VỀ KAISHI</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/about" className="hover:text-primary transition-colors">Giới thiệu</Link></li>
              <li><Link href="/e-scooters" className="hover:text-primary transition-colors">Xe máy điện</Link></li>
              <li><Link href="/news" className="hover:text-primary transition-colors">Tin tức</Link></li>
              <li><Link href="/stores" className="hover:text-primary transition-colors">Showroom & Đại lý</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Điều khoản chính sách</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="font-bold text-base mb-4">HOTLINE</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary" />
                <a href="tel:0964994991" className="text-blue-600 font-semibold hover:underline">0964.994.991</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary" />
                <a href="tel:0868605998" className="text-blue-600 font-semibold hover:underline">0868.605.998</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary" />
                <a href="tel:0976990266" className="text-blue-600 font-semibold hover:underline">0976.990.266</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary" />
                <a href="mailto:kaishivietnhat@gmail.com" className="hover:underline">kaishivietnhat@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-xs text-center sm:text-left">&copy; 2026 Kaishi Viet Nhat. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
