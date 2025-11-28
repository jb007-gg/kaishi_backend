'use client';

import { scooters } from '@/lib/data';
import { ScooterProductCard } from '@/components/vehicles/ScooterProductCard';

export default function EScootersPage() {
  const bestSellers = scooters.slice(0, 3);
  const otherScooters = scooters.slice(3);
  const allScooters = scooters;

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
        <div className="mb-16">
            <div className="text-center mb-8">
                <span className="inline-block bg-[#EE3625] text-white text-xs font-bold uppercase px-3 py-1 rounded-sm">
                    SẢN PHẨM BÁN CHẠY
                </span>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-2">
                    Xe máy điện học sinh
                </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {bestSellers.map((scooter) => (
                  <ScooterProductCard key={scooter.id} scooter={scooter} autoplay={true} />
              ))}
            </div>
        </div>


        {/* All Scooters Section */}
        <div className="border-t pt-12">
            <h2 className="text-3xl font-bold text-center mb-8">Tất cả dòng xe</h2>
             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {allScooters.map((scooter) => (
                  <ScooterProductCard key={scooter.id} scooter={scooter} autoplay={false} />
              ))}
            </div>
        </div>
      </div>
    </div>
  );
}
