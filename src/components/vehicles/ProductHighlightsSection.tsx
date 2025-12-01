'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Leaf, LayoutGrid, Cog, Cpu } from 'lucide-react';

const features = {
  left: [
    {
      icon: Leaf,
      title: 'KIỂU DÁNG',
      description:
        'Thiết kế hiện đại với các đường nét bo tròn mềm mại. Đèn pha được cách tân mang lại vẻ ngoài độc đáo, thời thượng, nổi bật phong cách cá nhân trên mọi hành trình.',
    },
    {
      icon: LayoutGrid,
      title: 'TIỆN ÍCH',
      description:
        'Pin LFP tích hợp dưới sàn xe giúp tối ưu trọng tâm, vận hành ổn định và sàn để chân rộng rãi, tư thế ngồi thoải mái, dễ chịu.',
    },
  ],
  right: [
    {
      icon: Cog,
      title: 'BỀN BỈ & AN TOÀN',
      description:
        'Động cơ đạt tiêu chuẩn chống nước IP67 vượt trội, an tâm di chuyển linh hoạt nội đô trong điều kiện thời tiết mưa, ngập.',
    },
    {
      icon: Cpu,
      title: 'TIẾT KIỆM',
      description:
        'Xe sử dụng động cơ điện bền bỉ, tối ưu chi phí bảo dưỡng. Sạc điện tiết kiệm tại hệ thống trụ sạc trên toàn quốc.',
    },
  ],
};

const viewportConfig = { once: true, amount: 0.3 };

const leftVariant = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0 },
};

const rightVariant = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0 },
};

const imageVariant = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: "easeOut" } },
};


export function ProductHighlightsSection() {
  return (
    <section className="py-20 bg-white dark:bg-gray-900/50 overflow-x-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left Column */}
          <div className="md:col-span-4 lg:col-span-3 text-left md:text-right space-y-12">
            {features.left.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="flex flex-row-reverse md:flex-row items-start gap-4"
                variants={leftVariant}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                transition={{ duration: 0.8, ease: 'easeOut', delay: index * 0.2 }}
              >
                <div className="text-left md:text-right flex-grow">
                  <h3 className="text-base font-bold uppercase text-gray-800 dark:text-gray-200">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    {feature.description}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <feature.icon className="h-8 w-8 text-gray-400 dark:text-gray-500" strokeWidth={1.5} />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Center Image */}
          <motion.div 
            className="md:col-span-4 lg:col-span-6 order-first md:order-none"
            variants={imageVariant}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <Image
              src="/images/product/daruma-blue-transparent.webp"
              alt="Daruma Blue E-Scooter"
              width={800}
              height={800}
              className="object-contain w-full h-auto"
            />
          </motion.div>

          {/* Right Column */}
          <div className="md:col-span-4 lg:col-span-3 text-left space-y-12">
            {features.right.map((feature, index) => (
              <motion.div 
                key={feature.title} 
                className="flex items-start gap-4"
                variants={rightVariant}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                transition={{ duration: 0.8, ease: 'easeOut', delay: index * 0.2 }}
              >
                 <div className="flex-shrink-0">
                  <feature.icon className="h-8 w-8 text-gray-400 dark:text-gray-500" strokeWidth={1.5} />
                </div>
                <div className="flex-grow">
                  <h3 className="text-base font-bold uppercase text-gray-800 dark:text-gray-200">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
