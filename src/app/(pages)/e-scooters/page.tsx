
import { scooters } from '@/lib/data';
import { ScooterProductCard } from '@/components/vehicles/ScooterProductCard';

export default function EScootersPage() {
  return (
    <div className="bg-white">
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold">
            Xe máy điện học sinh
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {scooters.map((scooter) => (
            <ScooterProductCard key={scooter.id} scooter={scooter} />
          ))}
        </div>
      </div>
    </div>
  );
}
