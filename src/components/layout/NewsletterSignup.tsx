'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useEffect, useState } from 'react';

export function NewsletterSignup() {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient) {
        return null; 
    }

  return (
    <section className="relative py-20 text-white" data-ai-hint="newsletter signup">
      {/* Background Image */}
      <Image
        src="/images/newsletter-bg.jpg"
        alt="Close up of an electric scooter"
        fill
        className="object-cover z-[-2]"
        data-ai-hint="scooter texture"
      />
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-slate-900/70 z-[-1]"></div>

      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-wider">
          Đăng ký nhận thông tin
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-gray-200">
          Đăng ký nhận thông tin chương trình khuyến mãi, dịch vụ Kaishi Việt Nhật.
        </p>

        <form className="mt-8 max-w-lg mx-auto">
          <div className="flex flex-col sm:flex-row gap-0">
            <Input
              type="email"
              placeholder="Nhập email của bạn"
              className="bg-white text-black placeholder:text-gray-500 py-6 text-base sm:rounded-r-none focus:z-10"
              aria-label="Email for newsletter"
            />
            <Button
              type="submit"
              size="lg"
              className="py-6 text-base sm:rounded-l-none"
            >
              ĐĂNG KÝ
            </Button>
          </div>
        </form>

        <div className="mt-6 text-xs text-gray-300 max-w-xl mx-auto">
          Bằng cách đăng ký, Quý khách xác nhận đã đọc, hiểu và đồng ý với{' '}
          <a href="#" className="underline hover:text-white">
            Chính sách Quyền riêng tư của Kaishi Việt Nhật.
          </a>
        </div>
      </div>
    </section>
  );
}
