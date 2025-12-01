
'use client';

import { useParams } from 'next/navigation';
import { ScooterDetailView } from '@/components/vehicles/ScooterDetailView';

// This is now a Client Component that only passes the slug
export default function ScooterDetailPage() {
  const params = useParams();
  const slug = params.slug as string;

  // We simply render the detail view and pass the slug to it.
  // The ScooterDetailView component will handle its own data fetching.
  return <ScooterDetailView slug={slug} />;
}
