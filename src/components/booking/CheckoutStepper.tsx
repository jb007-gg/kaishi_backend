'use client';

import { cn } from '@/lib/utils';

const steps = ['Lựa chọn xe', 'Nhập thông tin', 'Thanh toán'];
const chevronWidth = 20; // width of the chevron pointy part in px

export function CheckoutStepper({ currentStep }: { currentStep: number }) {
  return (
    <div className="w-full flex">
      {steps.map((label, index) => {
        const stepNumber = index + 1;
        const isActive = stepNumber === currentStep;
        const isCompleted = stepNumber < currentStep;
        const isFirst = index === 0;
        const isLast = index === steps.length - 1;

        return (
          <div
            key={label}
            className={cn(
              'relative flex-1 flex items-center justify-center text-center py-4 font-semibold text-sm transition-all duration-300',
              {
                'bg-primary text-primary-foreground z-10': isActive,
                'bg-gray-200 text-gray-700': isCompleted,
                'bg-gray-100 text-gray-500': !isActive && !isCompleted,
              }
            )}
            style={{
              paddingLeft: isFirst ? '1rem' : `${chevronWidth}px`,
              paddingRight: isLast ? '1rem' : `${chevronWidth}px`,
              clipPath: isLast
                ? 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)'
                : `polygon(0% 0%, calc(100% - ${chevronWidth}px) 0%, 100% 50%, calc(100% - ${chevronWidth}px) 100%, 0% 100%)`,
              marginLeft: isFirst ? 0 : `2px`,
            }}
          >
            <span className="whitespace-nowrap">{label}</span>
          </div>
        );
      })}
    </div>
  );
}
