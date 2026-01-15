'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import type { Accessory } from '@/lib/data/accessories';
import { ImageIcon } from 'lucide-react';

interface AccessoryCardProps {
  accessory: Accessory;
}

export function AccessoryCard({ accessory }: AccessoryCardProps) {
  const imageUrl = accessory.imageUrl;

  return (
    <div className="group text-center">
        <Link href={`/accessories/${accessory.id}`}>
            <Card className="bg-white dark:bg-black rounded-lg shadow-sm overflow-hidden transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
                <CardContent className="p-0">
                    <div className="aspect-square relative bg-white flex items-center justify-center">
                    {imageUrl ? (
                        <Image
                            src={imageUrl}
                            alt={accessory.name}
                            fill
                            className="object-contain p-4"
                            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 25vw, 25vw"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-muted">
                            <ImageIcon className="w-12 h-12 text-gray-300" />
                        </div>
                    )}
                    </div>
                </CardContent>
            </Card>
            <h3 className="mt-4 text-sm font-semibold text-gray-800 dark:text-gray-300">
                {accessory.name}
            </h3>
        </Link>
    </div>
  );
}
