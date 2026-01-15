'use client';

import { useMemo } from 'react';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import type { Scooter } from '@/lib/types';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Download, Book, ImageIcon } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function UserManualsPage() {
  const firestore = useFirestore();
  const productsCollectionRef = useMemoFirebase(
    () => collection(firestore, 'products'),
    [firestore]
  );
  const productsQuery = useMemoFirebase(
    () =>
      productsCollectionRef &&
      query(productsCollectionRef, orderBy('name', 'asc')),
    [productsCollectionRef]
  );

  const { data: scooters, isLoading } = useCollection<Scooter>(productsQuery);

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

  const sortedScooters = useMemo(() => {
    if (!scooters) return [];
    return [...scooters].sort((a, b) => {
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
  }, [scooters]);

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
            <Book className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold">
            Hướng dẫn sử dụng
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Tìm và tải xuống hướng dẫn sử dụng chi tiết cho từng dòng xe máy
            điện Kaishi.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {isLoading && Array.from({ length: 4 }).map((_, i) => (
             <div key={i} className="flex items-center gap-6 p-4 border-b">
                <Skeleton className="h-20 w-20 rounded-md" />
                <div className="flex-grow">
                    <Skeleton className="h-6 w-1/2" />
                </div>
                <Skeleton className="h-10 w-32" />
            </div>
          ))}

          {!isLoading && sortedScooters?.map((scooter) => (
            <div
              key={scooter.id}
              className="flex flex-col sm:flex-row items-center gap-6 p-4 border-b last:border-b-0"
            >
                <div className="relative w-24 h-24 flex-shrink-0 bg-muted rounded-lg flex items-center justify-center">
                    {scooter.coverImage ? (
                         <Image
                            src={scooter.coverImage}
                            alt={scooter.name}
                            fill
                            className="object-contain"
                            sizes="96px"
                        />
                    ): (
                        <ImageIcon className="h-10 w-10 text-gray-400" />
                    )}
                </div>
              <div className="flex-grow text-center sm:text-left">
                <h2 className="text-xl font-semibold">{scooter.name}</h2>
              </div>
              <Button asChild className="w-full sm:w-auto">
                <a href="#" download>
                  <Download className="mr-2 h-4 w-4" />
                  Tải về (PDF)
                </a>
              </Button>
            </div>
          ))}
          {!isLoading && (!scooters || scooters.length === 0) && (
            <div className="text-center py-16 text-muted-foreground">
                <p>Chưa có tài liệu hướng dẫn nào.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}