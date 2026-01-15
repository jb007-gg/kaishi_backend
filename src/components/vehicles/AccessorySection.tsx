'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { ALL_ACCESSORIES } from '@/lib/data/accessories';
import { AccessoryCard } from '@/components/vehicles/AccessoryCard';

export function AccessorySection() {
  // Get first 4 accessories to feature on the homepage
  const featuredAccessories = ALL_ACCESSORIES.slice(0, 4);

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-950">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
            Phụ kiện xe
          </h2>
          <Button variant="link" asChild className="text-primary">
            <Link href="/accessories">
              Xem thêm <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
            {featuredAccessories.map((accessory) => (
                <AccessoryCard key={accessory.id} accessory={accessory} />
            ))}
        </div>
      </div>
    </section>
  );
}
