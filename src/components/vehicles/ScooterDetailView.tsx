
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

export function ScooterDetailView({ scooter }: { scooter: Scooter }) {
  const [selectedColor, setSelectedColor] = useState(scooter.colors ? scooter.colors[0] : null);
  const mainImage = scooter.coverImage;

  // Determine which specs to use: new highlights or old specifications
  const topSpeed = scooter.highlights?.maxSpeed || scooter.specifications?.topSpeed;
  const range = scooter.highlights?.range || scooter.specifications?.range;
  const trunkCapacity = scooter.highlights?.trunkCapacity || scooter.specifications?.trunkCapacity;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto px-4 py-8 relative">
        <div className="relative flex flex-col items-center justify-center pt-8 md:pt-16 pb-12 md:pb-20">
          
          {/* Background Text */}
          <div className="absolute inset-x-0 top-0 flex items-center justify-center z-0 pointer-events-none">
            <h1 className="text-[20vw] md:text-[15vw] lg:text-[18vw] font-black text-gray-100 dark:text-gray-800 uppercase leading-none select-none tracking-wider">
              {scooter.name}
            </h1>
          </div>
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-center">
            {/* Left Specs */}
            <div className="order-2 lg:order-1 col-span-12 lg:col-span-3 grid grid-cols-3 lg:grid-cols-1 gap-4 lg:space-y-10 text-center lg:text-left">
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
            </div>

            {/* Center Image */}
            <div className="order-1 lg:order-2 col-span-12 lg:col-span-6">
              {mainImage && (
                <Image
                  src={mainImage}
                  alt={`${scooter.name}${selectedColor ? ` in ${selectedColor.name}` : ''}`}
                  width={1000}
                  height={1000}
                  priority
                  className="object-cover w-full h-auto"
                />
              )}
            </div>

            {/* Right Pricing & Color */}
            <div className="order-3 col-span-12 lg:col-span-3 flex flex-col items-center lg:items-start gap-8 lg:space-y-10 text-center lg:text-left">
              <div>
                  <p className="text-lg font-semibold">Giá niêm yết: {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(scooter.price)}</p>
                  <p className="text-xs text-muted-foreground mt-1">(Đã gồm VAT, 1 pin, 1 bộ sạc)</p>
              </div>
              
              {scooter.colors && scooter.colors.length > 0 && (
                <div>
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
            </div>
          </div>
          
          <div className="mt-12 md:mt-16 text-center">
            <Button size="lg" className="px-10 py-6 text-base" asChild>
                <Link href={`/booking?model=${scooter.slug}`}>ĐẶT CỌC NGAY</Link>
            </Button>
          </div>
        </div>
      </div>
      <ProductHighlightsSection />
      {scooter.detailedSpecs && <ProductSpecsSection specs={scooter.detailedSpecs} />}
      <ConsultationForm />
      <div className="bg-white">
        <BestSellerSection />
      </div>
    </div>
  );
}
