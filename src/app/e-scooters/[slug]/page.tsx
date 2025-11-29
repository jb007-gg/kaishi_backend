
'use client';

import { useEffect, useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import { ScooterDetailView } from '@/components/vehicles/ScooterDetailView';
import { useFirestore } from '@/firebase';
import { collection, query, where, getDocs, limit } from 'firebase/firestore';
import type { Scooter } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';


function DetailPageLoading() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900/50">
            <div className="container mx-auto px-4 py-8 relative">
                <div className="relative flex flex-col items-center justify-center pt-8 md:pt-16 pb-12 md:pb-20">
                    <div className="absolute inset-x-0 top-0 flex items-center justify-center z-0 pointer-events-none">
                        <Skeleton className="h-[20vw] w-4/5" />
                    </div>
                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-center mt-24">
                        <div className="order-2 lg:order-1 col-span-12 lg:col-span-3 grid grid-cols-3 lg:grid-cols-1 gap-4 lg:space-y-10">
                            <Skeleton className="h-16 w-full" />
                            <Skeleton className="h-16 w-full" />
                            <Skeleton className="h-16 w-full" />
                        </div>
                        <div className="order-1 lg:order-2 col-span-12 lg:col-span-6">
                            <Skeleton className="aspect-square w-full" />
                        </div>
                        <div className="order-3 col-span-12 lg:col-span-3 space-y-10">
                             <Skeleton className="h-10 w-full" />
                             <Skeleton className="h-8 w-1/2" />
                        </div>
                    </div>
                    <div className="mt-12 md:mt-16 text-center">
                        <Skeleton className="h-12 w-48" />
                    </div>
                </div>
            </div>
        </div>
    );
}

// This is now a Client Component to fetch data
export default function ScooterDetailPage() {
  const firestore = useFirestore();
  const params = useParams();
  const slug = params.slug as string;

  const [scooter, setScooter] = useState<Scooter | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!firestore || !slug) {
        setIsLoading(false);
        return;
    };

    const fetchScooter = async () => {
        setIsLoading(true);
        try {
            const decodedSlug = decodeURIComponent(slug);
            const productsRef = collection(firestore, 'products');
            const q = query(productsRef, where('slug', '==', decodedSlug), limit(1));
            const querySnapshot = await getDocs(q);

            if (querySnapshot.empty) {
                setScooter(null);
            } else {
                const doc = querySnapshot.docs[0];
                setScooter({ id: doc.id, ...(doc.data() as Omit<Scooter, 'id'>) });
            }
        } catch (err: any) {
            console.error("Error fetching product:", err);
            setError(err);
        } finally {
            setIsLoading(false);
        }
    };

    fetchScooter();

  }, [firestore, slug]);
  
  if (isLoading) {
    return <DetailPageLoading />;
  }

  if (error || !scooter) {
    // This will trigger the not-found.tsx page
    notFound();
  }

  return <ScooterDetailView scooter={scooter} />;
}
