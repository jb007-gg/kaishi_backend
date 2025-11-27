'use client';

import { cn } from '@/lib/utils';

interface StepperProps {
  currentStep: number;
}

const steps = ['Lựa chọn xe', 'Nhập thông tin', 'Thanh toán'];

const stepItemClasses =
  "relative flex-1 flex items-center justify-center text-center py-3 font-semibold text-sm transition-all duration-300 whitespace-nowrap";

const completedClasses = "bg-gray-400 text-white";
const activeClasses = "bg-primary text-primary-foreground z-10";
const pendingClasses = "bg-gray-100 text-gray-500";

export function CheckoutStepper({ currentStep }: StepperProps) {
  const chevronWidth = 20; // Width of the arrow part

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
              })}
              style={{
                paddingLeft: isFirst ? '1.5rem' : `${chevronWidth + 1.5 * 4}px`, // 1.5rem for text, extra for the chevron cut-in
                paddingRight: isLast ? '1.5rem' : `${chevronWidth + 1.5 * 4}px`,
                clipPath: isFirst
                  ? `polygon(0% 0%, calc(100% - ${chevronWidth}px) 0%, 100% 50%, calc(100% - ${chevronWidth}px) 100%, 0% 100%)`
                  : isLast
                  ? `polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%, ${chevronWidth}px 50%)`
                  : `polygon(0% 0%, calc(100% - ${chevronWidth}px) 0%, 100% 50%, calc(100% - ${chevronWidth}px) 100%, 0% 100%, ${chevronWidth}px 50%)`,
                marginLeft: isFirst ? 0 : `-${chevronWidth}px`,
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
