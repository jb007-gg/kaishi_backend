'use client';

import type { Scooter } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Step1Props {
  selectedModel: Scooter;
  selectedColor: { name: string; hex: string };
  setSelectedColor: (color: { name: string; hex: string }) => void;
  onNext: () => void;
}

export function Step1_VehicleSelection({
  selectedModel,
  selectedColor,
  setSelectedColor,
  onNext,
}: Step1Props) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex-grow space-y-8">
        <p className="text-sm text-muted-foreground">
          Xin mời Quý khách lựa chọn màu xe, dịch vụ (nếu có).
        </p>

        <div className="space-y-4">
          <div className="flex justify-between items-baseline">
            <h3 className="text-base font-semibold">Chọn màu xe</h3>
          </div>
          <div className="flex flex-wrap gap-4 mt-2">
            {selectedModel.colors.map((color) => (
              <button
                key={color.name}
                title={color.name}
                onClick={() => setSelectedColor(color)}
                className={cn(
                  'h-10 w-10 rounded-sm border-2 transition-all',
                  selectedColor.name === color.name
                    ? 'border-primary ring-2 ring-primary/50 ring-offset-2 ring-offset-background'
                    : 'border-gray-300 hover:border-gray-400'
                )}
                style={{ backgroundColor: color.hex, clipPath: 'polygon(0 0, 100% 0, 100% 75%, 50% 100%, 0 75%)' }}
                aria-label={`Select ${color.name} color`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t">
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <p className="text-muted-foreground">Giá xe</p>
                <p className="font-semibold text-base">
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(selectedModel.price)}
                </p>
            </div>
            <p className="text-xs text-muted-foreground text-right -mt-3">Giá xe đã bao gồm thuế VAT.</p>
            <div className="flex justify-between items-center">
                <p className="text-muted-foreground font-semibold">Số tiền cọc</p>
                <p className="font-semibold">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(2000000)}</p>
            </div>
        </div>
        <Button size="lg" className="w-full text-base h-12 mt-6 bg-gray-600 hover:bg-gray-700 text-white" onClick={onNext}>
          TIẾP THEO
        </Button>
      </div>
    </div>
  );
}
