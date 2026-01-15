
'use client';

import { ScooterProductCard } from './ScooterProductCard';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import type { Scooter } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';


export function BestSellerSection() {
    const firestore = useFirestore();
  
    const productsCollectionRef = useMemoFirebase(
      () => collection(firestore, 'products'),
      [firestore]
    );
    const productsQuery = useMemoFirebase(
      () => productsCollectionRef && query(productsCollectionRef, orderBy('name', 'asc')),
      [productsCollectionRef]
    );

    const {
        data: allScooters,
        isLoading,
        error,
    } = useCollection<Scooter>(productsQuery);

    return (
        <section className="py-16 bg-transparent" data-ai-hint="best seller section">
            <div className="container mx-auto px-4">
                {/* Section Header */}
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-2">
                        Xe máy điện Kaishi
                    </h2>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {isLoading && (
                        Array.from({ length: 3 }).map((_, i) => (
                            <div key={`skel-${i}`} className="text-center">
                                <Skeleton className="bg-white dark:bg-black rounded-lg shadow-md aspect-[1/1]" />
                                <Skeleton className="h-6 w-3/4 mx-auto mt-4" />
                            </div>
                        ))
                    )}
                    {!isLoading && allScooters && allScooters.map((scooter) => (
                        <ScooterProductCard key={scooter.id} scooter={scooter} />
                    ))}
                </div>
                 {!isLoading && (!allScooters || allScooters.length === 0) && (
                    <p className="text-muted-foreground text-center col-span-full">Chưa có sản phẩm nào.</p>
                )}
                 {error && (
                    <p className="text-red-500 text-center col-span-full">Lỗi khi tải sản phẩm.</p>
                )}
            </div>
        </section>
    );
}
