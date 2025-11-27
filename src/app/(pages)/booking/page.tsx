'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { scooters } from '@/lib/data';
import type { Scooter } from '@/lib/types';
import { Step1_VehicleSelection } from '@/components/booking/Step1_VehicleSelection';
import { Step2_CustomerInfo } from '@/components/booking/Step2_CustomerInfo';
import { Step3_Payment } from '@/components/booking/Step3_Payment';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckoutStepper } from '@/components/booking/CheckoutStepper';
import { cn } from '@/lib/utils';
import { Gauge, BatteryCharging, ShoppingBag } from 'lucide-react';

function ScooterSelector({
  currentModel,
  onSelectModel,
}: {
  currentModel: Scooter;
  onSelectModel: (scooter: Scooter) => void;
}) {
  return (
    <div className="w-64 h-full bg-white dark:bg-black shadow-md p-4 flex flex-col space-y-4 overflow-y-auto">
      {scooters.map((scooter) => {
        const image = PlaceHolderImages.find((img) => img.id === scooter.images[0].id);
        const isSelected = scooter.id === currentModel.id;
        return (
          <button
            key={scooter.id}
            onClick={() => onSelectModel(scooter)}
            className={cn(
              'w-full p-2 rounded-lg text-left flex flex-col items-center gap-2 transition-colors',
              isSelected ? ' ' : 'hover:bg-gray-100 dark:hover:bg-gray-800'
            )}
          >
            {image && (
              <div className="w-24 h-24 relative">
                <Image
                  src={image.imageUrl}
                  alt={scooter.name}
                  fill
                  sizes="96px"
                  className="object-contain"
                />
              </div>
            )}
            <p
              className={cn(
                'font-semibold text-sm',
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
  const initialModelSlug = searchParams.get('model') || scooters[0].slug;
  const initialModel =
    scooters.find((s) => s.slug === initialModelSlug) || scooters[0];

  const [currentStep, setCurrentStep] = useState(1);
  const [selectedModel, setSelectedModel] = useState<Scooter>(initialModel);
  const [selectedColor, setSelectedColor] = useState(selectedModel.colors[0]);
  const [customerInfo, setCustomerInfo] = useState(null);

  const mainImage = PlaceHolderImages.find(
    (img) => img.id === selectedModel.images[0].id
  );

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
    setSelectedColor(scooter.colors[0]);
  };

  const renderStepContent = () => {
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
    <div className="min-h-[calc(100vh-80px)] bg-gray-50 dark:bg-gray-900/50 flex">
      <ScooterSelector
        currentModel={selectedModel}
        onSelectModel={handleSelectModel}
      />
      
      {/* Main Content */}
      <div className="flex-grow relative flex flex-col items-center justify-center p-8">
         <div className="absolute inset-0 flex items-center justify-center z-0">
            <h1 className="text-[15vw] font-black text-gray-100 dark:text-gray-800 uppercase leading-none select-none">
                {selectedModel.name}
            </h1>
        </div>

        <div className="relative z-10 w-full max-w-4xl">
            {mainImage && (
            <Image
                src={mainImage.imageUrl}
                alt={`${selectedModel.name} in ${selectedColor.name}`}
                width={1000}
                height={1000}
                priority
                className="object-contain w-full h-auto"
            />
            )}
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-8 text-center mt-12 w-full max-w-4xl">
            <div className="flex flex-col items-center gap-2">
                <p className="text-sm text-muted-foreground">Tốc độ tối đa</p>
                <p className="text-4xl font-light">{selectedModel.specifications.topSpeed}</p>
            </div>
            <div className="flex flex-col items-center gap-2">
                <p className="text-sm text-muted-foreground">Quãng đường đi được 1 lần sạc</p>
                <p className="text-4xl font-light">{selectedModel.specifications.range}</p>
            </div>
            <div className="flex flex-col items-center gap-2">
                <p className="text-sm text-muted-foreground">Độ rộng cốp</p>
                <p className="text-4xl font-light">{selectedModel.specifications.trunkCapacity}</p>
            </div>
        </div>

      </div>

      {/* Right Sidebar */}
      <div className="w-[400px] bg-white dark:bg-black shadow-lg flex flex-col">
        <CheckoutStepper currentStep={currentStep} />
        <div className="flex-grow p-6 overflow-y-auto">
            {renderStepContent()}
        </div>
      </div>
    </div>
  );
}
