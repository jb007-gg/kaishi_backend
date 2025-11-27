
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { scooters } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Gauge, BatteryCharging, ShoppingBag, Palette } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BestSellerSection } from '@/components/vehicles/BestSellerSection';

type Props = {
  params: { slug: string };
};

export async function generateStaticParams() {
  return scooters.map((scooter) => ({
    slug: scooter.slug,
  }));
}

export default function ScooterDetailPage({ params }: Props) {
  const scooter = scooters.find((s) => s.slug === params.slug);

  if (!scooter) {
    notFound();
  }

  const productImage = PlaceHolderImages.find((img) => img.id === scooter.image.id);

  return (
    <div className="bg-background">
      <div className="container mx-auto max-w-7xl px-4 py-8 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Image */}
          <div className="sticky top-24">
            <Card className="overflow-hidden shadow-2xl">
                <CardContent className="p-0">
                    <div className="aspect-[4/3] relative w-full">
                        {productImage && (
                        <Image
                            src={productImage.imageUrl}
                            alt={scooter.image.alt}
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            data-ai-hint={productImage.imageHint}
                            priority
                        />
                        )}
                    </div>
                </CardContent>
            </Card>
          </div>

          {/* Right Column: Details */}
          <div className="space-y-6">
            <div className="flex gap-2">
              {scooter.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-sm">{tag}</Badge>
              ))}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-headline">{scooter.name}</h1>
            <p className="text-muted-foreground text-lg">{scooter.description}</p>
            
            <Separator />

            {/* Key Specs */}
             <div className="grid grid-cols-3 gap-4 text-center py-4">
              <div className="flex flex-col items-center gap-2">
                <Gauge className="h-8 w-8 text-primary" />
                <p className="text-2xl font-bold">{scooter.specifications.topSpeed}</p>
                <p className="text-sm text-muted-foreground">Max Speed</p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <BatteryCharging className="h-8 w-8 text-primary" />
                <p className="text-2xl font-bold">{scooter.specifications.range}</p>
                <p className="text-sm text-muted-foreground">Range</p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <ShoppingBag className="h-8 w-8 text-primary" />
                <p className="text-2xl font-bold">{scooter.specifications.trunkCapacity}</p>
                <p className="text-sm text-muted-foreground">Trunk Capacity</p>
              </div>
            </div>

            <Separator />
            
            {/* Color Options */}
            <div>
              <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                  <Palette className="h-5 w-5" />
                  Color Options
              </h3>
              <div className="flex flex-wrap gap-4">
                {scooter.colors.map(color => (
                  <div key={color.name} className="flex items-center gap-2">
                    <span className="h-8 w-8 rounded-full border" style={{ backgroundColor: color.hex }}></span>
                    <span className="text-sm">{color.name}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <Separator />

            {/* Pricing and CTA */}
            <div className="flex flex-col items-start gap-6 rounded-lg p-6">
                 <p className="text-4xl font-bold">
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(scooter.price)}
                </p>
              <Button size="lg" className="w-full text-lg py-7">
                Pre-order Now
              </Button>
               <Button size="lg" variant="outline" className="w-full text-lg py-7">
                Schedule a Test Ride
              </Button>
            </div>
          </div>
        </div>
      </div>
      <BestSellerSection />
    </div>
  );
}
