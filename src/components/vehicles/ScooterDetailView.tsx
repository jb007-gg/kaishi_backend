
'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Scooter, DetailedSpecs, ScooterColor, ProductFeature } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Skeleton } from '@/components/ui/skeleton';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where, limit } from 'firebase/firestore';
import dynamic from 'next/dynamic';

const ConsultationForm = dynamic(
  () => import('@/components/vehicles/ConsultationForm').then(mod => mod.ConsultationForm),
  { ssr: false }
);

const FeatureItem = ({
  feature,
  align = 'left',
}: {
  feature?: ProductFeature;
  align?: 'left' | 'right';
}) => {
    if (!feature || (!feature.imageUrl && !feature.title && !feature.description)) return null;
    
    return (
        <div
        className={cn(
            "flex flex-col gap-3",
            align === 'right' ? 'items-end text-right' : 'items-start text-left'
        )}
        >
        {feature.imageUrl && (
            <div className="relative w-full aspect-[4/3] max-w-[200px] rounded-lg overflow-hidden shadow-md">
                <Image
                    src={feature.imageUrl}
                    alt={feature.title || 'Feature image'}
                    fill
                    className="object-cover"
                    data-ai-hint="scooter part"
                />
            </div>
        )}
        <div className="mt-1">
            {feature.title && <h3 className="font-bold text-sm uppercase">{feature.title}</h3>}
            {feature.description && <p className="text-xs text-muted-foreground mt-1">{feature.description}</p>}
        </div>
        </div>
    );
};

const ProductFeaturesSection = ({ scooter }: { scooter: Scooter }) => {
  const hasFeatures = scooter.productFeatures && scooter.productFeatures.length > 0 && scooter.productFeatures.some(f => f.imageUrl || f.title || f.description);

  if (!hasFeatures) {
    return (
        <section className="py-20 bg-gray-50 dark:bg-black">
             <div className="container mx-auto px-4 text-center">
                <p className="text-muted-foreground italic">ảnh trang chi tiết hiển thị ở đây</p>
             </div>
        </section>
    );
  }
  
  const leftFeatures = scooter.productFeatures.slice(0, 2);
  const rightFeatures = scooter.productFeatures.slice(2, 4);

  return (
    <section className="py-20 bg-gray-50 dark:bg-black">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="space-y-10 flex flex-col items-center sm:items-start">
            {leftFeatures.map((feature, index) => (
              <FeatureItem key={index} feature={feature} align="left" />
            ))}
          </div>
          
          <div className="relative aspect-square max-w-md mx-auto lg:max-w-none order-first lg:order-none">
            {scooter.coverImage && (
              <Image
                src={scooter.coverImage}
                alt={scooter.name}
                fill
                className="object-contain"
              />
            )}
          </div>
          
          <div className="space-y-10 flex flex-col items-center sm:items-end">
             {rightFeatures.map((feature, index) => (
              <FeatureItem key={index} feature={feature} align="right" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const SpecRow = ({ label, value }: { label: string; value?: string; }) => {
  if (!value) return null;
  return (
    <div className="flex justify-between items-center py-4 px-5 border-b border-gray-200 dark:border-gray-800 last:border-b-0">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="text-sm font-semibold text-foreground text-right">{value}</p>
    </div>
  );
};

const ProductGallerySection = ({ images }: { images?: string[] }) => {
  if (!images || images.length === 0) {
    return null;
  }

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center">
          <h2 className="text-xl font-bold uppercase text-foreground inline-block relative">
            HÌNH ẢNH CHI TIẾT
            <div className="mt-2 w-1/2 h-1 bg-primary mx-auto"></div>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {images.map((image, index) => (
            <div key={index} className="w-full">
                <div className="bg-white p-4 rounded-lg shadow-md aspect-video">
                    <Image
                        src={image}
                        alt={`Gallery image ${index + 1}`}
                        width={800}
                        height={450}
                        className="object-contain w-full h-full"
                    />
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductSpecsSection = ({ specs }: { specs?: DetailedSpecs }) => {
  const allSpecs = useMemo(() => {
      if (!specs) return [];
      return [
        { label: 'Khối lượng', value: specs.weight },
        { label: 'Kích thước tổng thể', value: specs.dimensions },
        { label: 'Chiều dài cơ sở', value: specs.wheelbase },
        { label: 'Lốp', value: specs.tires },
        { label: 'Động cơ', value: specs.motor },
        { label: 'Hệ thống phanh', value: specs.brakes },
        { label: 'Đồng hồ', value: specs.display },
        { label: 'Tốc độ tối đa', value: specs.maxSpeed },
        { label: 'Sạc', value: specs.charger },
        { label: 'Ắc qui', value: specs.battery },
      ].filter(spec => spec.value && spec.value.trim() !== '');
  }, [specs]);

  if (allSpecs.length === 0) {
    return (
        <section className="py-20 bg-gray-50 dark:bg-black">
             <div className="container mx-auto px-4 text-center">
                <p className="text-muted-foreground italic">Thông số kỹ thuật đang được cập nhật...</p>
             </div>
        </section>
    );
  }
  
  const half = Math.ceil(allSpecs.length / 2);
  const column1 = allSpecs.slice(0, half);
  const column2 = allSpecs.slice(half);

  return (
    <section className="py-20 bg-gray-50 dark:bg-black">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center">
          <h2 className="text-xl font-bold uppercase text-foreground inline-block relative">
            THÔNG SỐ SẢN PHẨM
             <div className="mt-2 w-1/2 h-1 bg-primary mx-auto"></div>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
            <div className="border border-gray-200 dark:border-gray-800 rounded-md bg-background">
                {column1.map((spec) => <SpecRow key={spec.label} {...spec} />)}
            </div>
             <div className="border border-gray-200 dark:border-gray-800 rounded-md mt-8 md:mt-0 bg-background">
                {column2.map((spec) => <SpecRow key={spec.label} {...spec} />)}
            </div>
        </div>
        <div className="mt-8 text-xs text-muted-foreground italic space-y-1 text-center">
            <p>(*) Lưu ý: Hình ảnh xe mang tính minh họa. Phiên bản thực tế có thể có một số điểm khác biệt.</p>
            <p>Quãng đường đi chuyển có thể thay đổi tùy thuộc vào tốc độ, tải trọng và điều kiện đường xá.</p>
        </div>
      </div>
    </section>
  );
}

const ProductCertificatesSection = ({ images }: { images?: string[] }) => {
  if (!images || images.length === 0) {
    return (
        <section className="py-20 bg-background">
             <div className="container mx-auto px-4 text-center">
                <p className="text-muted-foreground italic">Thông tin chứng chỉ đang được cập nhật...</p>
             </div>
        </section>
    );
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center">
          <h2 className="text-xl font-bold uppercase text-foreground inline-block relative">
            CHỨNG CHỈ SẢN PHẨM
            <div className="mt-2 w-1/2 h-1 bg-primary mx-auto"></div>
          </h2>
        </div>
        <div className="flex justify-center flex-wrap gap-8">
          {images.map((image, index) => (
            <div key={index} className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4">
                <div className="bg-white p-4 rounded-lg shadow-md aspect-w-3 aspect-h-4">
                    <Image
                        src={image}
                        alt={`Certificate ${index + 1}`}
                        width={400}
                        height={550}
                        className="object-contain w-full h-full"
                    />
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


function DetailPageLoading() {
    return (
        <div className="bg-gray-50 dark:bg-black">
            <div className="bg-gray-50 dark:bg-black py-4">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center"
                    >
                        <h2 className="text-2xl font-bold tracking-[0.5em] text-gray-500">KAISHI</h2>
                        <h1 className="font-headline text-[190px] font-bold text-[#7A99AC] leading-none">
                            <Skeleton className="h-[150px] w-3/5 mx-auto" />
                        </h1>
                    </motion.div>
                </div>
            </div>
            <div className="container mx-auto px-4 py-16 relative">
                 <div className="relative flex flex-col items-center justify-center">
                     <div className="relative z-10 grid grid-cols-12 items-center w-full mt-10">
                        <div className="col-span-12 md:col-span-2 text-left space-y-8">
                           <Skeleton className="h-16 w-32" />
                           <Skeleton className="h-16 w-32" />
                           <Skeleton className="h-16 w-32" />
                        </div>
                        <div className="col-span-12 md:col-span-8">
                            <Skeleton className="w-full aspect-[4/3]" />
                        </div>
                         <div className="col-span-12 md:col-span-2 flex flex-col items-end gap-6">
                           <Skeleton className="h-16 w-32" />
                           <Skeleton className="h-12 w-48" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

interface ColorSelectorProps {
  colors: ScooterColor[];
  selectedColor: ScooterColor;
  onColorSelect: (color: ScooterColor) => void;
}

const ColorSelector: React.FC<ColorSelectorProps> = ({ colors, selectedColor, onColorSelect }) => {
  return (
    <div className="flex flex-col items-center md:items-end gap-3">
      <h3 className="text-sm font-semibold text-muted-foreground">Chọn màu:</h3>
      <div className="flex justify-center md:justify-end items-center gap-2">
        {colors.map((color) => (
          <div key={color.name} className="relative p-0.5">
             {selectedColor.name === color.name && (
              <motion.div
                layoutId="activeColorRing"
                className="absolute inset-0 border-2 border-primary rounded-full"
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              />
            )}
            <button
                title={color.name}
                onClick={() => onColorSelect(color)}
                className={cn(
                    'relative h-8 w-8 rounded-full transition-all duration-200 focus:outline-none border border-gray-300 dark:border-gray-600',
                )}
                style={{ backgroundColor: color.hex }}
                aria-label={`Select ${color.name} color`}
            />
          </div>
        ))}
      </div>
      <p className="text-sm font-medium mt-1">{selectedColor.name}</p>
    </div>
  );
};


export function ScooterDetailView({ productSlug }: { productSlug: string }) {
  const firestore = useFirestore();
  const productsCollectionRef = useMemoFirebase(() => collection(firestore, 'products'), [firestore]);
  const productQuery = useMemoFirebase(
    () => productsCollectionRef && query(productsCollectionRef, where('slug', '==', productSlug), limit(1)),
    [productsCollectionRef, productSlug]
  );
  
  const { data: scooterData, isLoading } = useCollection<Scooter>(productQuery);

  const scooter = scooterData?.[0];

  const [selectedColor, setSelectedColor] = useState<ScooterColor | null>(null);

  useEffect(() => {
    if (scooter && scooter.colors && scooter.colors.length > 0) {
      const currentSelectedColorExists = selectedColor && scooter.colors.some(c => c.name === selectedColor.name);
      if (!currentSelectedColorExists) {
        setSelectedColor(scooter.colors[0]);
      }
    } else {
      setSelectedColor(null);
    }
  }, [scooter, selectedColor]);


  const selectedImage = useMemo(() => {
    if (selectedColor?.imageUrl) {
        return selectedColor.imageUrl;
    }
    return null;
  }, [selectedColor]);

  const handleColorSelect = (color: ScooterColor) => {
    setSelectedColor(color);
  };

  if (isLoading || !scooterData) {
      return <DetailPageLoading />;
  }

  if (!scooter) {
    return notFound();
  }

  const { name, highlights, colors } = scooter;
  
  const allProducts = scooterData ?? [];

  return (
    <div className="bg-gray-50 dark:bg-black">
      <div className="bg-gray-50 dark:bg-black py-4">
        <div className="container mx-auto px-4">
           <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
              <h2 className="text-2xl font-bold tracking-[0.5em] text-gray-500">KAISHI</h2>
              <h1 className="font-headline text-[190px] font-bold text-[#7A99AC] leading-none">
                {name}
              </h1>
          </motion.div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 pt-8 pb-16 relative">
          <div className="relative z-10 grid grid-cols-12 items-center w-full">
            <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="col-span-12 md:col-span-2 text-left space-y-8"
            >
                {highlights?.maxSpeed && (
                    <div>
                        <p className="text-3xl font-light">{highlights.maxSpeed}</p>
                        <p className="text-sm text-muted-foreground">Tốc độ tối đa</p>
                    </div>
                )}
                {highlights?.range && (
                     <div>
                        <p className="text-3xl font-light">{highlights.range}</p>
                        <p className="text-sm text-muted-foreground">Quãng đường</p>
                    </div>
                )}
                {highlights?.trunkCapacity && (
                     <div>
                        <p className="text-3xl font-light">{highlights.trunkCapacity}</p>
                        <p className="text-sm text-muted-foreground">Độ rộng cốp</p>
                    </div>
                )}
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="col-span-12 md:col-span-8 my-8 md:my-0"
            >
                <AnimatePresence mode="wait">
                    <motion.div
                        key={selectedImage}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.3 }}
                        className="relative w-full max-w-4xl mx-auto aspect-[4/3]"
                    >
                        {selectedImage ? (
                            <Image
                                src={selectedImage}
                                alt={`${name}${selectedColor ? ` in ${selectedColor.name}` : ''}`}
                                fill
                                priority
                                className="object-contain"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center rounded-lg bg-muted/50">
                                <p className="text-muted-foreground italic">Chọn một màu để xem ảnh</p>
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>
            </motion.div>

            <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="col-span-12 md:col-span-2 flex flex-col items-center md:items-end gap-6"
            >
                {colors && colors.length > 0 && selectedColor && (
                  <ColorSelector 
                    colors={colors}
                    selectedColor={selectedColor}
                    onColorSelect={handleColorSelect}
                  />
                )}
                <Button size="lg" className="px-6 py-6 text-base w-full max-w-[200px]" asChild>
                    <Link href="/test-drive">ĐĂNG KÍ TƯ VẤN</Link>
                </Button>
            </motion.div>
        </div>
      </div>
        
        <ProductFeaturesSection scooter={scooter} />

        <ProductGallerySection images={scooter.galleryImages} />

        <ProductSpecsSection specs={scooter.detailedSpecs} />
        
        <ProductCertificatesSection images={scooter.certificateImages} />
        
        <ConsultationForm scooters={allProducts} />

    </div>
  );
}
