'use client';

import { useParams } from 'next/navigation';
import { scooters } from '@/lib/data';
import { notFound } from 'next/navigation';
import { ProductHighlightsSection } from '@/components/vehicles/ProductHighlightsSection';
import { ProductSpecsSection } from '@/components/vehicles/ProductSpecsSection';
import { ConsultationForm } from '@/components/vehicles/ConsultationForm';
import { BestSellerSection } from '@/components/vehicles/BestSellerSection';

export default function ScooterDetailPage() {
  const params = useParams();
  const slug = params.slug as string;

  const scooter = scooters.find(s => s.slug === slug);

  if (!scooter) {
    notFound();
  }

  return (
    <div>
      <ProductHighlightsSection scooter={scooter} />
      <ProductSpecsSection specs={scooter.detailedSpecs} />
      <ConsultationForm />
      <div className="bg-white dark:bg-black">
        <BestSellerSection />
      </div>
    </div>
  );
}
