
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, ChevronRight, ChevronLeft } from 'lucide-react';
import { scooters } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

const PRODUCTS_TO_SHOW = 3;

export function BestSellerSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => Math.max(prevIndex - 1, 0));
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      Math.min(prevIndex + 1, scooters.length - PRODUCTS_TO_SHOW)
    );
  };

  const canScrollPrev = currentIndex > 0;
  const canScrollNext = currentIndex < scooters.length - PRODUCTS_TO_SHOW;
  
  // Calculate the offset for each item including the gap.
  // The total width of the container is 100%. The gap is 1.5rem (24px), which we need to account for.
  // Let's use a simpler percentage-based translation and calc() for sizing.
  const itemWidthPercent = 100 / PRODUCTS_TO_SHOW;

  return (
    <section className="py-16 bg-white" data-ai-hint="best seller section">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center">
          <span className="inline-block bg-[#EE3625] text-white text-xs font-bold uppercase px-3 py-1 rounded-sm">
            SẢN PHẨM BÁN CHẠY
          </span>
          <h2 className="text-2xl font-bold text-gray-800 mt-2">
            Xe máy điện học sinh
          </h2>
        </div>

        {/* Product Carousel */}
        <div className="relative mt-8">
            <div className="overflow-hidden">
                <motion.div
                    className="flex -ml-3" // Negative margin to counteract the padding on items
                    animate={{ x: `calc(-${currentIndex * itemWidthPercent}% - ${currentIndex * 0.75}rem)` }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                >
                    {scooters.map((scooter) => {
                         const image = PlaceHolderImages.find((img) => img.id === scooter.images[0].id);
                         return (
                            <div key={scooter.id} className="flex-shrink-0 w-full md:w-1/3 pl-3">
                                <Card className="group overflow-hidden rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
                                    <CardContent className="p-0 flex-grow flex flex-col">
                                        <div className="relative aspect-square">
                                            <Link href={`/e-scooters/${scooter.slug}`}>
                                            {image && (
                                                <Image
                                                src={image.imageUrl}
                                                alt={scooter.name}
                                                fill
                                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                data-ai-hint={image.imageHint}
                                                />
                                            )}
                                            </Link>
                                            <Button
                                            size="icon"
                                            variant="ghost"
                                            className="absolute top-2 right-2 bg-white/70 hover:bg-white text-gray-600 hover:text-red-500 rounded-full h-8 w-8"
                                            >
                                            <Heart className="h-4 w-4" />
                                            <span className="sr-only">Like</span>
                                            </Button>
                                        </div>
                                        <div className="p-4 flex flex-col flex-grow">
                                            <div className="flex-grow">
                                                <p className="text-sm text-gray-600">{scooter.name}</p>
                                                <p className="text-lg font-bold text-black mt-1">
                                                {new Intl.NumberFormat('vi-VN', {
                                                    style: 'currency',
                                                    currency: 'VND',
                                                }).format(scooter.price)}
                                                </p>
                                            </div>
                                            <Button
                                                asChild
                                                size="sm"
                                                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-4 h-8 mt-4 w-fit-content self-end"
                                            >
                                                <Link href={`/booking?model=${scooter.slug}`}>
                                                <span className="text-xs font-bold">MUA NGAY</span>
                                                <ChevronRight className="ml-1 h-4 w-4" />
                                                </Link>
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                         );
                    })}
                </motion.div>
            </div>
            
            {/* Navigation Buttons */}
             <Button 
                onClick={handlePrev} 
                disabled={!canScrollPrev} 
                variant="default"
                size="icon" 
                className="absolute top-1/2 -translate-y-1/2 -left-4 z-10 rounded-full bg-gray-900 text-white shadow-md hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed"
            >
                <ChevronLeft />
                 <span className="sr-only">Previous</span>
            </Button>
             <Button 
                onClick={handleNext} 
                disabled={!canScrollNext} 
                variant="default" 
                size="icon" 
                className="absolute top-1/2 -translate-y-1/2 -right-4 z-10 rounded-full bg-gray-900 text-white shadow-md hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed"
            >
                <ChevronRight />
                <span className="sr-only">Next</span>
            </Button>
        </div>
      </div>
    </section>
  );
}
