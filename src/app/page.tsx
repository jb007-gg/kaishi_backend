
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
import { FeaturedScooterShowcase } from '@/components/vehicles/FeaturedScooterShowcase';
import { WhyChooseUsSection } from '@/components/layout/WhyChooseUsSection';
import EScootersPage from './(pages)/e-scooters/page';


const heroSlides = [
  {
    id: 1,
    image: {
        imageUrl: '/images/banner/zgoo_flazz_d.webp',
        description: 'Zgoo and Flazz e-scooters',
        imageHint: 'e-scooter revolution'
    },
    headline: '',
    subheadline: '',
    buttonText: '',
    buttonLink: '',
  },
  {
    id: 2,
    image: {
        imageUrl: '/images/banner/kv-28_10.webp',
        description: 'Special promotion banner',
        imageHint: 'e-scooter promotion'
    },
    headline: '',
    subheadline: '',
    buttonText: '',
    buttonLink: '',
  },
  {
    id: 3,
    image: {
        imageUrl: '/images/banner/banner_2_d.webp',
        description: 'Person riding an e-scooter in a city',
        imageHint: 'e-scooter lifestyle'
    },
    headline: '',
    subheadline: '',
    buttonText: '',
    buttonLink: '',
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
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-white/20 hover:bg-white/30 border-none h-12 w-12" />
          <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-white/20 hover:bg-white/30 border-none h-12 w-12" />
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

      {/* Featured E-Scooter Showcase */}
      <FeaturedScooterShowcase />

      <WhyChooseUsSection />

      <EScootersPage />

    </div>
  );
}
