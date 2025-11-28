'use client';

import { scooters } from '@/lib/data';
import { ScooterProductCard } from '@/components/vehicles/ScooterProductCard';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

export default function EScootersPage() {
  const bestSellers = scooters.slice(0, 3);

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

        {/* Best Seller Section */}
        <div className="mb-12">
            <div className="text-center mb-8">
                <span className="inline-block bg-[#EE3625] text-white text-xs font-bold uppercase px-3 py-1 rounded-sm">
                    SẢN PHẨM BÁN CHẠY
                </span>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-2">
                    Xe máy điện học sinh
                </h2>
            </div>
            <div className="relative">
                <Carousel
                  opts={{
                    align: "start",
                    loop: true,
                  }}
                  className="w-full"
                >
                  <CarouselContent className="-ml-4">
                    {bestSellers.map((scooter) => (
                      <CarouselItem key={scooter.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                         <div className="p-1">
                            <ScooterProductCard scooter={scooter} autoplay={true} />
                         </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-8 z-10" />
                  <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-8 z-10" />
                </Carousel>
            </div>
        </div>


        {/* All Scooters Section */}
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
