'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Scooter } from '@/lib/types';
import { ChevronRight } from 'lucide-react';

interface ScooterProductCardProps {
  scooter: Scooter;
}

export function ScooterProductCard({ scooter }: ScooterProductCardProps) {
  // Display only the first image, no internal carousel
  const displayImage = scooter.images[0];

  return (
    <Card className="border-none shadow-none bg-white dark:bg-black overflow-hidden group h-full flex flex-col">
      <CardContent className="p-0 relative">
        <Link href={`/e-scooters/${scooter.slug}`}>
          <div className="aspect-[4/3] relative bg-gray-50 overflow-hidden">
            {displayImage && (
              <Image
                src={displayImage.url}
                alt={displayImage.alt}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            )}
            {displayImage?.description && (
               <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                    <p className="text-white text-sm font-medium">{displayImage.description}</p>
               </div>
            )}
          </div>
        </Link>
      </CardContent>

      <div className="mt-4 text-left p-2 flex-grow flex flex-col">
        <div className="flex-grow">
            <h3 className="text-base font-medium text-gray-800 dark:text-gray-200">{`Xe máy điện ${scooter.name}`}</h3>
            <p className="font-bold text-lg text-gray-900 dark:text-gray-100 mt-2">
                {new Intl.NumberFormat('vi-VN', {
                style: 'currency',
                currency: 'VND',
                }).format(scooter.price)}
            </p>
        </div>
        <div className="mt-4">
          <Button asChild size="sm" className="w-full rounded-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-xs h-auto">
            <Link href={`/booking?model=${scooter.slug}`}>
              MUA NGAY <ChevronRight className="ml-1 h-3 w-3" />
            </Link>
          </Button>
        </div>
      </div>
    </Card>
  );
}
