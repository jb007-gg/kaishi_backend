'use client';

import { scooters } from '@/lib/data';
import { ScooterProductCard } from '@/components/vehicles/ScooterProductCard';
import { BestSellerSection } from '@/components/vehicles/BestSellerSection';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

export default function EScootersPage() {
  return (
    <div className="bg-gray-100 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold">
            Dòng xe máy điện Kaishi
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Khám phá các dòng xe máy điện hiện đại, thông minh và thân thiện với môi trường của chúng tôi.
          </p>
        </div>

        <div className="mb-12">
          <BestSellerSection />
        </div>


        <div className="border-t pt-12 mt-12">
            <h2 className="text-3xl font-bold text-center mb-8">Tất cả dòng xe</h2>
             <div className="relative">
                 <Carousel
                  opts={{
                    align: "start",
                    loop: true,
                  }}
                  className="w-full"
                >
                  <CarouselContent className="-ml-4">
                    {scooters.map((scooter) => (
                      <CarouselItem key={scooter.id} className="pl-4 md:basis-1/2 lg:basis-1/4">
                         <div className="p-1">
                            <ScooterProductCard scooter={scooter} autoplay={false} />
                         </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-8 z-10" />
                  <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-8 z-10" />
                </Carousel>
            </div>
        </div>
      </div>
    </div>
  );
}
