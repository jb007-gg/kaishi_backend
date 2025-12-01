
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where, getDocs, limit } from 'firebase/firestore';
import type { Scooter } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ProductHighlightsSection } from '@/components/vehicles/ProductHighlightsSection';
import { ProductSpecsSection } from '@/components/vehicles/ProductSpecsSection';
import Link from 'next/link';
import { ConsultationForm } from '@/components/vehicles/ConsultationForm';
import { BestSellerSection } from '@/components/vehicles/BestSellerSection';
import { motion } from 'framer-motion';
import { Skeleton } from '@/components/ui/skeleton';


function DetailPageLoading() {
    return (
        <div className="min-h-screen">
             <div className="container mx-auto px-4 pt-8 pb-16 relative">
                <div className="relative flex flex-col items-center justify-center pt-8 md:pt-16 pb-12 md:pb-20">
                    <div className="absolute inset-x-0 top-0 flex items-center justify-center z-0 pointer-events-none">
                       <Skeleton className="h-[20vw] w-4/5" />
                    </div>
                     <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center gap-8 w-full mt-10">
                        <div className="order-2 lg:order-1 grid grid-cols-3 lg:grid-cols-1 gap-8 w-full lg:w-auto">
                            <Skeleton className="h-16 w-24" />
                            <Skeleton className="h-16 w-24" />
                            <Skeleton className="h-16 w-24" />
                        </div>
                        <div className="order-1 lg:order-2 flex-shrink-0 lg:w-1/2">
                            <Skeleton className="w-full aspect-square" />
                        </div>
                         <div className="order-3 flex flex-col items-center lg:items-start gap-6">
                           <Skeleton className="h-10 w-48" />
                           <Skeleton className="h-12 w-36" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}


export function ScooterDetailView({ slug }: { slug: string }) {
  const firestore = useFirestore();
  const [scooter, setScooter] = useState<Scooter | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!firestore || !slug) {
      setIsLoading(false);
      return;
    }

    const fetchScooter = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const decodedSlug = decodeURIComponent(slug);
        const productsRef = collection(firestore, 'products');
        const q = query(productsRef, where('slug', '==', decodedSlug), limit(1));
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
          setScooter(null); // This will trigger notFound()
        } else {
          const doc = querySnapshot.docs[0];
          setScooter({ id: doc.id, ...(doc.data() as Omit<Scooter, 'id'>) });
        }
      } catch (err: any) {
        console.error("Error fetching product:", err);
        setError("Failed to load product data.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchScooter();
  }, [firestore, slug]);


  const [selectedColor, setSelectedColor] = useState(scooter?.colors && scooter.colors.length > 0 ? scooter.colors[0] : null);
  
  useEffect(() => {
    if (scooter?.colors && scooter.colors.length > 0) {
        setSelectedColor(scooter.colors[0]);
    }
  }, [scooter]);

  if (isLoading) {
    return <DetailPageLoading />;
  }

  if (error) {
    return <div className="text-center py-20">Error: {error}</div>
  }

  if (!scooter) {
    notFound();
  }

  const mainImage = scooter.coverImage;
  const topSpeed = scooter.highlights?.maxSpeed;
  const range = scooter.highlights?.range;
  const trunkCapacity = scooter.highlights?.trunkCapacity;

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 pt-8 pb-16 relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative flex flex-col items-center justify-center pt-8 md:pt-16 pb-12 md:pb-20"
        >
          <div className="absolute inset-x-0 top-0 flex items-center justify-center z-0 pointer-events-none">
            <h1 className="text-[20vw] md:text-[15vw] lg:text-[18vw] font-black text-gray-100 dark:text-gray-800 uppercase leading-none select-none tracking-wider">
              {scooter.name}
            </h1>
          </div>
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center gap-8 w-full mt-10">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="order-2 lg:order-1 grid grid-cols-3 lg:grid-cols-1 gap-8 text-center lg:text-left"
            >
              {topSpeed && (
                <div>
                  <p className="text-3xl md:text-4xl font-light">{topSpeed}</p>
                  <p className="text-xs md:text-sm text-muted-foreground mt-1">Tốc độ tối đa</p>
                </div>
              )}
              {range && (
                <div>
                  <p className="text-3xl md:text-4xl font-light">{range}</p>
                  <p className="text-xs md:text-sm text-muted-foreground mt-1">Quãng đường</p>
                </div>
              )}
              {trunkCapacity && (
                <div>
                  <p className="text-3xl md:text-4xl font-light">{trunkCapacity}</p>
                  <p className="text-xs md:text-sm text-muted-foreground mt-1">Độ rộng cốp</p>
                </div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2 flex flex-col items-center flex-shrink-0 lg:w-1/2"
            >
              {mainImage && (
                <Image
                  src={mainImage}
                  alt={`${scooter.name}${selectedColor ? ` in ${selectedColor.name}` : ''}`}
                  width={1000}
                  height={1000}
                  priority
                  className="object-contain w-full h-auto z-10"
                />
              )}
              <div className="w-3/4 h-8 bg-black/20 rounded-full blur-2xl -mt-8 z-0" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="order-3 flex flex-col items-center lg:items-start gap-6"
            >
              {scooter.colors && scooter.colors.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold mb-3 text-muted-foreground text-center lg:text-left">Màu sắc</h3>
                  <div className="flex justify-center lg:justify-start items-center gap-4">
                    {scooter.colors.map(color => (
                      <button
                        key={color.name}
                        title={color.name}
                        onClick={() => setSelectedColor(color)}
                        className={cn(
                          'h-8 w-8 rounded-full border-2 transition-all',
                           selectedColor?.name === color.name
                            ? 'border-primary ring-2 ring-primary/50'
                            : 'border-gray-300 hover:border-gray-400'
                        )}
                        style={{ backgroundColor: color.hex }}
                        aria-label={`Select ${color.name} color`}
                      />
                    ))}
                  </div>
                </div>
              )}
              <Button size="lg" className="px-8 py-6 text-base" asChild>
                <Link href={`/booking?model=${scooter.slug}`}>ĐẶT CỌC NGAY</Link>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
      <ProductHighlightsSection />
      {scooter.detailedSpecs && <ProductSpecsSection specs={scooter.detailedSpecs} />}
      <ConsultationForm />
      <div className="bg-white dark:bg-black">
        <BestSellerSection />
      </div>
    </div>
  );
}
