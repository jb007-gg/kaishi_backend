
'use client';

import { notFound, useParams } from 'next/navigation';
import { ScooterDetailView } from '@/components/vehicles/ScooterDetailView';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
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

  // The slug is the document ID in our case
  const scooterRef = useMemoFirebase(
    () => (firestore && slug ? doc(firestore, 'products', slug) : null),
    [firestore, slug]
  );

  const { data: scooter, isLoading, error } = useDoc<Scooter>(scooterRef);

  if (isLoading) {
    return <DetailPageLoading />;
  }

  if (error || !scooter) {
    // This will trigger the not-found.tsx page
    notFound();
  }

  // We find the scooter on the server and pass it to the client component.
  return <ScooterDetailView scooter={scooter} />;
}
