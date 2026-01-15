
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { BadgeCheck, Cpu, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const FeatureCard = ({ icon: Icon, title, description, delay }: { icon: React.ElementType, title: string, description: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: true, amount: 0.5 }}
    className="flex items-start gap-4"
  >
    <div className="flex-shrink-0">
      <div className="bg-primary/10 text-primary p-3 rounded-full">
        <Icon className="h-6 w-6" />
      </div>
    </div>
    <div>
      <h3 className="font-bold text-lg text-gray-800 dark:text-gray-200">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
    </div>
  </motion.div>
);

export function WhyChooseUsSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side: Content */}
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200">
              VÌ SAO <span className="text-primary">CHỌN CHÚNG TÔI?</span>
            </h2>
            <p className="text-muted-foreground">
              Kaishi Việt Nhật tự hào là đơn vị tiên phong, mang đến những dòng xe điện chất lượng cao với công nghệ Nhật Bản ưu việt, đáp ứng nhu cầu di chuyển xanh và bền vững của người Việt.
            </p>
            <div className="space-y-6">
              <FeatureCard 
                icon={BadgeCheck}
                title="SẢN PHẨM CHÍNH HÃNG"
                description="Cam kết chất lượng, nguồn gốc xuất xứ rõ ràng, mang lại sự an tâm tuyệt đối cho khách hàng."
                delay={0.2}
              />
              <FeatureCard 
                icon={Cpu}
                title="CÔNG NGHỆ NHẬT BẢN"
                description="Tích hợp những công nghệ tiên tiến nhất từ Nhật Bản, đảm bảo hiệu suất vận hành và độ bền vượt trội."
                delay={0.4}
              />
              <FeatureCard 
                icon={ShieldCheck}
                title="BẢO HÀNH DÀI LÂU"
                description="Chính sách bảo hành uy tín, hỗ trợ kỹ thuật nhanh chóng, đồng hành cùng bạn trên mọi nẻo đường."
                delay={0.6}
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
               viewport={{ once: true, amount: 0.5 }}
            >
              <Button asChild size="lg" className="mt-6 bg-primary hover:bg-primary/90">
                <Link href="/about">Về chúng tôi</Link>
              </Button>
            </motion.div>
          </div>
          {/* Right Side: Image */}
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.7 }}
             viewport={{ once: true, amount: 0.5 }}
             className="relative aspect-square"
          >
            <Image
              src="https://picsum.photos/seed/mechanic/800/800"
              alt="Kỹ thuật viên Kaishi đang kiểm tra xe"
              fill
              className="object-cover rounded-lg shadow-xl"
              sizes="(max-width: 1024px) 100vw, 50vw"
              data-ai-hint="mechanic checking"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
