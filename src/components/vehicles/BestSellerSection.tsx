
'use client';

import { ScooterProductCard } from './ScooterProductCard';
import { scooters } from '@/lib/data';


export function BestSellerSection() {
    const bestSellers = scooters.slice(0, 3); // Lấy 3 sản phẩm đầu tiên làm bán chạy

    return (
        <section className="py-16 bg-transparent" data-ai-hint="best seller section">
            <div className="container mx-auto px-4">
                {/* Section Header */}
                <div className="text-center mb-8">
                    <span className="inline-block bg-[#EE3625] text-white text-xs font-bold uppercase px-3 py-1 rounded-sm">
                        SẢN PHẨM BÁN CHẠY
                    </span>
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-2">
                        Xe máy điện học sinh
                    </h2>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {bestSellers.map((scooter) => (
                        <ScooterProductCard key={scooter.id} scooter={scooter} autoplay={true} />
                    ))}
                </div>
            </div>
        </section>
    );
}
