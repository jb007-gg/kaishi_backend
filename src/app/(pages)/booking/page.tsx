
'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { scooters } from '@/lib/data';
import type { Scooter } from '@/lib/types';
import { Step1_VehicleSelection } from '@/components/booking/Step1_VehicleSelection';
import { Step2_CustomerInfo } from '@/components/booking/Step2_CustomerInfo';
import { Step3_Payment } from '@/components/booking/Step3_Payment';

export default function BookingPage() {
  const searchParams = useSearchParams();
  const initialModelSlug = searchParams.get('model') || scooters[0].slug;
  const initialModel = scooters.find(s => s.slug === initialModelSlug) || scooters[0];

  const [currentStep, setCurrentStep] = useState(1);
  const [selectedModel, setSelectedModel] = useState<Scooter>(initialModel);
  const [selectedColor, setSelectedColor] = useState(selectedModel.colors[0]);
  const [customerInfo, setCustomerInfo] = useState(null);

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
  
  const renderStep = () => {
    switch(currentStep) {
      case 1:
        return (
          <Step1_VehicleSelection
            currentStep={currentStep}
            selectedModel={selectedModel}
            setSelectedModel={setSelectedModel}
            selectedColor={selectedColor}
            setSelectedColor={setSelectedColor}
            onNext={handleNextFromStep1}
          />
        );
      case 2:
        return (
          <Step2_CustomerInfo
            selectedModel={selectedModel}
            selectedColor={selectedColor}
            onNext={handleNextFromStep2}
            onBack={handleBack}
            currentStep={currentStep}
          />
        );
      case 3:
        if (!customerInfo) {
            // Should not happen, but as a fallback
            setCurrentStep(2);
            return null;
        }
        return (
          <Step3_Payment
            selectedModel={selectedModel}
            selectedColor={selectedColor}
            customerInfo={customerInfo}
            onBack={handleBack}
            currentStep={currentStep}
          />
        );
      default:
        return <Step1_VehicleSelection 
                  currentStep={currentStep}
                  selectedModel={selectedModel}
                  setSelectedModel={setSelectedModel}
                  selectedColor={selectedColor}
                  setSelectedColor={setSelectedColor}
                  onNext={handleNextFromStep1}
               />;
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="flex-grow flex">
        {renderStep()}
      </div>
    </div>
  );
}
