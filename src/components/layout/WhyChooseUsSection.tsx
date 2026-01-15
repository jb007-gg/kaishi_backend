
'use client';

import { Button } from '@/components/ui/button';
import { Cog, Lightbulb, Tag } from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    icon: Cog,
    title: 'Công Nghệ Xe Tiên Tiến',
    description:
      'Xe điện Kaishi Việt Nhật được sản xuất với công nghệ tiên tiến, kết hợp giữa nền tảng công nghệ của Nhật Bản và sự sáng tạo các kỹ sư Việt Nam. Điều này mang lại cho xe khả năng vận hành êm ái, an toàn...',
  },
  {
    icon: Lightbulb,
    title: 'Thiết Kế Hiện Đại',
    description:
      'Kaishi Việt Nhật sở hữu thiết kế ngoại thất và nội thất hiện đại, tinh tế, phù hợp với xu hướng và thị hiếu của người tiêu dùng. Điều này giúp xe trở nên hấp dẫn và thu hút khách hàng.',
  },
  {
    icon: Tag,
    title: 'Giá Cả Cạnh Tranh',
    description:
      'So với các dòng xe điện khác, Kaishi Việt Nhật có mức giá cạnh tranh hơn nhờ vào lợi nguồn linh kiện nhập khẩu giá tốt, chi phí sản xuất thấp. Điều này giúp xe trở nên phù hợp với nhiều đối tượng khách hàng.',
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="relative py-20 bg-gray-50 dark:bg-gray-900/50">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 bg-repeat z-0 opacity-5 dark:opacity-20"
        style={{ backgroundImage: "url('/images/map-pattern.png')" }}
      ></div>
      {/* White Overlay */}
      <div className="absolute inset-0 bg-gray-50/90 dark:bg-gray-900/90 z-10"></div>
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground">
            Vì Sao Nên{' '}
            <span className="text-primary">Chọn Chúng Tôi?</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <div key={index} className="text-center flex flex-col items-center">
              <div className="mb-4">
                <feature.icon className="h-16 w-16 text-primary" strokeWidth={1} />
              </div>
              <h3 className="text-lg font-bold uppercase mb-3 text-foreground">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Button 
            asChild
            size="lg"
            className="rounded-full px-8 py-6 text-base font-bold"
          >
            <Link href="/about">Về chúng tôi</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
