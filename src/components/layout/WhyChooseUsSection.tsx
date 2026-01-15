
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Settings, Lightbulb, Tag } from 'lucide-react';
import { motion } from 'framer-motion';

const FeatureCard = ({ icon: Icon, title, description, delay }: { icon: React.ElementType, title: string, description: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: true, amount: 0.5 }}
    className="text-center"
  >
    <div className="flex justify-center mb-4">
      <div className="text-primary p-3">
        <Icon className="h-12 w-12" />
      </div>
    </div>
    <div>
      <h3 className="font-bold text-lg text-gray-800 dark:text-gray-200">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground px-4">{description}</p>
    </div>
  </motion.div>
);

export function WhyChooseUsSection() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-950">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200">
              Vì Sao Nên <span className="text-primary">Chọn Chúng Tôi?</span>
            </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-12 items-start mb-16">
            <FeatureCard 
                icon={Settings}
                title="CÔNG NGHỆ XE TIÊN TIẾN"
                description="Xe điện Kaishi Việt Nhật được sản xuất với công nghệ tiên tiến, kết hợp giữa nền tảng công nghệ của Nhật Bản và sự sáng tạo các kỹ sư Việt Nam. Điều này mang lại cho xe khả năng vận hành êm ái, an toàn..."
                delay={0.2}
              />
               <FeatureCard 
                icon={Lightbulb}
                title="THIẾT KẾ HIỆN ĐẠI"
                description="Kaishi Việt Nhật sở hữu thiết kế ngoại thất và nội thất hiện đại, tinh tế, phù hợp với xu hướng và thị hiếu của người tiêu dùng. Điều này giúp xe trở nên hấp dẫn và thu hút khách hàng."
                delay={0.4}
              />
               <FeatureCard 
                icon={Tag}
                title="GIÁ CẢ CẠNH TRANH"
                description="So với các dòng xe điện khác, Kaishi Việt Nhật có mức giá cạnh tranh hơn nhờ vào lợi nguồn linh kiện nhập khẩu giá tốt, chi phí sản xuất thấp. Điều này giúp xe trở nên phù hợp với nhiều đối tượng khách hàng."
                delay={0.6}
              />
        </div>
         <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            viewport={{ once: true, amount: 0.5 }}
            className="text-center"
        >
            <Button asChild size="lg">
                <Link href="/about">Về chúng tôi</Link>
            </Button>
        </motion.div>
      </div>
    </section>
  );
}
