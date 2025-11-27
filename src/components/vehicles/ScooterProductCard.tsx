'use client';
import { useState, useCallback, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { CarouselApi } from '@/components/ui/carousel';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Scooter } from '@/lib/types';
import { ChevronRight } from 'lucide-react';

export function ScooterProductCard({ scooter }: { scooter: Scooter }) {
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
    api.on('select', onSelect);
    onSelect(api);
    return () => {
      api.off('select', onSelect);
    };
  }, [api, onSelect]);

  const scrollTo = useCallback((index: number) => api?.scrollTo(index), [api]);

  return (
    <Card className="border-none shadow-none">
      <CardContent className="p-0">
        <Carousel setApi={setApi} opts={{ loop: true }} className="w-full">
          <CarouselContent>
            {scooter.images.map((img, index) => {
              const placeholder = PlaceHolderImages.find((p) => p.id === img.id);
              return (
                <CarouselItem key={index}>
                  <div className="aspect-[4/3] relative bg-gray-50 rounded-lg overflow-hidden">
                    {placeholder && (
                      <Image
                        src={placeholder.imageUrl}
                        alt={img.alt}
                        fill
                        className="object-contain"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        data-ai-hint={placeholder.imageHint}
                      />
                    )}
                    {img.description && (
                       <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/50 to-transparent">
                            <p className="text-white text-xs">{img.description}</p>
                       </div>
                    )}
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="left-2 bg-white/50 hover:bg-white border-none" />
          <CarouselNext className="right-2 bg-white/50 hover:bg-white border-none" />
        </Carousel>
        <div className="flex justify-center mt-3">
          {Array.from({ length: count }).map((_, index) => (
            <button
                key={index}
                onClick={() => scrollTo(index)}
                className={`h-1.5 mx-1 rounded-full transition-all duration-300 ${
                current === index ? 'w-4 bg-primary' : 'w-1.5 bg-gray-300'
                }`}
                aria-label={`Go to slide ${index + 1}`}
            />
            ))}
        </div>

        <div className="mt-4">
          <h3 className="text-base font-medium text-gray-800">{`Xe máy điện ${scooter.name}`}</h3>
          <div className="flex justify-between items-center mt-2">
            <p className="font-bold text-lg">
              {new Intl.NumberFormat('vi-VN', {
                style: 'currency',
                currency: 'VND',
              }).format(scooter.price)}
            </p>
            <Button asChild size="sm" className="rounded-full px-4 py-2 text-xs h-auto">
              <Link href={`/booking?model=${scooter.slug}`}>
                MUA NGAY <ChevronRight className="ml-1 h-3 w-3" />
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
