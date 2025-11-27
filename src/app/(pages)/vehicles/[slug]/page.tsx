import { notFound } from 'next/navigation';
import Image from 'next/image';
import { vehicles } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { VehicleConfigurator } from '@/components/vehicles/VehicleConfigurator';

type Props = {
  params: { slug: string };
};

export async function generateStaticParams() {
  return vehicles.map((vehicle) => ({
    slug: vehicle.slug,
  }));
}

export default function VehicleDetailPage({ params }: Props) {
  const vehicle = vehicles.find((v) => v.slug === params.slug);

  if (!vehicle) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Left column: Image Carousel and Specs */}
        <div className="lg:col-span-3">
          <Carousel className="w-full rounded-lg overflow-hidden shadow-lg">
            <CarouselContent>
              {vehicle.images.map((img, index) => {
                const placeholder = PlaceHolderImages.find((p) => p.id === img.id);
                return (
                  <CarouselItem key={index}>
                    <div className="aspect-[4/3] relative">
                      {placeholder && (
                        <Image
                          src={placeholder.imageUrl}
                          alt={img.alt}
                          fill
                          className="object-cover"
                          data-ai-hint={placeholder.imageHint}
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      )}
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>

          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Specifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold">{vehicle.specifications.range}</p>
                  <p className="text-sm text-muted-foreground">Range (EPA est.)</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">{vehicle.specifications.topSpeed}</p>
                  <p className="text-sm text-muted-foreground">Top Speed</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">{vehicle.specifications.acceleration}</p>
                  <p className="text-sm text-muted-foreground">0-60 mph</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right column: Details and Configurator */}
        <div className="lg:col-span-2">
          <div className="space-y-4">
            <div className="flex gap-2">
              {vehicle.tags.map((tag) => (
                <Badge key={tag} variant="secondary">{tag}</Badge>
              ))}
            </div>
            <h1 className="text-4xl font-bold font-headline">{vehicle.name}</h1>
            <p className="text-3xl font-light">
              Starting at ${vehicle.price.toLocaleString()}
            </p>
            <p className="text-muted-foreground">{vehicle.description}</p>
          </div>

          <Separator className="my-8" />
          
          <VehicleConfigurator vehicle={vehicle} />

        </div>
      </div>
    </div>
  );
}
