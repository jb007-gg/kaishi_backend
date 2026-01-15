
'use client';

import { useMemo } from 'react';
import { ScooterProductCard } from './ScooterProductCard';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import type { Scooter } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

// Define the custom sort order
const customOrder = [
  'DARUMA',
  'GOGO S',
  'FUSHIKAS1',
  'GOGOLOKS  1',
  'KS450 S',
  'Star',
  'S2',
  'XMAN II',
  'K1',
  'B133'
];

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

    const sortedScooters = useMemo(() => {
        if (!allScooters) return [];
        return [...allScooters].sort((a, b) => {
            // Trim whitespace from names for matching
            const nameA = a.name.trim();
            const nameB = b.name.trim();

            const indexA = customOrder.indexOf(nameA);
            const indexB = customOrder.indexOf(nameB);

            // If both items are in the custom order list, sort by that order
            if (indexA !== -1 && indexB !== -1) {
                return indexA - indexB;
            }
            // If only A is in the list, it comes first
            if (indexA !== -1) {
                return -1;
            }
            // If only B is in the list, it comes first
            if (indexB !== -1) {
                return 1;
            }
            // Otherwise, maintain original (alphabetical) order for items not in the list
            return nameA.localeCompare(nameB);
        });
    }, [allScooters]);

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
                    {!isLoading && sortedScooters.map((scooter) => (
                        <ScooterProductCard key={scooter.id} scooter={scooter} />
                    ))}
                </div>
                 {!isLoading && (!sortedScooters || sortedScooters.length === 0) && (
                    <p className="text-muted-foreground text-center col-span-full">Chưa có sản phẩm nào.</p>
                )}
                 {error && (
                    <p className="text-red-500 text-center col-span-full">Lỗi khi tải sản phẩm.</p>
                )}
            </div>
        </section>
    );
}
