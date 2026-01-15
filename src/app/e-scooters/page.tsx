
'use client';

import { useMemo, useState, useEffect } from 'react';
import { ScooterProductCard } from '@/components/vehicles/ScooterProductCard';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import type { Scooter } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { PromotionalPopup } from '@/components/promotional/PromotionalPopup';
import dynamic from 'next/dynamic';

const ConsultationForm = dynamic(
  () => import('@/components/vehicles/ConsultationForm').then(mod => mod.ConsultationForm),
  { ssr: false }
);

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
  'B133',
];


export default function EScootersPage() {
  const firestore = useFirestore();
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  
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

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsPopupOpen(true);
    }, 5000); // 5-second delay

    return () => clearTimeout(timer); // Cleanup timer on unmount
  }, []);

  const sortedScooters = useMemo(() => {
    if (!allScooters) return [];
    return [...allScooters].sort((a, b) => {
        const nameA = a.name.trim();
        const nameB = b.name.trim();

        const indexA = customOrder.indexOf(nameA);
        const indexB = customOrder.indexOf(nameB);

        if (indexA !== -1 && indexB !== -1) {
            return indexA - indexB;
        }
        if (indexA !== -1) {
            return -1;
        }
        if (indexB !== -1) {
            return 1;
        }
        return nameA.localeCompare(nameB);
    });
  }, [allScooters]);

  const renderProductGrid = () => {
    if (isLoading) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 6 }).map((_, i) => (
             <div key={`skel-${i}`} className="text-center">
                <Skeleton className="bg-white dark:bg-black rounded-lg shadow-md aspect-[1/1]" />
                <Skeleton className="h-6 w-3/4 mx-auto mt-4" />
             </div>
          ))}
        </div>
      );
    }

    if (error) {
       return <p className="text-red-500 text-center col-span-full">Lỗi khi tải sản phẩm.</p>;
    }
    
    if (!sortedScooters || sortedScooters.length === 0) {
        return <p className="text-muted-foreground text-center col-span-full">Chưa có sản phẩm nào.</p>;
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {sortedScooters.map((scooter) => (
                <ScooterProductCard key={scooter.id} scooter={scooter} />
            ))}
        </div>
    );
  }


  return (
    <>
        <div className="bg-gray-100 dark:bg-gray-900">
        <div className="container mx-auto px-4 py-16">
            <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold">
                Xe máy điện Kaishi
            </h1>
            <div className="mt-4 w-20 h-1 bg-primary mx-auto"></div>
            </div>
            
            {renderProductGrid()}
        </div>
        </div>
        {sortedScooters.length > 0 && <PromotionalPopup isOpen={isPopupOpen} onOpenChange={setIsPopupOpen} scooters={sortedScooters} />}
        <ConsultationForm scooters={sortedScooters} />
    </>
  );
}
