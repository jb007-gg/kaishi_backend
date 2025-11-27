
'use client';

import { cn } from '@/lib/utils';

interface StepperProps {
  currentStep: number;
}

const steps = ['1. Lựa chọn xe', '2. Nhập thông tin', '3. Thanh toán'];

export function CheckoutStepper({ currentStep }: StepperProps) {
  return (
    <div className="flex w-full justify-center">
      <div className="flex items-center">
        {steps.map((label, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isActive = stepNumber === currentStep;

          return (
            <div
              key={label}
              className={cn(
                'relative flex h-10 items-center justify-center px-6 text-sm font-semibold transition-colors duration-300',
                {
                  'bg-primary text-primary-foreground': isActive,
                  'bg-slate-500 text-white': isCompleted,
                  'bg-gray-200 text-gray-600 dark:bg-gray-800 dark:text-gray-400': !isActive && !isCompleted,
                }
              )}
              style={{ clipPath: 'polygon(0 0, calc(100% - 15px) 0, 100% 50%, calc(100% - 15px) 100%, 0 100%, 15px 50%)'}}
            >
              <span className="relative z-10 ml-2">{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
