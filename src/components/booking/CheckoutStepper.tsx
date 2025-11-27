'use client';

import { cn } from '@/lib/utils';

interface StepperProps {
  currentStep: number;
}

const steps = ['Lựa chọn xe', 'Nhập thông tin', 'Thanh toán'];

export function CheckoutStepper({ currentStep }: StepperProps) {
  return (
    <div className="w-full flex justify-center mb-6">
      <div className="flex items-center">
        {steps.map((label, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isActive = stepNumber === currentStep;

          return (
            <div
              key={label}
              className={cn(
                'relative flex items-center justify-center h-10 px-6 text-sm font-semibold whitespace-nowrap',
                {
                  'bg-primary text-primary-foreground': isActive,
                  'bg-slate-500 text-white': isCompleted,
                  'bg-gray-200 text-gray-600 dark:bg-gray-800 dark:text-gray-400': !isActive && !isCompleted,
                }
              )}
              style={{
                clipPath: 'polygon(0% 0%, calc(100% - 15px) 0%, 100% 50%, calc(100% - 15px) 100%, 0% 100%, 15px 50%)',
                marginLeft: index > 0 ? '-15px' : '0',
                paddingLeft: '30px',
                paddingRight: '20px',
              }}
            >
              {label}
            </div>
          );
        })}
      </div>
    </div>
  );
}
