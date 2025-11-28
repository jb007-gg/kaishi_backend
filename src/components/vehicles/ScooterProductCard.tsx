'use client';
import { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselApi,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import type { Scooter } from '@/lib/types';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import Autoplay from 'embla-carousel-autoplay';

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

  useEffect(() => {
    if (!api) {
      return;
    }
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    api.on('select', onSelect);
    return () => {
      api.off('select', onSelect);
    };
  }, [api]);

  return (
    <Card className="border-none shadow-none bg-white dark:bg-black overflow-hidden group h-full flex flex-col">
      <CardContent className="p-0 relative">
        <Carousel
          setApi={setApi}
          plugins={autoplay ? [autoplayPlugin.current] : []}
          onMouseEnter={autoplay ? autoplayPlugin.current.stop : undefined}
          onMouseLeave={autoplay ? autoplayPlugin.current.reset : undefined}
          opts={{ loop: true }}
          className="w-full"
        >
          <CarouselContent>
            {scooter.images.map((image, index) => (
              <CarouselItem key={index}>
                <Link href={`/e-scooters/${scooter.slug}`}>
                  <div className="aspect-[4/3] relative bg-gray-50 overflow-hidden">
                    <Image
                      src={image.url}
                      alt={image.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                     {image.description && (
                       <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                            <p className="text-white text-sm font-medium">{image.description}</p>
                       </div>
                    )}
                  </div>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 w-full px-4">
              <div className="flex items-center justify-center gap-3 py-1 px-2 rounded-full bg-black/20 backdrop-blur-sm w-fit mx-auto">
                    <CarouselPrevious
                        className="relative w-7 h-7 rounded-full bg-white/80 hover:bg-white text-gray-800 border-none -translate-x-0 -translate-y-0 left-0 top-0"
                    />
                    <div className="flex items-center gap-1.5">
                        {Array.from({ length: count }).map((_, index) => (
                        <button
                            key={index}
                            onClick={() => api?.scrollTo(index)}
                            className={cn(
                            'h-1 rounded-full transition-all duration-300',
                            current === index ? 'w-5 bg-white' : 'w-2 bg-white/50'
                            )}
                            aria-label={`Go to image ${index + 1}`}
                        />
                        ))}
                    </div>
                    <CarouselNext
                         className="relative w-7 h-7 rounded-full bg-white/80 hover:bg-white text-gray-800 border-none -translate-x-0 -translate-y-0 right-0 top-0"
                    />
              </div>
          </div>
        </Carousel>
      </CardContent>

      <div className="mt-4 text-left p-2 flex-grow flex flex-col">
        <div className="flex-grow">
          <h3 className="text-base font-medium text-gray-800 dark:text-gray-200">{`Xe máy điện ${scooter.name}`}</h3>
          <p className="font-bold text-lg text-gray-900 dark:text-gray-100 mt-2">
            {new Intl.NumberFormat('vi-VN', {
              style: 'currency',
              currency: 'VND',
            }).format(scooter.price)}
          </p>
        </div>
        <div className="mt-4">
          <Button asChild size="sm" className="w-full rounded-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-xs h-auto">
            <Link href={`/booking?model=${scooter.slug}`}>
              MUA NGAY <ChevronRight className="ml-1 h-3 w-3" />
            </Link>
          </Button>
        </div>
      </div>
    </Card>
  );
}
