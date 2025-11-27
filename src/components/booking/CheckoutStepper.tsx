'use client';

import { cn } from '@/lib/utils';

interface StepperProps {
  currentStep: number;
}

const steps = ['Lựa chọn xe', 'Nhập thông tin', 'Thanh toán'];

const stepItemClasses =
  "relative flex-1 flex items-center justify-center text-center py-3 px-6 font-semibold text-sm transition-all duration-300 whitespace-nowrap";

const completedClasses = "bg-gray-400 text-white";
const activeClasses = "bg-primary text-primary-foreground z-10";
const pendingClasses = "bg-gray-100 text-gray-500";

export function CheckoutStepper({ currentStep }: StepperProps) {
  return (
    <div className="w-full flex justify-center mb-8">
      <div className="flex w-full">
        {steps.map((label, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isActive = stepNumber === currentStep;
          const isFirst = index === 0;
          const isLast = index === steps.length - 1;

          return (
            <div
              key={label}
              className={cn(stepItemClasses, {
                [completedClasses]: isCompleted,
                [activeClasses]: isActive,
                [pendingClasses]: !isCompleted && !isActive,
                'rounded-l-lg': isFirst,
                'rounded-r-lg': isLast,
              })}
              style={{
                clipPath: isLast
                  ? undefined
                  : 'polygon(0% 0%, 100% 0%, calc(100% - 20px) 50%, 100% 100%, 0% 100%)',
                marginLeft: isFirst ? '0' : '-20px',
              }}
            >
              <div className={cn({ 'pr-5': !isLast })}>
                {label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
