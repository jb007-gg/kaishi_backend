'use client';
import { useState, useCallback, useEffect, useRef } from 'react';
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
import type { Scooter } from '@/lib/types';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import Autoplay from "embla-carousel-autoplay";
import { cn } from '@/lib/utils';

interface ScooterProductCardProps {
  scooter: Scooter;
  autoplay?: boolean;
}

export function ScooterProductCard({ scooter, autoplay = false }: ScooterProductCardProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  const autoplayPlugin = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  );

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
    <Card className="border-none shadow-none bg-white overflow-hidden group">
      <CardContent className="p-0 relative">
        <Carousel 
            setApi={setApi} 
            opts={{ loop: true }} 
            plugins={autoplay ? [autoplayPlugin.current] : []}
            onMouseEnter={autoplay ? autoplayPlugin.current.stop : undefined}
            onMouseLeave={autoplay ? autoplayPlugin.current.reset : undefined}
            className="w-full"
        >
          <CarouselContent>
            {scooter.images.map((img, index) => {
              return (
                <CarouselItem key={index}>
                  <Link href={`/e-scooters/${scooter.slug}`}>
                    <div className="aspect-[4/3] relative bg-gray-50 overflow-hidden">
                      <Image
                        src={img.url}
                        alt={img.alt}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      {img.description && (
                         <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                              <p className="text-white text-sm font-medium">{img.description}</p>
                         </div>
                      )}
                    </div>
                  </Link>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          
           {/* New Controls - Placed outside of content for better layout control */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center justify-center gap-4">
              <CarouselPrevious className="static translate-y-0 w-8 h-8 rounded-full bg-white/80 hover:bg-white shadow-md text-gray-800" />
              
              <div className="flex items-center gap-2">
                {Array.from({ length: count }).map((_, index) => (
                    <button
                        key={index}
                        onClick={() => scrollTo(index)}
                        className={cn(
                          'h-1 rounded-full transition-all duration-300',
                          current === index ? 'w-5 bg-primary' : 'w-2 bg-gray-300'
                        )}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
              </div>

              <CarouselNext className="static translate-y-0 w-8 h-8 rounded-full bg-white/80 hover:bg-white shadow-md text-gray-800" />
          </div>

        </Carousel>
      </CardContent>

      <div className="mt-4 text-left p-2">
        <h3 className="text-base font-medium text-gray-800">{`Xe máy điện ${scooter.name}`}</h3>
        <div className="flex justify-between items-center mt-2">
          <p className="font-bold text-lg text-gray-900">
            {new Intl.NumberFormat('vi-VN', {
              style: 'currency',
              currency: 'VND',
            }).format(scooter.price)}
          </p>
          <Button asChild size="sm" className="rounded-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-xs h-auto">
            <Link href={`/booking?model=${scooter.slug}`}>
              MUA NGAY <ChevronRight className="ml-1 h-3 w-3" />
            </Link>
          </Button>
        </div>
      </div>
    </Card>
  );
}
