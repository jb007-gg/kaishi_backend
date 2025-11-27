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

export default function BookingPage() {
  const searchParams = useSearchParams();
  const initialModelSlug = searchParams.get('model') || scooters[0].slug;
  const initialModel = scooters.find(s => s.slug === initialModelSlug) || scooters[0];

  const [currentStep, setCurrentStep] = useState(1);
  const [selectedModel, setSelectedModel] = useState<Scooter>(initialModel);
  const [selectedColor, setSelectedColor] = useState(selectedModel.colors[0]);
  const [customerInfo, setCustomerInfo] = useState(null);
  
  const mainImage = PlaceHolderImages.find((img) => img.id === selectedModel.image.id);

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
    switch(currentStep) {
      case 1:
        return (
          <Step1_VehicleSelection
            selectedModel={selectedModel}
            onSelectModel={handleSelectModel}
            selectedColor={selectedColor}
            setSelectedColor={setSelectedColor}
            onNext={handleNextFromStep1}
          />
        );
      case 2:
        return (
          <Step2_CustomerInfo
            onNext={handleNextFromStep2}
            onBack={handleBack}
          />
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
        return <Step1_VehicleSelection 
                  selectedModel={selectedModel}
                  onSelectModel={handleSelectModel}
                  selectedColor={selectedColor}
                  setSelectedColor={setSelectedColor}
                  onNext={handleNextFromStep1}
               />;
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
            {/* Left Column: Image & Summary */}
            <div className="hidden lg:flex flex-col bg-white dark:bg-black p-8 justify-center">
                 <div className="w-full max-w-lg mx-auto">
                     <div className="relative aspect-video">
                        {mainImage && (
                        <Image
                            src={mainImage.imageUrl}
                            alt={`${selectedModel.name} in ${selectedColor.name}`}
                            fill
                            priority
                            sizes="50vw"
                            className="object-contain"
                        />
                        )}
                    </div>
                    <div className="mt-8 space-y-4">
                        <h2 className="text-3xl font-bold font-headline">{selectedModel.name}</h2>
                        <div className="flex justify-between items-center text-lg">
                            <span className="text-muted-foreground">Màu sắc</span>
                            <span className="font-semibold">{selectedColor.name}</span>
                        </div>
                        <div className="flex justify-between items-center text-lg">
                            <span className="text-muted-foreground">Giá xe (VAT)</span>
                            <span className="font-bold text-xl">
                                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(selectedModel.price)}
                            </span>
                        </div>
                     </div>
                 </div>
            </div>

            {/* Right Column: Form Steps */}
            <div className="bg-gray-50 dark:bg-gray-800 p-4 sm:p-6 lg:p-8 flex flex-col">
                <div className="w-full max-w-2xl mx-auto flex-grow flex flex-col">
                    <CheckoutStepper currentStep={currentStep} />
                    <div className="bg-white dark:bg-black rounded-b-2xl shadow-lg flex-grow p-6 sm:p-8 lg:p-10">
                         {renderStepContent()}
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}
