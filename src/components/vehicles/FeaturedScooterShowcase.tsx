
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
import { Button } from '@/components/ui/button';
import { scooters } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Gauge, BatteryCharging, ShoppingBag, Tag } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export function FeaturedScooterShowcase() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onSelect = useCallback((api: CarouselApi) => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!api) return;
    setScrollSnaps(api.scrollSnapList());
    api.on('select', onSelect);
    onSelect(api);
    return () => {
      api.off('select', onSelect);
    };
  }, [api, onSelect]);

  const scrollTo = useCallback((index: number) => api?.scrollTo(index), [api]);

  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-900" data-ai-hint="e-scooter showcase">
      <div className="container mx-auto px-4">
        <Carousel
          setApi={setApi}
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {scooters.map((scooter) => {
              const image = PlaceHolderImages.find((img) => img.id === scooter.image.id);
              return (
                <CarouselItem key={scooter.id} className="pl-4">
                  <Card className="bg-white dark:bg-gray-800/50 border-none shadow-none overflow-visible">
                    <CardContent className="p-0 relative">
                      <div className="relative text-center pt-12 pb-24 px-8 rounded-lg overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <h2 className="text-[14rem] font-black text-gray-100 dark:text-gray-800 uppercase leading-none opacity-50 select-none">
                            {scooter.name.split(' ')[0]}
                          </h2>
                        </div>
                        <div className="relative z-10 w-full aspect-video max-w-2xl mx-auto">
                          {image && (
                            <Image
                              src={image.imageUrl}
                              alt={image.description}
                              fill
                              className="object-contain"
                              sizes="(max-width: 768px) 100vw, 800px"
                              data-ai-hint={image.imageHint}
                            />
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden -mt-16 relative z-20 shadow-lg">
                         <div className="bg-white dark:bg-gray-800 p-4 flex flex-col items-center justify-center text-center">
                            <Gauge className="h-7 w-7 text-primary mb-2" />
                            <p className="font-bold text-xl">{scooter.specifications.topSpeed}</p>
                            <p className="text-xs text-muted-foreground">Tốc độ tối đa</p>
                        </div>
                         <div className="bg-white dark:bg-gray-800 p-4 flex flex-col items-center justify-center text-center">
                            <BatteryCharging className="h-7 w-7 text-primary mb-2" />
                            <p className="font-bold text-xl">{scooter.specifications.range}</p>
                            <p className="text-xs text-muted-foreground">Quãng đường</p>
                        </div>
                         <div className="bg-white dark:bg-gray-800 p-4 flex flex-col items-center justify-center text-center">
                            <ShoppingBag className="h-7 w-7 text-primary mb-2" />
                            <p className="font-bold text-xl">{scooter.specifications.trunkCapacity}</p>
                            <p className="text-xs text-muted-foreground">Dung tích cốp</p>
                        </div>
                         <div className="bg-white dark:bg-gray-800 p-4 flex flex-col items-center justify-center text-center">
                            <Tag className="h-7 w-7 text-primary mb-2" />
                            <p className="font-bold text-xl">
                                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(scooter.price)}
                            </p>
                            <p className="text-xs text-muted-foreground">Giá khởi điểm</p>
                        </div>
                      </div>
                      
                      <div className="mt-8 flex justify-center gap-4">
                        <Button size="lg" className="w-48">Mua Ngay</Button>
                        <Button size="lg" variant="outline" className="w-48" asChild>
                            <Link href={`/e-scooters/${scooter.slug}`}>Xem Chi Tiết</Link>
                        </Button>
                      </div>

                    </CardContent>
                  </Card>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="left-[-1rem] md:left-[-2.5rem]" />
          <CarouselNext className="right-[-1rem] md:right-[-2.5rem]" />
        </Carousel>
        <div className="py-2 mt-4 flex justify-center">
            {scrollSnaps.map((_, index) => (
                <button
                    key={index}
                    onClick={() => scrollTo(index)}
                    className={`h-2 w-2 rounded-full mx-1 transition-colors ${index === current ? 'bg-primary' : 'bg-gray-300'}`}
                    aria-label={`Go to slide ${index + 1}`}
                />
            ))}
        </div>
      </div>
    </section>
  );
}
