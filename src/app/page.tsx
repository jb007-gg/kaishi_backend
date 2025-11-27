
'use client';
import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { vehicles } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Autoplay from "embla-carousel-autoplay";
import { FeaturedScooterShowcase } from '@/components/vehicles/FeaturedScooterShowcase';
import { FactoryShowroomSection } from '@/components/layout/FactoryShowroomSection';


const heroSlides = [
  {
    id: 1,
    image: {
        imageUrl: '/images/banner/zgoo_flazz_d.webp',
        description: 'Zgoo and Flazz e-scooters',
        imageHint: 'e-scooter revolution'
    },
    headline: 'ZGOO & FLAZZ - GREEN REVOLUTION',
    subheadline: 'The new generation of smart e-scooters. Stylish, Durable, Powerful.',
    buttonText: 'Explore ZGOO',
    buttonLink: '/e-scooters/zgoo',
  },
  {
    id: 2,
    image: {
        imageUrl: '/images/banner/kv-28_10.webp',
        description: 'Special promotion banner',
        imageHint: 'e-scooter promotion'
    },
    headline: 'SPECIAL OFFERS THIS MONTH',
    subheadline: 'Get up to 50% registration fee support when ordering today.',
    buttonText: 'View Promotions',
    buttonLink: '#',
  },
  {
    id: 3,
    image: {
        imageUrl: '/images/banner/banner_2_d.webp',
        description: 'Person riding an e-scooter in a city',
        imageHint: 'e-scooter lifestyle'
    },
    headline: 'DRIVE THE FUTURE',
    subheadline: 'Experience the smooth, silent, and eco-friendly ride.',
    buttonText: 'Book Test Drive',
    buttonLink: '/test-drive',
  },
];

export default function Home() {
  const autoplayPlugin = useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );

  return (
    <div className="flex flex-col bg-background">
      {/* Hero Section */}
      <section className="relative h-[calc(100vh-80px)] w-full">
        <Carousel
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
                  <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white p-8">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8 }}
                      className="max-w-4xl"
                    >
                      <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-bold tracking-tight uppercase">
                        {slide.headline}
                      </h1>
                      <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
                        {slide.subheadline}
                      </p>
                      <Button
                        size="lg"
                        className="mt-8"
                        asChild
                      >
                        <Link href={slide.buttonLink || '#'}>{slide.buttonText}</Link>
                      </Button>
                    </motion.div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 text-white" />
          <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 text-white" />
        </Carousel>
      </section>

      {/* Featured E-Scooter Showcase */}
      <FeaturedScooterShowcase />

      {/* Introduction Section */}
      <section id="introduction" className="py-24" data-ai-hint="company introduction">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
               <Image
                src="https://picsum.photos/seed/lifestyle1/600/400"
                alt="Happy family with their new electric car"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
                data-ai-hint="family car"
              />
              <Image
                src="https://picsum.photos/seed/lifestyle2/600/400"
                alt="Man charging an EV at a charging station"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
                data-ai-hint="ev charging"
              />
            </div>
             <div className="space-y-4 pt-12">
               <Image
                src="https://picsum.photos/seed/lifestyle3/600/800"
                alt="Couple enjoying a road trip in an electric vehicle"
                width={600}
                height={800}
                className="rounded-lg shadow-lg"
                data-ai-hint="couple roadtrip"
              />
            </div>
          </div>
          <div className="max-w-xl">
            <h2 className="text-4xl font-headline font-bold text-foreground">
              Intense Vietnamese Spirit
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              At Electron Motors, we are driven by a singular vision: to accelerate the world's transition to sustainable energy. We believe that electric vehicles can be more than just transportation; they can be a source of inspiration, a statement of progress, and a testament to the power of human ingenuity.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              Our commitment to innovation is embedded in every vehicle we design, from the sleek lines of the Aura to the rugged capability of the Nebula. We merge cutting-edge technology with timeless design to create cars that are not only thrilling to drive but also a joy to own.
            </p>
            <Button asChild variant="link" className="mt-6 text-lg p-0 h-auto">
              <Link href="/about">Learn More <ArrowRight className="ml-2 h-5 w-5"/></Link>
            </Button>
          </div>
        </div>
      </section>


      {/* Product Carousel Section */}
      <section className="py-24 bg-card" data-ai-hint="product list">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-4xl font-headline font-bold">
            Discover Your Electron
          </h2>
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full mt-12"
          >
            <CarouselContent>
              {vehicles.map((vehicle) => {
                 const image = PlaceHolderImages.find((img) => img.id === vehicle.images[0].id);
                 return (
                    <CarouselItem key={vehicle.id} className="md:basis-1/2 lg:basis-1/3">
                        <Card className="overflow-hidden border-none shadow-none bg-transparent">
                            <CardContent className="p-0 relative">
                                <Link href={`/vehicles/${vehicle.slug}`}>
                                    {image && (
                                        <Image
                                        src={image.imageUrl}
                                        alt={image.description}
                                        width={800}
                                        height={600}
                                        className="rounded-lg object-cover aspect-[4/3] transition-transform duration-300 hover:scale-105"
                                        data-ai-hint={image.imageHint}
                                        />
                                    )}
                                </Link>
                                <div className="mt-4 text-left">
                                     <h3 className="text-2xl font-bold font-headline">{vehicle.name}</h3>
                                     <p className="text-muted-foreground mt-1">Starting at ${vehicle.price.toLocaleString()}</p>
                                     <Button asChild variant="link" className="p-0 mt-2 h-auto text-primary">
                                        <Link href={`/vehicles/${vehicle.slug}`}>View Details <ChevronRight className="ml-1 h-4 w-4" /></Link>

                                     </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>
        </div>
      </section>

      <FactoryShowroomSection />
    </div>
  );
}
