'use client';

import { cn } from '@/lib/utils';

interface StepperProps {
  currentStep: number;
}

const steps = ['Lựa chọn xe', 'Nhập thông tin', 'Thanh toán'];

export function CheckoutStepper({ currentStep }: StepperProps) {
  return (
    <div className="w-full flex justify-center mb-8">
      <div className="w-full flex items-center justify-between rounded-full bg-gray-100 dark:bg-gray-800 p-1">
        {steps.map((label, index) => {
          const stepNumber = index + 1;
          const isActive = stepNumber === currentStep;

          return (
            <div
              key={label}
              className={cn(
                'flex-1 text-center py-2 px-4 rounded-full text-sm font-semibold transition-all duration-300',
                {
                  'bg-primary text-primary-foreground shadow-md': isActive,
                  'text-muted-foreground': !isActive,
                }
              )}
            >
              {label}
            </div>
          );
        })}
      </div>
    </div>
  );
}
