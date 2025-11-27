
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Phone, Mail, Send, Facebook, Youtube } from 'lucide-react';

// A simple component for the Zalo icon as it's not in Lucide
const ZaloIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M16.5 20.505a2.5 2.5 0 0 1-2.482-2.99l.86-4.99H9.122l-1.04 4.97a2.5 2.5 0 0 1-2.48 3.02H3.5l3.86-18h3.28l-1.06 4.94h4.94l.86-4.94h3.28L18.5 20.505h-2z" />
    </svg>
);


export function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-300">
      <div className="container mx-auto max-w-7xl px-4 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Company Info */}
          <div className="space-y-4">
             <Link href="/">
                <Image 
                    src="/images/logo_kaishi.png" 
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
              <li><Link href="#" className="hover:text-primary transition-colors">Giới thiệu</Link></li>
              <li><Link href="/e-scooters/zgoo" className="hover:text-primary transition-colors">Xe máy điện</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Tin tức</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Showroom & Đại lý</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Điều khoản chính sách</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="font-bold text-base mb-4">HOTLINE</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary" />
                <a href="tel:0396112998" className="text-blue-600 text-lg font-bold hover:underline">0396 112 998</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary" />
                <a href="mailto:lienhe@kaishi.vn" className="hover:underline">lienhe@kaishi.vn</a>
              </li>
            </ul>
          </div>
          
          {/* Column 4: Newsletter */}
          <div>
             <h3 className="font-bold text-base mb-4">ĐĂNG KÝ NHẬN THÔNG TIN</h3>
             <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Đăng ký nhận thông tin chương trình khuyến mãi, dịch vụ Kaishi.</p>
             <form className="space-y-4">
                <div className="flex gap-2">
                    <Input
                        type="email"
                        placeholder="Nhập email của quý khách"
                        className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700 h-11 flex-grow"
                        aria-label="Email for newsletter"
                    />
                    <Button type="submit" size="default" style={{ backgroundColor: '#1A73E8' }} className="h-11 shrink-0">
                        <Send className="h-4 w-4" />
                    </Button>
                </div>
                <div className="flex items-start space-x-2">
                    <Checkbox id="terms" className="mt-1" />
                    <label
                        htmlFor="terms"
                        className="text-xs text-gray-500 dark:text-gray-400 leading-snug"
                    >
                        Tôi đồng ý cho phép Kaishi Việt Nhật xử lý dữ liệu cá nhân của tôi để gửi các thông tin marketing và quảng cáo.
                    </label>
                </div>
             </form>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-xs text-center sm:text-left">&copy; {new Date().getFullYear()} Kaishi Viet Nhat. All rights reserved.</p>
          <div className="flex items-center gap-6">
             <div className="flex space-x-5">
              <Link href="#" aria-label="Facebook" className="hover:text-primary transition-colors"><Facebook size={22} /></Link>
              <Link href="#" aria-label="YouTube" className="hover:text-primary transition-colors"><Youtube size={22} /></Link>
              <Link href="#" aria-label="Zalo" className="hover:text-primary transition-colors"><ZaloIcon /></Link>
            </div>
            {/* Placeholder for the official seal */}
            <div className="h-10 w-28 bg-gray-300 dark:bg-gray-600 rounded flex items-center justify-center text-xs text-gray-500 dark:text-gray-400">
                Badge
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
