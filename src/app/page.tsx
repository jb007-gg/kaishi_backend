import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { vehicles } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, BatteryCharging, Gauge, Zap } from 'lucide-react';
import { VehicleCard } from '@/components/vehicles/VehicleCard';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-1');

  return (
    <div className="flex flex-col">
      <section className="relative h-[60vh] md:h-[80vh] w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="relative h-full flex flex-col justify-end p-8 md:p-12 lg:p-24 text-white">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-bold drop-shadow-lg max-w-4xl">
            Experience the Future of Driving
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl drop-shadow-md">
            Discover our range of all-electric vehicles, designed for performance,
            sustainability, and pure exhilaration.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <Link href="/vehicles">
                Explore Models <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">
              Featured Models
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Choose the Electron that's right for you.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {vehicles.slice(0, 3).map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">
              Why Go Electric with Electron?
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Leading innovation for a sustainable tomorrow.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <Card className="p-8">
              <CardContent className="flex flex-col items-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Instant Torque</h3>
                <p className="mt-2 text-muted-foreground">
                  Experience exhilarating acceleration with our powerful electric
                  powertrains.
                </p>
              </CardContent>
            </Card>
            <Card className="p-8">
              <CardContent className="flex flex-col items-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <Gauge className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Impressive Range</h3>
                <p className="mt-2 text-muted-foreground">
                  Travel further on a single charge, with cutting-edge battery
                  technology.
                </p>
              </CardContent>
            </Card>
            <Card className="p-8">
              <CardContent className="flex flex-col items-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <BatteryCharging className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Zero Emissions</h3>
                <p className="mt-2 text-muted-foreground">
                  Drive with a clear conscience, contributing to a cleaner,
                  greener planet.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
