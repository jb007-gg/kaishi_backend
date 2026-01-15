
'use client';
import { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { scooters } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Autoplay from "embla-carousel-autoplay";
import { BestSellerSection } from '@/components/vehicles/BestSellerSection';
import { WhyChooseUsSection } from '@/components/layout/WhyChooseUsSection';
import { NewsSection } from '@/components/news/NewsSection';
import { AccessorySection } from '@/components/vehicles/AccessorySection';
import dynamic from 'next/dynamic';

const LeadGenPopup = dynamic(
  () => import('@/components/promotional/LeadGenPopup').then(mod => mod.LeadGenPopup),
  { ssr: false }
);


const heroSlides = [
  {
    id: 1,
    image: {
        imageUrl: '/banner/banner 1.jpg',
        description: 'E-scooter banner 1',
        imageHint: 'e-scooter'
    },
  },
  {
    id: 2,
    image: {
        imageUrl: '/banner/banner 2.jpg',
        description: 'E-scooter banner 2',
        imageHint: 'e-scooter'
    },
  },
  {
    id: 3,
    image: {
        imageUrl: '/banner/banner 3.jpg',
        description: 'E-scooter banner 3',
        imageHint: 'e-scooter'
    },
  },
  {
    id: 4,
    image: {
        imageUrl: '/banner/banner 4.jpg',
        description: 'E-scooter banner 4',
        imageHint: 'e-scooter'
    },
  },
  {
    id: 5,
    image: {
        imageUrl: '/banner/banner 5.jpg',
        description: 'E-scooter banner 5',
        imageHint: 'e-scooter'
    },
  },
  {
    id: 6,
    image: {
        imageUrl: '/banner/banner 6.jpg',
        description: 'E-scooter banner 6',
        imageHint: 'e-scooter'
    },
  },
];

const DotButton = ({ selected, onClick }: { selected: boolean, onClick: () => void }) => (
  <button
    className={`h-3 w-3 rounded-full mx-1 transition-colors ${selected ? 'bg-white' : 'bg-white/50'}`}
    onClick={onClick}
    type="button"
  />
);

export default function Home() {
  const autoplayPlugin = useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  const [heroApi, setHeroApi] = useState<CarouselApi>();
  const [heroCurrent, setHeroCurrent] = useState(0);
  const [heroScrollSnaps, setHeroScrollSnaps] = useState<number[]>([]);

  const onHeroSelect = useCallback((api: CarouselApi) => {
    if (!api) return;
    setHeroCurrent(api.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!heroApi) return;
    setHeroScrollSnaps(heroApi.scrollSnapList());
    heroApi.on('select', onHeroSelect);
    onHeroSelect(heroApi);
    return () => {
      heroApi.off('select', onHeroSelect);
    };
  }, [heroApi, onHeroSelect]);
  

  const scrollToHero = useCallback((index: number) => heroApi?.scrollTo(index), [heroApi]);

  return (
    <div className="flex flex-col bg-background">
      <LeadGenPopup />
      {/* Hero Section */}
      <section className="relative h-[calc(100vh-80px)] w-full">
        <Carousel
          setApi={setHeroApi}
          className="w-full h-full"
          opts={{ loop: true }}
          plugins={[autoplayPlugin.current]}
          onMouseEnter={autoplayPlugin.current.stop}
          onMouseLeave={autoplayPlugin.current.reset}
          data-ai-hint="image carousel"
        >
          <CarouselContent>
            {heroSlides.map((slide) => (
              <CarouselItem key={slide.id}>
                <div className="relative h-[calc(100vh-80px)] w-full">
                  {slide.image && (
                    <Image
                      src={slide.image.imageUrl}
                      alt={slide.image.description}
                      fill
                      className="object-cover"
                      priority={heroSlides.indexOf(slide) === 0}
                      data-ai-hint={slide.image.imageHint}
                    />
                  )}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-white/20 hover:bg-white/30 border-none h-10 w-10 md:h-12 md:w-12" />
          <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-white/20 hover:bg-white/30 border-none h-10 w-10 md:h-12 md:w-12" />
        </Carousel>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex items-center">
            {heroScrollSnaps.map((_, index) => (
                <DotButton
                key={index}
                selected={index === heroCurrent}
                onClick={() => scrollToHero(index)}
                />
            ))}
        </div>
      </section>

      {/* Best Seller Section */}
      <BestSellerSection />

      <AccessorySection />

      <WhyChooseUsSection />

      <NewsSection />

    </div>
  );
}
