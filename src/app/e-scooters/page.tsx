
import { scooters } from '@/lib/data';
import { ScooterProductCard } from '@/components/vehicles/ScooterProductCard';
import { BestSellerSection } from '@/components/vehicles/BestSellerSection';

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

        <BestSellerSection />

        <div className="border-t pt-12 mt-12">
            <h2 className="text-3xl font-bold text-center mb-8">Tất cả dòng xe</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {scooters.map((scooter) => (
                <ScooterProductCard key={scooter.id} scooter={scooter} />
              ))}
            </div>
        </div>
      </div>
    </div>
  );
}
