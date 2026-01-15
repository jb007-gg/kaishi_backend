
'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import { notFound, useParams } from 'next/navigation';
import type { Scooter, DetailedSpecs, ScooterColor } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { ConsultationForm } from '@/components/vehicles/ConsultationForm';
import { BestSellerSection } from '@/components/vehicles/BestSellerSection';
import { motion, AnimatePresence } from 'framer-motion';
import { Skeleton } from '@/components/ui/skeleton';
import { ShieldCheck, Droplets, Gem, Settings2 } from 'lucide-react';
import { scooters } from '@/lib/data';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';


const FeatureItem = ({ icon: Icon, title, description, className }: { icon: React.ElementType, title: string, description: string, className?: string }) => (
  <div className={cn("flex items-start gap-4", className)}>
    <div className="flex-shrink-0">
      <div className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
        <Icon className="w-6 h-6 text-primary" />
      </div>
    </div>
    <div>
      <h3 className="font-bold text-base uppercase">{title}</h3>
      <p className="text-sm text-muted-foreground mt-1">{description}</p>
    </div>
  </div>
);

const ProductFeaturesSection = ({ scooter }: { scooter: Scooter }) => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Left Features */}
          <div className="space-y-12 order-2 lg:order-1">
            <FeatureItem 
              icon={ShieldCheck}
              title="An toàn"
              description="Hệ thống phanh với phanh đĩa trước & phanh cơ sau giúp đảm bảo an toàn trên hành trình di chuyển."
            />
             <FeatureItem 
              icon={Settings2}
              title="Hệ thống giảm xóc"
              description="Hệ thống giảm chấn thủy lực cho phép người dùng di chuyển êm ái trên nhiều dạng địa hình."
            />
          </div>

          {/* Center Image */}
          <div className="order-1 lg:order-2">
            {scooter.coverImage && (
                 <Image
                    src={scooter.coverImage}
                    alt={scooter.name}
                    width={800}
                    height={800}
                    className="object-contain w-full h-auto"
                />
            )}
          </div>
          
          {/* Right Features */}
          <div className="space-y-12 order-3">
             <FeatureItem 
              icon={Gem}
              title="Màu sắc thời thượng"
              description="Phiên bản màu mới Xanh Oliu mang đến trải nghiệm đa phong cách cho khách hàng."
              className="lg:text-right lg:flex-row-reverse"
            />
             <FeatureItem 
              icon={Droplets}
              title="Chống nước"
              description="Tiêu chuẩn chống nước IP67. Động cơ có khả năng chống nước vượt trội ở mức nước ngập sâu 0,5m trong thời gian 30 Phút."
               className="lg:text-right lg:flex-row-reverse"
            />
          </div>

        </div>
      </div>
    </section>
  )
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

const ProductSpecsSection = ({ specs }: { specs?: DetailedSpecs }) => {
  if (!specs) return null;

  const allSpecs = [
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
  ].filter(spec => spec.value);

  if (allSpecs.length === 0) {
    return null;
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
  if (!images || images.length === 0) return null;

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
        <div className="bg-gray-50 dark:bg-gray-900/50">
            <div className="container mx-auto px-4 py-16 relative">
                 <div className="relative flex flex-col items-center justify-center">
                    <div className="absolute inset-x-0 top-0 flex items-center justify-center z-0 pointer-events-none">
                       <Skeleton className="h-[20vw] w-4/5" />
                    </div>
                     <div className="relative z-10 grid grid-cols-12 items-center w-full mt-10">
                        <div className="col-span-2 text-left space-y-8">
                           <Skeleton className="h-16 w-32" />
                           <Skeleton className="h-16 w-32" />
                           <Skeleton className="h-16 w-32" />
                        </div>
                        <div className="col-span-8">
                            <Skeleton className="w-full aspect-square" />
                        </div>
                         <div className="col-span-2 flex flex-col items-end gap-6">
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
    <div className="flex flex-col items-center lg:items-start gap-3">
      <h3 className="text-sm font-semibold text-muted-foreground">{selectedColor.name}</h3>
      <div className="flex justify-center lg:justify-start items-center gap-2">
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
                    'relative h-8 w-8 rounded-full transition-all duration-200 focus:outline-none',
                    'shadow-[inset_0_2px_4px_rgba(0,0,0,0.25),_0_2px_4px_rgba(0,0,0,0.2)]',
                )}
                style={{ backgroundColor: color.hex }}
                aria-label={`Select ${color.name} color`}
            />
          </div>
        ))}
      </div>
    </div>
  );
};


export function ScooterDetailView({ productId }: { productId: string }) {
  const firestore = useFirestore();
  const productRef = useMemoFirebase(
    () => (firestore && productId ? doc(firestore, 'products', productId) : null),
    [firestore, productId]
  );
  
  const { data: scooter, isLoading, error } = useDoc<Scooter>(productRef);

  const [selectedColor, setSelectedColor] = useState<ScooterColor | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    if (scooter) {
      const initialColor = scooter.colors?.[0];
      if (initialColor && !selectedColor) {
        setSelectedColor(initialColor);
      }
      
      if (!selectedImage) {
        const firstGalleryImage = scooter.galleryImages?.[0] ?? scooter.coverImage;
        setSelectedImage(firstGalleryImage ?? null);
      }
    }
  }, [scooter, selectedColor, selectedImage]);

  const gallery = useMemo(() => {
    if (!scooter) return [];
    const imageSet = new Set<string>();
    (scooter.galleryImages || []).forEach(img => imageSet.add(img));
    return Array.from(imageSet);
  }, [scooter]);

  const handleColorSelect = (color: ScooterColor) => {
    setSelectedColor(color);
    if(color.imageUrl && gallery.includes(color.imageUrl)) {
        setSelectedImage(color.imageUrl);
    }
  };

  if (isLoading) {
    return <DetailPageLoading />;
  }
  
  if (error) {
      return <div className="text-center py-20">Lỗi khi tải dữ liệu sản phẩm. Vui lòng thử lại.</div>;
  }

  if (!scooter) {
    return notFound();
  }

  const { name, highlights, colors } = scooter;

  return (
    <div className="bg-gray-50 dark:bg-black">
      <div className="container mx-auto px-4 py-16 relative">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative flex flex-col items-center justify-center"
        >
            <h1 className="absolute -top-4 md:top-0 text-[20vw] md:text-[15vw] lg:text-[18vw] font-black text-gray-800/5 dark:text-gray-200/5 uppercase leading-none select-none tracking-wider z-0">
                {name}
            </h1>
            
             <div className="relative z-10 grid grid-cols-12 items-center w-full mt-10">
                {/* LEFT SPECS */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="col-span-12 lg:col-span-2 text-center lg:text-right space-y-8"
                >
                    {highlights?.maxSpeed && (
                        <div>
                            <p className="text-3xl md:text-4xl font-light">{highlights.maxSpeed}</p>
                            <p className="text-xs md:text-sm text-muted-foreground mt-1">Tốc độ tối đa</p>
                        </div>
                    )}
                    {highlights?.range && (
                        <div>
                            <p className="text-3xl md:text-4xl font-light">{highlights.range}</p>
                            <p className="text-xs md:text-sm text-muted-foreground mt-1">Quãng đường</p>
                        </div>
                    )}
                    {highlights?.trunkCapacity && (
                        <div>
                            <p className="text-3xl md:text-4xl font-light">{highlights.trunkCapacity}</p>
                            <p className="text-xs md:text-sm text-muted-foreground mt-1">Độ rộng cốp</p>
                        </div>
                    )}
                </motion.div>

                {/* CENTER IMAGE */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="col-span-12 lg:col-span-8 flex flex-col items-center order-first lg:order-none"
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={selectedImage}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                            className="relative w-full aspect-square"
                        >
                            {selectedImage ? (
                                <Image
                                    src={selectedImage}
                                    alt={`${name}${selectedColor ? ` in ${selectedColor.name}` : ''}`}
                                    fill
                                    priority
                                    className="object-contain w-full h-auto z-10"
                                />
                            ) : (
                                <div className="w-full h-full bg-gray-200 flex items-center justify-center rounded-lg z-10">
                                    <p className="text-muted-foreground">No image</p>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                    <div className="w-3/4 h-8 bg-black/20 rounded-full blur-2xl mt-4 z-0" />
                    
                    {/* Gallery Thumbnails */}
                    {gallery.length > 1 && (
                      <div className="flex gap-4 mt-8 flex-wrap justify-center">
                          {gallery.map(imgUrl => (
                              <button key={imgUrl} onClick={() => setSelectedImage(imgUrl)} className={cn("w-16 h-16 rounded-md overflow-hidden border-2 transition-all", selectedImage === imgUrl ? "border-primary" : "border-transparent hover:border-gray-300")}>
                                  <Image src={imgUrl} alt="gallery thumbnail" width={64} height={64} className="object-cover w-full h-full" />
                              </button>
                          ))}
                      </div>
                    )}
                </motion.div>

                {/* RIGHT INTERACTION */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="col-span-12 lg:col-span-2 flex flex-col items-center lg:items-start gap-8 mt-8 lg:mt-0"
                >
                   {colors && colors.length > 0 && selectedColor && (
                      <ColorSelector 
                        colors={colors}
                        selectedColor={selectedColor}
                        onColorSelect={handleColorSelect}
                      />
                    )}
                    <Button size="lg" className="px-8 py-6 text-base" asChild>
                        <Link href={`/booking?model=${scooter.slug}`}>ĐẶT CỌC NGAY</Link>
                    </Button>
                </motion.div>
            </div>
        </motion.div>
      </div>
        
        <ProductFeaturesSection scooter={scooter} />

        {scooter.detailedSpecs && <ProductSpecsSection specs={scooter.detailedSpecs} />}
        
        <ProductCertificatesSection images={scooter.certificateImages} />
        
        <ConsultationForm scooters={scooters} />

        <div className="bg-white dark:bg-black">
            <BestSellerSection />
        </div>
    </div>
  );
}
