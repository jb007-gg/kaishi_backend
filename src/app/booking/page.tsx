'use client';

import { useState, useMemo } from 'react';
import { useSearchParams, notFound } from 'next/navigation';
import Image from 'next/image';
import type { Scooter, ScooterColor } from '@/lib/types';
import { Step1_VehicleSelection } from '@/components/booking/Step1_VehicleSelection';
import { Step2_CustomerInfo } from '@/components/booking/Step2_CustomerInfo';
import { Step3_Payment } from '@/components/booking/Step3_Payment';
import { CheckoutStepper } from '@/components/booking/CheckoutStepper';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button }from '@/components/ui/button';
import { PanelLeftOpen, ShoppingCart } from 'lucide-react';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

function ScooterSelector({
  scooters,
  currentModel,
  onSelectModel,
  isLoading,
}: {
  scooters: Scooter[];
  currentModel?: Scooter;
  onSelectModel: (scooter: Scooter) => void;
  isLoading: boolean;
}) {
  if (isLoading) {
    return (
      <div className="w-full h-full bg-white dark:bg-black shadow-md p-4 flex flex-col space-y-4 overflow-y-auto">
        <h3 className="font-bold text-lg">Chọn Model</h3>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4">
            <Skeleton className="w-20 h-20" />
            <Skeleton className="h-6 w-full" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-white dark:bg-black shadow-md p-4 flex flex-col space-y-4 overflow-y-auto">
      <h3 className="font-bold text-lg">Chọn Model</h3>
      {scooters.map((scooter) => {
        const image = scooter.coverImage;
        const isSelected = scooter.id === currentModel?.id;
        return (
          <button
            key={scooter.id}
            onClick={() => onSelectModel(scooter)}
            className={cn(
              'w-full p-2 rounded-lg text-left flex items-center gap-4 transition-colors',
              isSelected ? 'bg-primary/10' : 'hover:bg-gray-100 dark:hover:bg-gray-800'
            )}
          >
            {image && (
              <div className="w-20 h-20 relative flex-shrink-0">
                <Image
                  src={image}
                  alt={scooter.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
            )}
            <p
              className={cn(
                'font-semibold',
                isSelected ? 'text-primary' : 'text-foreground'
              )}
            >
              {scooter.name}
            </p>
          </button>
        );
      })}
    </div>
  );
}


export default function BookingPage() {
  const searchParams = useSearchParams();
  const initialModelSlug = searchParams.get('model');
  
  const firestore = useFirestore();
  const productsCollectionRef = useMemoFirebase(() => collection(firestore, 'products'), [firestore]);
  const productsQuery = useMemoFirebase(() => query(productsCollectionRef, orderBy('name')), [productsCollectionRef]);
  const { data: allScooters, isLoading: isLoadingScooters } = useCollection<Scooter>(productsQuery);

  const initialModel = useMemo(() => {
    if (!allScooters) return undefined;
    return initialModelSlug 
      ? allScooters.find((s) => s.slug === initialModelSlug) 
      : allScooters[0];
  }, [allScooters, initialModelSlug]);

  const [currentStep, setCurrentStep] = useState(1);
  const [selectedModel, setSelectedModel] = useState<Scooter | undefined>(initialModel);
  const [selectedColor, setSelectedColor] = useState<ScooterColor | undefined>(initialModel?.colors?.[0]);
  const [customerInfo, setCustomerInfo] = useState(null);

  // Effect to update selected model when initialModel is resolved
  useMemo(() => {
    if (initialModel && !selectedModel) {
      setSelectedModel(initialModel);
      setSelectedColor(initialModel.colors?.[0]);
    }
  }, [initialModel, selectedModel]);


  if (isLoadingScooters) {
      return (
        <div className="min-h-screen flex items-center justify-center">
            <Skeleton className="h-[80vh] w-[90vw]" />
        </div>
      )
  }

  if (!selectedModel) {
      // This could happen if the slug is invalid or data is not found
      return <div className="min-h-screen flex items-center justify-center"><p>Không tìm thấy sản phẩm</p></div>
  }

  const mainImage = selectedModel.coverImage;

  const handleNextFromStep1 = () => {
    setCurrentStep(2);
  };

  const handleNextFromStep2 = (data: any) => {
    setCustomerInfo(data);
    setCurrentStep(3);
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  const handleSelectModel = (scooter: Scooter) => {
    setSelectedModel(scooter);
    setSelectedColor(scooter.colors?.[0]);
  };
  
  const renderStepContent = () => {
    if (!selectedModel || !selectedColor) return null;
    switch (currentStep) {
      case 1:
        return (
          <Step1_VehicleSelection
            selectedModel={selectedModel}
            selectedColor={selectedColor}
            setSelectedColor={setSelectedColor}
            onNext={handleNextFromStep1}
          />
        );
      case 2:
        return (
          <Step2_CustomerInfo onNext={handleNextFromStep2} onBack={handleBack} />
        );
      case 3:
        if (!customerInfo) {
          // Fallback, should not happen in normal flow
          setCurrentStep(2);
          return null;
        }
        return (
          <Step3_Payment
            selectedModel={selectedModel}
            selectedColor={selectedColor}
            customerInfo={customerInfo}
            onBack={handleBack}
          />
        );
      default:
        return (
          <Step1_VehicleSelection
            selectedModel={selectedModel}
            selectedColor={selectedColor}
            setSelectedColor={setSelectedColor}
            onNext={handleNextFromStep1}
          />
        );
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-gray-50 dark:bg-gray-900/50 flex flex-col lg:flex-row">
      {/* Desktop Scooter Selector */}
      <div className="hidden lg:block lg:w-64 h-auto flex-shrink-0">
        <ScooterSelector
          scooters={allScooters || []}
          currentModel={selectedModel}
          onSelectModel={handleSelectModel}
          isLoading={isLoadingScooters}
        />
      </div>

      {/* Main Content */}
      <div className="flex-grow relative flex flex-col items-center justify-center p-4 md:p-8">
         <div className="absolute inset-0 flex items-center justify-center z-0">
            <h1 className="text-[20vw] sm:text-[15vw] font-black text-gray-100 dark:text-gray-800 uppercase leading-none select-none">
                {selectedModel.name}
            </h1>
        </div>

        <div className="relative z-10 w-full max-w-sm md:max-w-xl lg:max-w-4xl">
            {mainImage && (
            <Image
                src={mainImage}
                alt={`${selectedModel.name}${selectedColor ? ` in ${selectedColor.name}`:''}`}
                width={1000}
                height={1000}
                priority
                className="object-cover w-full h-auto"
            />
            )}
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-4 md:gap-8 text-center mt-8 md:mt-12 w-full max-w-sm md:max-w-4xl">
            <div className="flex flex-col items-center gap-1">
                <p className="text-xs md:text-sm text-muted-foreground">Tốc độ tối đa</p>
                <p className="text-2xl md:text-4xl font-light">{selectedModel.highlights?.maxSpeed}</p>
            </div>
            <div className="flex flex-col items-center gap-1">
                <p className="text-xs md:text-sm text-muted-foreground">Quãng đường</p>
                <p className="text-2xl md:text-4xl font-light">{selectedModel.highlights?.range}</p>
            </div>
            <div className="flex flex-col items-center gap-1">
                <p className="text-xs md:text-sm text-muted-foreground">Độ rộng cốp</p>
                <p className="text-2xl md:text-4xl font-light">{selectedModel.highlights?.trunkCapacity}</p>
            </div>
        </div>
      </div>

      {/* Mobile Header for Drawers */}
      <div className="lg:hidden sticky bottom-0 z-40 bg-background/80 backdrop-blur-sm border-t p-2 flex justify-between items-center">
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="outline"><PanelLeftOpen className="mr-2"/> Model</Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] p-0">
                <ScooterSelector 
                    scooters={allScooters || []}
                    currentModel={selectedModel} 
                    onSelectModel={handleSelectModel}
                    isLoading={isLoadingScooters}
                />
            </SheetContent>
        </Sheet>
        <Sheet>
            <SheetTrigger asChild>
                <Button><ShoppingCart className="mr-2"/> Giỏ hàng</Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:w-[450px] p-0 flex flex-col">
                <SheetHeader className="p-4 border-b">
                    <SheetTitle>Đặt xe</SheetTitle>
                </SheetHeader>
                <CheckoutStepper currentStep={currentStep} />
                <div className="flex-grow p-6 overflow-y-auto">
                    {renderStepContent()}
                </div>
            </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Right Sidebar */}
      <div className="w-full max-w-md lg:w-[400px] bg-white dark:bg-black shadow-lg flex-col hidden lg:flex flex-shrink-0">
        <CheckoutStepper currentStep={currentStep} />
        <div className="flex-grow p-6 overflow-y-auto">
            {renderStepContent()}
        </div>
      </div>
    </div>
  );
}
