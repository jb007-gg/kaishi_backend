
'use client';

import { cn } from '@/lib/utils';

interface StepperProps {
  currentStep: number;
}

const steps = ['1. Lựa chọn xe', '2. Nhập thông tin', '3. Thanh toán'];

const ChevronRight = () => (
  <div
    className="absolute -right-[14px] top-0 h-full w-[15px] bg-inherit"
    style={{
      clipPath: 'polygon(0 0, 100% 50%, 0 100%)',
    }}
  />
);

const ChevronLeft = () => (
  <div
    className="absolute -left-px top-0 h-full w-[15px] bg-background"
    style={{
      clipPath: 'polygon(100% 0, 0 50%, 100% 100%)',
    }}
  />
);

export function CheckoutStepper({ currentStep }: StepperProps) {
  return (
    <div className="flex w-full justify-center bg-gray-50 dark:bg-gray-900 py-4 mb-4 lg:mb-8 border-b border-border">
      <div className="flex items-center">
        {steps.map((label, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isActive = stepNumber === currentStep;
          const isPending = stepNumber > currentStep;

          return (
            <div
              key={label}
              className={cn(
                'relative flex h-11 items-center justify-center px-8 text-sm font-semibold transition-colors duration-300',
                {
                  'bg-primary text-primary-foreground': isActive,
                  'bg-gray-700 text-white': isCompleted,
                  'bg-gray-200 text-gray-500 dark:bg-gray-800 dark:text-gray-400': isPending,
                }
              )}
            >
              {stepNumber > 1 && (
                <div
                    className={cn(
                        "absolute -left-px top-0 h-full w-[15px] z-0",
                        isCompleted || isActive ? "bg-gray-700" : "bg-gray-200 dark:bg-gray-800"
                    )}
                    style={{
                        clipPath: 'polygon(100% 0, 0 50%, 100% 100%)',
                        transform: 'translateX(-100%)'
                    }}
                 />
              )}

              <span className="relative z-10">{label}</span>
              
              {stepNumber < steps.length && (
                 <div
                    className={cn(
                        "absolute -right-px top-0 h-full w-[15px] z-10",
                        isActive ? "bg-primary" : "bg-inherit"
                    )}
                    style={{
                        clipPath: 'polygon(0 0, 100% 50%, 0 100%)',
                    }}
                 />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
