
import { scooters } from '@/lib/data';
import { ScooterProductCard } from '@/components/vehicles/ScooterProductCard';

export default function EScootersPage() {
  return (
    <div className="bg-white py-16">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
            <span className="inline-block bg-[#EE3625] text-white text-xs font-bold uppercase px-3 py-1 rounded-sm mb-2">
                SẢN PHẨM BÁN CHẠY
            </span>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
                Xe máy điện học sinh
            </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {scooters.slice(0, 3).map((scooter) => (
            <ScooterProductCard key={scooter.id} scooter={scooter} />
          ))}
        </div>
      </div>
    </div>
  );
}
