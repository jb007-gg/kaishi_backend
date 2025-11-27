
'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, ChevronRight } from 'lucide-react';
import { scooters } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Scooter } from '@/lib/types';

// Mock data for best sellers, using existing scooter data
const bestSellers = scooters.slice(0, 4);

export function BestSellerSection() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  const onSelect = useCallback((api: CarouselApi) => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!api) return;
    setCount(api.scrollSnapList().length);
    onSelect(api);
    api.on('select', onSelect);
    return () => {
      api.off('select', onSelect);
    };
  }, [api, onSelect]);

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
        <Carousel
          setApi={setApi}
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full mt-8"
        >
          <CarouselContent className="-ml-6">
            {bestSellers.map((scooter) => {
              const image = PlaceHolderImages.find((img) => img.id === scooter.images[0].id);
              return (
                <CarouselItem key={scooter.id} className="pl-6 md:basis-1/2 lg:basis-1/3">
                  <Card className="group overflow-hidden rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-0">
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
                      <div className="p-4">
                        <div className="flex justify-between items-end gap-4">
                          <div>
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
                            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-4 h-8"
                          >
                            <Link href={`/booking?model=${scooter.slug}`}>
                              <span className="text-xs font-bold">MUA NGAY</span>
                              <ChevronRight className="ml-1 h-4 w-4" />
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              );
            })}
          </CarouselContent>
            <div className="hidden lg:block">
                <CarouselPrevious className="absolute left-[-1.5rem] top-1/2 -translate-y-1/2" />
                <CarouselNext className="absolute right-[-1.5rem] top-1/2 -translate-y-1/2" />
            </div>
           
            <div className="flex justify-center items-center gap-4 mt-8 lg:hidden">
              <CarouselPrevious className="static -translate-y-0" />
              <div className="flex items-center gap-2">
                  {Array.from({ length: count }).map((_, index) => (
                  <span
                      key={index}
                      className={`h-1 transition-all duration-300 rounded-full ${
                      current === index ? 'w-6 bg-primary' : 'w-2 bg-gray-300'
                      }`}
                  />
                  ))}
              </div>
              <CarouselNext className="static -translate-y-0" />
          </div>
        </Carousel>

      </div>
    </section>
  );
}
