
'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import type { Scooter } from '@/lib/types';
import { ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ScooterProductCardProps {
  scooter: Scooter;
}

export function ScooterProductCard({ scooter }: ScooterProductCardProps) {
  const imageUrl = scooter.coverImage;

  return (
    <div className="group text-center">
        <Link href={`/e-scooters/${scooter.slug}`}>
            <Card className="bg-white dark:bg-black rounded-lg shadow-md overflow-hidden transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-2">
                <CardContent className="p-0 relative">
                    <div className="aspect-[1/1] relative bg-white overflow-hidden">
                    {imageUrl ? (
                        <Image
                            src={imageUrl}
                            alt={`Xe máy điện ${scooter.name}`}
                            fill
                            className="object-contain"
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-muted">
                            <ImageIcon className="w-16 h-16 text-gray-300" />
                        </div>
                    )}
                    </div>
                </CardContent>
            </Card>
            <h3 className="mt-4 font-roboto text-[22px] font-bold text-gray-800 dark:text-gray-200 transition-colors group-hover:text-primary">
                {`Xe điện ${scooter.name}`}
            </h3>
        </Link>
    </div>
  );
}
