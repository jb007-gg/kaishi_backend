'use client';

import { cn } from '@/lib/utils';

const steps = ['Lựa chọn xe', 'Nhập thông tin', 'Thanh toán'];
const chevronWidth = 12; // width of the chevron pointy part in px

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
              'relative flex-1 flex items-center justify-center text-center py-3 font-semibold text-sm transition-all duration-300 whitespace-nowrap',
              {
                'bg-primary text-primary-foreground z-10': isActive,
                'bg-gray-200 text-gray-700': isCompleted,
                'bg-gray-100 text-gray-500': !isActive && !isCompleted,
              }
            )}
            style={{
              paddingLeft: isFirst ? '0.75rem' : `${chevronWidth}px`,
              paddingRight: isLast ? '0.75rem' : `${chevronWidth}px`,
              clipPath: isLast
                ? 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%, 100% 50%)'
                : `polygon(0% 0%, calc(100% - ${chevronWidth}px) 0%, 100% 50%, calc(100% - ${chevronWidth}px) 100%, 0% 100%)`,
              marginLeft: isFirst ? 0 : `-${chevronWidth}px`,
            }}
          >
            <span
              className={cn(
                'relative',
                { 'text-primary-foreground': isActive, 'text-gray-500': !isActive }
              )}
              style={{ zIndex: 2 }}
            >
              {label}
            </span>
             {!isLast && (
              <div
                className="absolute top-0 right-0 h-full w-px bg-white z-20"
                style={{ transform: `translateX(${chevronWidth}px) skewX(-20deg)` }}
              ></div>
            )}
          </div>
        );
      })}
    </div>
  );
}
