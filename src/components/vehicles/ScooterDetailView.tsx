
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { useFirestore } from '@/firebase';
import { collection, query, where, getDocs, limit } from 'firebase/firestore';
import type { Scooter, DetailedSpecs, ScooterColor } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { ConsultationForm } from '@/components/vehicles/ConsultationForm';
import { BestSellerSection } from '@/components/vehicles/BestSellerSection';
import { motion, AnimatePresence } from 'framer-motion';
import { Skeleton } from '@/components/ui/skeleton';
import { ShieldCheck, Droplets, Gem, Settings2, ChevronLeft, ChevronRight } from 'lucide-react';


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
    <div className="flex justify-between items-start py-3 border-b border-gray-100 dark:border-gray-800">
      <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{label}</p>
      <p className="text-sm text-gray-900 dark:text-gray-100 font-bold text-right">{value}</p>
    </div>
  );
};

const ProductSpecsSection = ({ specs }: { specs?: DetailedSpecs }) => {
  if (!specs) return null;

  const allSpecs = [
    { label: 'Màu sắc', value: specs.specColors },
    { label: 'Khối lượng (kg)', value: specs.weight },
    { label: 'Kích thước DxRxC (mm)', value: specs.dimensions },
    { label: 'Khoảng sáng gầm (mm)', value: specs.groundClearance },
    { label: 'Độ cao yên (mm)', value: specs.seatHeight },
    { label: 'Kích thước vành', value: specs.rimSize },
    { label: 'Lốp', value: specs.tires },
    { label: 'Quãng đường đi được/1 lần sạc (km)', value: specs.rangePerCharge },
    { label: 'Động cơ', value: specs.motor },
    { label: 'Bộ điều khiển', value: specs.controller },
    { label: 'Phanh', value: specs.brakes },
    { label: 'Đồng hồ', value: specs.display },
    { label: 'Vận tốc tối đa (km/h)', value: specs.maxSpeed },
    { label: 'Loại sạc', value: specs.charger },
    { label: 'Tiện ích, tính năng đặc biệt', value: specs.features },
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
        <div className="mb-8">
          <h2 className="text-xl font-bold uppercase text-gray-900 dark:text-white">
            Thông số sản phẩm
          </h2>
          <div className="mt-2 w-24 h-1 bg-blue-600 rounded"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16">
            <div>{column1.map(spec => <SpecRow key={spec.label} {...spec} />)}</div>
            <div>{column2.map(spec => <SpecRow key={spec.label} {...spec} />)}</div>
        </div>
        <div className="mt-8 text-xs text-gray-500 dark:text-gray-400 italic space-y-2">
            <p>(*) Lưu ý: Hình ảnh xe mang tính minh họa. Phiên bản thực tế có thể có một số điểm khác biệt.</p>
            <p>Quãng đường đi chuyển có thể thay đổi tùy thuộc vào tốc độ, tải trọng và điều kiện đường xá.</p>
        </div>
      </div>
    </section>
  );
}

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
    <div className="flex flex-col items-center lg:items-start gap-4">
       <div className="w-full flex justify-between items-center">
        <h3 className="text-sm font-semibold text-muted-foreground">{selectedColor.name}</h3>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground">
            <ChevronLeft />
          </Button>
          <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground">
            <ChevronRight />
          </Button>
        </div>
      </div>
      <div className="flex justify-center lg:justify-start items-center gap-3">
        {colors.map((color) => (
          <button
            key={color.name}
            title={color.name}
            onClick={() => onColorSelect(color)}
            className="relative"
            aria-label={`Select ${color.name} color`}
          >
            <div
              className={cn(
                'h-9 w-9 rounded-full transition-all duration-200',
                 // Glossy effect using gradient
                'bg-gradient-to-br from-white/30 to-transparent',
                 // Inner shadow for depth
                'shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)]',
                // Drop shadow for lift
                'shadow-lg'
              )}
              style={{ backgroundColor: color.hex }}
            />
            {selectedColor.name === color.name && (
              <motion.div
                layoutId="activeColorRing"
                className="absolute -inset-1 border-2 border-primary rounded-full"
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};


export function ScooterDetailView({ slug }: { slug: string }) {
  const firestore = useFirestore();
  const [scooter, setScooter] = useState<Scooter | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [selectedColor, setSelectedColor] = useState<ScooterColor | null>(null);
  const [currentImage, setCurrentImage] = useState<string | null>(null);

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
          setScooter(null);
        } else {
          const doc = querySnapshot.docs[0];
          const data = doc.data() as Omit<Scooter, 'id'>;
          const fetchedScooter = { id: doc.id, ...data };
          setScooter(fetchedScooter);

          if (fetchedScooter.colors && fetchedScooter.colors.length > 0) {
            const initialColor = fetchedScooter.colors[0];
            setSelectedColor(initialColor);
            setCurrentImage(initialColor.imageUrl);
          } else if (fetchedScooter.coverImage) {
            setCurrentImage(fetchedScooter.coverImage);
          }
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


  const handleColorSelect = (color: ScooterColor) => {
    setSelectedColor(color);
    setCurrentImage(color.imageUrl);
  };

  if (isLoading) {
    return <DetailPageLoading />;
  }

  if (error) {
    return <div className="text-center py-20 bg-background">Error: {error}</div>
  }

  if (!scooter) {
    notFound();
  }

  const { name, highlights, colors } = scooter;

  return (
    <div className="bg-gray-50 dark:bg-black/80">
        <div className="container mx-auto px-4 py-16 relative overflow-hidden">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="relative flex flex-col items-center justify-center"
            >
                <h1 className="absolute -top-4 md:top-0 text-[20vw] md:text-[15vw] lg:text-[18vw] font-black text-gray-200 dark:text-gray-800 uppercase leading-none select-none tracking-wider z-0">
                    {name}
                </h1>
                
                <div className="relative z-10 grid grid-cols-12 items-center w-full mt-10">
                    {/* LEFT SPECS */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="col-span-12 lg:col-span-2 text-center lg:text-left space-y-8"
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
                        className="col-span-12 lg:col-span-8 flex flex-col items-center"
                    >
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentImage}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="relative w-full"
                            >
                                {currentImage ? (
                                    <Image
                                        src={currentImage}
                                        alt={`${name}${selectedColor ? ` in ${selectedColor.name}` : ''}`}
                                        width={1000}
                                        height={1000}
                                        priority
                                        className="object-contain w-full h-auto z-10"
                                    />
                                ) : (
                                    <div className="w-full h-auto aspect-square bg-gray-200 flex items-center justify-center rounded-lg z-10">
                                        <p className="text-muted-foreground">No image</p>
                                    </div>
                                )}
                            </motion.div>
                        </AnimatePresence>
                         <div className="w-3/4 h-8 bg-black/20 rounded-full blur-2xl -mt-8 z-0" />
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
        
        <ConsultationForm />

        <div className="bg-white dark:bg-black">
            <BestSellerSection />
        </div>
    </div>
  );
}
