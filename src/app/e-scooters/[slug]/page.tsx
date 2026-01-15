'use client';

import { ScooterDetailView } from '@/components/vehicles/ScooterDetailView';
import { useParams } from 'next/navigation';

export default function ScooterDetailPage() {
  const params = useParams();
  const slug = params.slug as string;

  // The ScooterDetailView component now handles its own data fetching,
  // loading states, and error handling based on the slug.
  return <ScooterDetailView productSlug={slug} />;
}
