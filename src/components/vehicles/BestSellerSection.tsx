
'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, ChevronRight, ChevronLeft } from 'lucide-react';
import { scooters } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

const bestSellers = scooters.slice(0, 4); 
const PRODUCTS_PER_PAGE = 3;

export function BestSellerSection() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  const pages = Array.from(
    { length: Math.ceil(bestSellers.length / PRODUCTS_PER_PAGE) },
    (_, i) => bestSellers.slice(i * PRODUCTS_PER_PAGE, (i + 1) * PRODUCTS_PER_PAGE)
  );
  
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

  const scrollPrev = useCallback(() => api?.scrollPrev(), [api]);
  const scrollNext = useCallback(() => api?.scrollNext(), [api]);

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
            loop: false,
          }}
          className="w-full mt-8"
        >
          <CarouselContent className="-ml-6">
            {pages.map((page, pageIndex) => (
              <CarouselItem key={pageIndex} className="pl-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {page.map((scooter) => {
                    const image = PlaceHolderImages.find((img) => img.id === scooter.images[0].id);
                    return (
                        <Card key={scooter.id} className="group overflow-hidden rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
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
                    );
                  })}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
           
            <div className="flex justify-center items-center gap-4 mt-8">
                <Button onClick={scrollPrev} disabled={current === 0} variant="ghost" size="icon" className="rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50">
                    <ChevronLeft />
                </Button>

                <div className="flex items-center gap-2">
                    {Array.from({ length: count }).map((_, index) => (
                        <span
                            key={index}
                            className={cn('h-1 rounded-full transition-all duration-300', 
                                current === index ? 'w-6 bg-blue-600' : 'w-3 bg-gray-300'
                            )}
                        />
                    ))}
                </div>

                <Button onClick={scrollNext} disabled={current === count - 1} variant="ghost" size="icon" className="rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50">
                    <ChevronRight />
                </Button>
            </div>
        </Carousel>

      </div>
    </section>
  );
}
