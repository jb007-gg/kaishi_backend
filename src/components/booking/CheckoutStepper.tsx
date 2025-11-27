'use client';

import { cn } from '@/lib/utils';

interface StepperProps {
  currentStep: number;
}

const steps = ['Lựa chọn xe', 'Nhập thông tin', 'Thanh toán'];

const stepItemClasses =
  "relative flex items-center justify-center text-center py-3 font-semibold text-sm transition-all duration-300 whitespace-nowrap";

const completedClasses = "bg-gray-200 text-gray-600";
const activeClasses = "bg-primary text-primary-foreground z-10";
const pendingClasses = "bg-gray-100 text-gray-500";
const chevronWidth = 10; // width of the chevron pointy part

export function CheckoutStepper({ currentStep }: StepperProps) {

  return (
    <div className="w-full flex justify-center mb-8">
      <div className="grid grid-cols-3 w-full">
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
                paddingLeft: isFirst ? '0.75rem' : `${chevronWidth + 8}px`,
                paddingRight: isLast ? '0.75rem' : `${chevronWidth + 8}px`,
                clipPath: isFirst
                  ? `polygon(0% 0%, calc(100% - ${chevronWidth}px) 0%, 100% 50%, calc(100% - ${chevronWidth}px) 100%, 0% 100%)`
                  : isLast
                  ? `polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%, ${chevronWidth}px 50%)`
                  : `polygon(0% 0%, calc(100% - ${chevronWidth}px) 0%, 100% 50%, calc(100% - ${chevronWidth}px) 100%, 0% 100%, ${chevronWidth}px 50%)`,
                marginLeft: isFirst ? 0 : `-${chevronWidth}px`,
                gridColumn: `${index + 1} / span 1`,
              }}
            >
              <span className="truncate px-2">{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
