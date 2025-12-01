'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { Scooter } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ProductHighlightsSection } from '@/components/vehicles/ProductHighlightsSection';
import { ProductSpecsSection } from '@/components/vehicles/ProductSpecsSection';
import Link from 'next/link';
import { ConsultationForm } from '@/components/vehicles/ConsultationForm';
import { BestSellerSection } from '@/components/vehicles/BestSellerSection';
import { motion } from 'framer-motion';

export function ScooterDetailView({ scooter }: { scooter: Scooter }) {
  const [selectedColor, setSelectedColor] = useState(scooter.colors && scooter.colors.length > 0 ? scooter.colors[0] : null);
  const mainImage = scooter.coverImage;

  const topSpeed = scooter.highlights?.maxSpeed;
  const range = scooter.highlights?.range;
  const trunkCapacity = scooter.highlights?.trunkCapacity;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto px-4 pt-8 pb-16 relative overflow-hidden">
        {/* Main Showcase Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative flex flex-col items-center justify-center pt-8 md:pt-16 pb-12 md:pb-20"
        >
          {/* Background Text - SOLID & HIGH CONTRAST */}
          <div className="absolute inset-x-0 top-0 flex items-center justify-center z-0 pointer-events-none">
            <h1 className="text-[20vw] md:text-[15vw] lg:text-[18vw] font-black text-gray-200 dark:text-gray-800/50 uppercase leading-none select-none tracking-wider">
              {scooter.name}
            </h1>
          </div>

          {/* "Tight Cluster" Layout */}
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center gap-8 w-full">
            
            {/* Left Specs - Pulled Inward */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="order-2 lg:order-1 grid grid-cols-3 lg:grid-cols-1 gap-8 text-center lg:text-left w-full lg:w-auto"
            >
              {topSpeed && (
                <div>
                  <p className="text-3xl md:text-4xl font-light">{topSpeed}</p>
                  <p className="text-xs md:text-sm text-muted-foreground mt-1">Tốc độ tối đa</p>
                </div>
              )}
              {range && (
                <div>
                  <p className="text-3xl md:text-4xl font-light">{range}</p>
                  <p className="text-xs md:text-sm text-muted-foreground mt-1">Quãng đường</p>
                </div>
              )}
              {trunkCapacity && (
                <div>
                  <p className="text-3xl md:text-4xl font-light">{trunkCapacity}</p>
                  <p className="text-xs md:text-sm text-muted-foreground mt-1">Độ rộng cốp</p>
                </div>
              )}
            </motion.div>

            {/* Center Image with Shadow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2 flex flex-col items-center flex-shrink-0 lg:w-1/2"
            >
              {mainImage && (
                <Image
                  src={mainImage}
                  alt={`${scooter.name}${selectedColor ? ` in ${selectedColor.name}` : ''}`}
                  width={1000}
                  height={1000}
                  priority
                  className="object-contain w-full h-auto z-10"
                />
              )}
              {/* Contact Shadow */}
              <div className="w-3/4 h-8 bg-black/20 rounded-full blur-2xl -mt-8 z-0" />
            </motion.div>

            {/* Right Color Selector & CTA - Pulled Inward */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="order-3 flex flex-col items-center lg:items-start gap-6"
            >
              {scooter.colors && scooter.colors.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold mb-3 text-muted-foreground text-center lg:text-left">Màu sắc</h3>
                  <div className="flex justify-center lg:justify-start items-center gap-4">
                    {scooter.colors.map(color => (
                      <button
                        key={color.name}
                        title={color.name}
                        onClick={() => setSelectedColor(color)}
                        className={cn(
                          'h-8 w-8 rounded-full border-2 transition-all',
                           selectedColor?.name === color.name
                            ? 'border-primary ring-2 ring-primary/50'
                            : 'border-gray-300 hover:border-gray-400'
                        )}
                        style={{ backgroundColor: color.hex }}
                        aria-label={`Select ${color.name} color`}
                      />
                    ))}
                  </div>
                </div>
              )}
              <Button size="lg" className="px-8 py-6 text-base" asChild>
                <Link href={`/booking?model=${scooter.slug}`}>ĐẶT CỌC NGAY</Link>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
      <ProductHighlightsSection />
      {scooter.detailedSpecs && <ProductSpecsSection specs={scooter.detailedSpecs} />}
      <ConsultationForm />
      <div className="bg-white dark:bg-black">
        <BestSellerSection />
      </div>
    </div>
  );
}
