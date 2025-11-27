
import { notFound } from 'next/navigation';
import { scooters } from '@/lib/data';
import { ScooterDetailView } from '@/components/vehicles/ScooterDetailView';

export async function generateStaticParams() {
  return scooters.map((scooter) => ({
    slug: scooter.slug,
  }));
}

// This is now a Server Component
export default function ScooterDetailPage({ params }: { params: { slug: string } }) {
  const scooter = scooters.find((s) => s.slug === params.slug);
  
  if (!scooter) {
    notFound();
  }

  // We find the scooter on the server and pass it to the client component.
  return <ScooterDetailView scooter={scooter} />;
}
