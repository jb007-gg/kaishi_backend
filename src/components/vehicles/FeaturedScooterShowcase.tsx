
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
    <section className="py-16 md:py-24 bg-gray-50 dark:bg-gray-900" data-ai-hint="e-scooter showcase">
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
              const image = PlaceHolderImages.find((img) => img.id === scooter.showcaseImageId);
              return (
                <CarouselItem key={scooter.id} className="pl-4">
                  <Card className="bg-transparent border-none shadow-none overflow-visible">
                    <CardContent className="p-0 relative text-center">
                      
                      <div className="relative text-center pt-8 md:pt-12 pb-8 md:pb-12 px-4 md:px-8 rounded-lg overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <h2 className="text-[20vw] sm:text-[15rem] md:text-[14rem] font-black text-gray-100 dark:text-gray-800 uppercase leading-none opacity-50 select-none">
                            {scooter.name.split(' ')[0]}
                          </h2>
                        </div>
                        <div className="relative z-10 w-full aspect-video md:aspect-[16/9] max-w-4xl mx-auto">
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

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 px-4 mt-4 md:mt-8">
                         <div className="flex flex-col items-center justify-start text-center">
                            <p className="text-xs md:text-sm text-muted-foreground">Tốc độ tối đa</p>
                            <p className="font-semibold text-base md:text-lg mt-1">{scooter.specifications.topSpeed}</p>
                        </div>
                         <div className="flex flex-col items-center justify-start text-center">
                            <p className="text-xs md:text-sm text-muted-foreground">Quãng đường</p>
                            <p className="font-semibold text-base md:text-lg mt-1">{scooter.specifications.range}</p>
                        </div>
                         <div className="flex flex-col items-center justify-start text-center">
                            <p className="text-xs md:text-sm text-muted-foreground">Dung tích cốp</p>
                            <p className="font-semibold text-base md:text-lg mt-1">{scooter.specifications.trunkCapacity}</p>
                        </div>
                         <div className="flex flex-col items-center justify-start text-center">
                            <p className="text-xs md:text-sm text-muted-foreground">Giá từ</p>
                            <p className="font-semibold text-base md:text-lg mt-1">
                                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(scooter.price)}
                            </p>
                        </div>
                      </div>
                      
                      <div className="mt-8 md:mt-12 flex flex-col sm:flex-row justify-center items-center gap-4">
                        
                        <Button asChild size="lg" className="group relative w-full sm:w-48 text-base overflow-hidden border-2 border-primary bg-primary text-primary-foreground hover:bg-transparent transition-colors duration-300">
                           <Link href="/booking">
                              <span className="absolute inset-0 bg-background transition-transform duration-300 ease-out transform -translate-x-full group-hover:translate-x-0"></span>
                              <span className="relative z-10 group-hover:text-primary transition-colors duration-300">MUA XE</span>
                            </Link>
                        </Button>
                        
                        <Button asChild size="lg" variant="outline" className="group relative w-full sm:w-48 text-base overflow-hidden border-2 border-primary text-primary bg-transparent hover:bg-primary">
                           <Link href={`/e-scooters/${scooter.slug}`}>
                              <span className="absolute inset-0 bg-primary transition-transform duration-300 ease-out transform translate-x-full group-hover:translate-x-0"></span>
                              <span className="relative z-10 text-primary group-hover:text-primary-foreground transition-colors duration-300">XEM CHI TIẾT</span>
                            </Link>
                        </Button>

                      </div>

                    </CardContent>
                  </Card>
                </CarouselItem>
              );
            })}
          </CarouselContent>
           <CarouselPrevious className="absolute left-0 md:left-4 top-[30%] md:top-1/3 -translate-y-1/2 text-foreground bg-black/10 hover:bg-black/20 dark:text-background dark:bg-white/10 dark:hover:bg-white/20 border-none h-10 w-10 md:h-12 md:w-12 rounded-full z-10" />
           <CarouselNext className="absolute right-0 md:right-4 top-[30%] md:top-1/3 -translate-y-1/2 text-foreground bg-black/10 hover:bg-black/20 dark:text-background dark:bg-white/10 dark:hover:bg-white/20 border-none h-10 w-10 md:h-12 md:w-12 rounded-full z-10" />
        </Carousel>
        <div className="py-2 mt-8 flex justify-center">
            {scrollSnaps.map((_, index) => (
                <button
                    key={index}
                    onClick={() => scrollTo(index)}
                    className={`h-2 w-2 rounded-full mx-1.5 transition-all duration-300 ${index === current ? 'bg-primary scale-125' : 'bg-gray-300'}`}
                    aria-label={`Go to slide ${index + 1}`}
                />
            ))}
        </div>
      </div>
    </section>
  );
}
