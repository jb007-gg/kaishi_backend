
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
import type { Scooter, ScooterImage } from '@/lib/types';
import { ChevronRight, Image as ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import Autoplay from 'embla-carousel-autoplay';

interface ScooterProductCardProps {
  scooter: Scooter;
  autoplay?: boolean;
}

export function ScooterProductCard({ scooter, autoplay = false }: ScooterProductCardProps) {
  const [api, setApi] = useState<CarouselApi>();
  
  const autoplayPlugin = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  );

  const imagesToDisplay = scooter.galleryImages && scooter.galleryImages.length > 0
    ? scooter.galleryImages.map((url, i) => ({ id: `${scooter.id}-gallery-${i}`, url, alt: scooter.name }))
    : scooter.coverImage ? [{ id: `${scooter.id}-cover`, url: scooter.coverImage, alt: scooter.name }] : [];


  return (
    <Card className="border-none shadow-none bg-white dark:bg-black overflow-hidden group h-full flex flex-col">
      <CardContent className="p-0 relative">
        <Carousel
          setApi={setApi}
          plugins={autoplay ? [autoplayPlugin.current] : []}
          onMouseEnter={autoplay ? autoplayPlugin.current.stop : undefined}
          onMouseLeave={autoplay ? autoplayPlugin.current.reset : undefined}
          opts={{ loop: imagesToDisplay.length > 1 }}
          className="w-full"
        >
          <CarouselContent>
            {imagesToDisplay.length > 0 ? (
              imagesToDisplay.map((image, index) => (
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
                       {(image as any).description && (
                         <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                              <p className="text-white text-sm font-medium">{(image as any).description}</p>
                         </div>
                      )}
                    </div>
                  </Link>
                </CarouselItem>
              ))
            ) : (
                <CarouselItem>
                    <Link href={`/e-scooters/${scooter.slug}`}>
                        <div className="aspect-[4/3] relative bg-muted overflow-hidden flex items-center justify-center">
                           <ImageIcon className="w-12 h-12 text-gray-400" />
                        </div>
                    </Link>
                </CarouselItem>
            )}
          </CarouselContent>

          {imagesToDisplay.length > 1 && (
            <>
                <CarouselPrevious
                    className="absolute left-2 top-1/2 -translate-y-1/2 z-10 h-7 w-7 rounded-full bg-white/80 hover:bg-white text-gray-800 border-none opacity-0 group-hover:opacity-100 transition-opacity"
                />
                <CarouselNext
                    className="absolute right-2 top-1/2 -translate-y-1/2 z-10 h-7 w-7 rounded-full bg-white/80 hover:bg-white text-gray-800 border-none opacity-0 group-hover:opacity-100 transition-opacity"
                />
            </>
          )}
          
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
