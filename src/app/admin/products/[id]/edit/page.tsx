
'use client';

import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { ProductForm } from '@/components/admin/ProductForm';
import { Skeleton } from '@/components/ui/skeleton';
import type { Scooter } from '@/lib/types';
import { useParams } from 'next/navigation';

export default function EditProductPage() {
  const params = useParams();
  const id = params.id as string;
  const firestore = useFirestore();
  const productRef = useMemoFirebase(
    () => (firestore ? doc(firestore, 'products', id) : null),
    [firestore, id]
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
      <ProductForm initialData={product} productId={id} />
    </div>
  );
}

    
