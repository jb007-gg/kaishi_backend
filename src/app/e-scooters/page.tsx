
'use client';

import { ScooterProductCard } from '@/components/vehicles/ScooterProductCard';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import type { Scooter } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';


export default function EScootersPage() {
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
    
    if (!allScooters || allScooters.length === 0) {
        return <p className="text-muted-foreground text-center col-span-full">Chưa có sản phẩm nào.</p>;
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {allScooters.map((scooter) => (
                <ScooterProductCard key={scooter.id} scooter={scooter} />
            ))}
        </div>
    );
  }


  return (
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
  );
}
