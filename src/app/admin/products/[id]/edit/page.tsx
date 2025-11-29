
'use client';

import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { ProductForm } from '@/components/admin/ProductForm';
import { Skeleton } from '@/components/ui/skeleton';
import type { Scooter } from '@/lib/types';

export default function EditProductPage({ params }: { params: { id: string } }) {
  const firestore = useFirestore();
  const productRef = useMemoFirebase(
    () => (firestore ? doc(firestore, 'products', params.id) : null),
    [firestore, params.id]
  );
  
  const { data: product, isLoading } = useDoc<Scooter>(productRef);

  if (isLoading) {
    return (
        <div className="space-y-6">
            <div className="flex justify-between">
                <Skeleton className="h-10 w-48" />
                <Skeleton className="h-10 w-24" />
            </div>
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-[500px] w-full" />
        </div>
    )
  }

  if (!product) {
    return <p>Không tìm thấy sản phẩm.</p>;
  }

  return (
    <div>
      <ProductForm initialData={product} productId={params.id} />
    </div>
  );
}

    