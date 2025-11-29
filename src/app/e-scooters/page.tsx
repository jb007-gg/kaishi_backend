
'use client';

import { useState, useCallback, useEffect } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselApi,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { ScooterProductCard } from '@/components/vehicles/ScooterProductCard';
import { cn } from '@/lib/utils';
import { ConsultationForm } from '@/components/vehicles/ConsultationForm';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import type { Scooter } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';


const ProductCarouselControls = ({ api, className }: { api: CarouselApi | undefined, className?: string }) => {
    const [current, setCurrent] = useState(0);
    const [count, setCount] = useState(0);

    const scrollPrev = useCallback(() => {
        api?.scrollPrev();
    }, [api]);

    const scrollNext = useCallback(() => {
        api?.scrollNext();
    }, [api]);

    useEffect(() => {
        if (!api) {
            return;
        }
        setCount(api.scrollSnapList().length);
        setCurrent(api.selectedScrollSnap());

        api.on('select', () => {
            setCurrent(api.selectedScrollSnap());
        });
    }, [api]);
    
    // Hide controls if not needed
    if (count <= 3 && className?.includes('best-seller-controls')) {
        return null;
    }
     if (count <= 4 && className?.includes('all-scooters-controls')) {
        return null;
    }


    return (
        <div className={cn("flex items-center justify-center gap-3 mt-8", className)}>
            <Button onClick={scrollPrev} variant="outline" size="icon" className="rounded-full w-10 h-10 bg-white hover:bg-gray-100 shadow-md text-gray-800 border">
              <span className="sr-only">Previous</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Button>
            
            <div className="flex items-center gap-2">
                {Array.from({ length: count }).map((_, index) => (
                    <button
                        key={index}
                        onClick={() => api?.scrollTo(index)}
                        className={cn(
                          'h-1.5 rounded-full transition-all duration-300',
                          current === index ? 'w-6 bg-primary' : 'w-3 bg-gray-300'
                        )}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>

            <Button onClick={scrollNext} variant="outline" size="icon" className="rounded-full w-10 h-10 bg-white hover:bg-gray-100 shadow-md text-gray-800 border">
                 <span className="sr-only">Next</span>
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Button>
        </div>
    );
};


export default function EScootersPage() {
  const firestore = useFirestore();
  const [bestSellersApi, setBestSellersApi] = useState<CarouselApi>();
  const [allScootersApi, setAllScootersApi] = useState<CarouselApi>();
  
  const productsCollectionRef = useMemoFirebase(
    () => collection(firestore, 'products'),
    [firestore]
  );
  const productsQuery = useMemoFirebase(
    () => productsCollectionRef && query(productsCollectionRef, orderBy('name', 'asc')),
    [productsCollectionRef]
  );

  const {
    data: allScootersData,
    isLoading,
    error,
  } = useCollection<Scooter>(productsQuery);

  const allScooters = allScootersData || [];
  const bestSellers = allScooters.slice(0, 3);

  const renderCarouselContent = (items: Scooter[], type: 'bestseller' | 'all') => {
    if (isLoading) {
      const skeletonCount = type === 'bestseller' ? 3 : 4;
      const basis = type === 'bestseller' ? 'md:basis-1/2 lg:basis-1/3' : 'sm:basis-1/2 lg:basis-1/4';
      return Array.from({ length: skeletonCount }).map((_, i) => (
        <CarouselItem key={`skel-${i}`} className={cn("pl-4", basis)}>
          <Card className="border-none shadow-none bg-white dark:bg-black overflow-hidden h-full flex flex-col">
            <CardContent className="p-0 relative">
               <Skeleton className="aspect-[4/3] w-full" />
            </CardContent>
            <div className="mt-4 text-left p-2 flex-grow flex flex-col">
              <div className="flex-grow space-y-2">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-6 w-1/2" />
              </div>
              <div className="mt-4">
                 <Skeleton className="h-8 w-full rounded-full" />
              </div>
            </div>
          </Card>
        </CarouselItem>
      ));
    }

    if (error) {
       return <CarouselItem><p className="text-red-500 text-center">Lỗi khi tải sản phẩm.</p></CarouselItem>;
    }
    
    if (items.length === 0) {
        return <CarouselItem><p className="text-muted-foreground text-center">Chưa có sản phẩm nào.</p></CarouselItem>;
    }

    return items.map((scooter) => (
      <CarouselItem key={scooter.id} className={cn("pl-4", type === 'bestseller' ? 'md:basis-1/2 lg:basis-1/3' : 'sm:basis-1/2 lg:basis-1/4')}>
        <ScooterProductCard scooter={scooter} autoplay={type === 'bestseller'} />
      </CarouselItem>
    ));
  }


  return (
    <div className="bg-gray-100 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold">
            Dòng xe máy điện Kaishi
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Khám phá các dòng xe máy điện hiện đại, thông minh và thân thiện với môi trường của chúng tôi.
          </p>
        </div>

        {/* Best Seller Section */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <span className="inline-block bg-[#EE3625] text-white text-xs font-bold uppercase px-3 py-1 rounded-sm">
              SẢN PHẨM BÁN CHẠY
            </span>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-2">
              Xe máy điện học sinh
            </h2>
          </div>
          <Carousel setApi={setBestSellersApi} opts={{ align: 'start', loop: !isLoading && bestSellers.length > 3 }} className="w-full">
            <CarouselContent className="-ml-4">
              {renderCarouselContent(bestSellers, 'bestseller')}
            </CarouselContent>
            <ProductCarouselControls api={bestSellersApi} className="best-seller-controls"/>
          </Carousel>
        </div>


        {/* All Scooters Section */}
        <div className="border-t pt-12">
          <h2 className="text-3xl font-bold text-center mb-8">Tất cả dòng xe</h2>
          <Carousel setApi={setAllScootersApi} opts={{ align: 'start', loop: !isLoading && allScooters.length > 4 }} className="w-full">
            <CarouselContent className="-ml-4">
              {renderCarouselContent(allScooters, 'all')}
            </CarouselContent>
             <ProductCarouselControls api={allScootersApi} className="all-scooters-controls" />
          </Carousel>
        </div>
      </div>
       <ConsultationForm />
    </div>
  );
}
