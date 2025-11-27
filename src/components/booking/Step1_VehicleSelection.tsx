'use client';

import Image from 'next/image';
import type { Scooter } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { scooters } from '@/lib/data';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ModelSidebarProps {
  currentModel: Scooter;
  onSelectModel: (scooter: Scooter) => void;
}

function ModelSelector({ currentModel, onSelectModel }: ModelSidebarProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-bold uppercase text-muted-foreground tracking-wider">Dòng xe</h3>
      <ScrollArea className="h-48 pr-4">
        <div className="space-y-2">
          {scooters.map((scooter) => {
            const image = PlaceHolderImages.find((img) => img.id === scooter.image.id);
            const isSelected = scooter.id === currentModel.id;
            return (
              <button
                key={scooter.id}
                onClick={() => onSelectModel(scooter)}
                className={cn(
                  'w-full p-2 rounded-lg transition-colors text-left flex items-center gap-4 border',
                  isSelected
                    ? 'bg-primary/5 border-primary'
                    : 'border-transparent hover:bg-gray-100 dark:hover:bg-gray-800'
                )}
              >
                {image && (
                  <div className="w-16 h-16 relative flex-shrink-0 bg-gray-100 rounded-md">
                    <Image
                      src={image.imageUrl}
                      alt={scooter.name}
                      fill
                      sizes="64px"
                      className="object-contain p-1"
                    />
                  </div>
                )}
                <div className="flex-grow">
                  <p className={cn('font-semibold', isSelected ? 'text-primary' : 'text-foreground')}>
                    {scooter.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(scooter.price)}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
}

interface Step1Props {
  selectedModel: Scooter;
  onSelectModel: (scooter: Scooter) => void;
  selectedColor: { name: string; hex: string };
  setSelectedColor: (color: { name: string; hex: string }) => void;
  onNext: () => void;
}

export function Step1_VehicleSelection({
  selectedModel,
  onSelectModel,
  selectedColor,
  setSelectedColor,
  onNext,
}: Step1Props) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex-grow space-y-8">
        <ModelSelector currentModel={selectedModel} onSelectModel={onSelectModel} />

        <div className="space-y-4">
          <div className="flex justify-between items-baseline">
            <h3 className="text-base font-semibold">Chọn màu xe</h3>
            <p className="text-sm text-muted-foreground">{selectedColor.name}</p>
          </div>
          <div className="flex flex-wrap gap-4 mt-4">
            {selectedModel.colors.map((color) => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(color)}
                className={cn(
                  'h-12 w-12 rounded-md border-2 transition-all',
                  selectedColor.name === color.name
                    ? 'border-primary ring-2 ring-primary/50 ring-offset-2 ring-offset-background'
                    : 'border-gray-300 hover:border-gray-400'
                )}
                style={{ backgroundColor: color.hex }}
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
                <p className="font-bold text-lg">
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(selectedModel.price)}
                </p>
            </div>
            <p className="text-xs text-muted-foreground text-right -mt-3">Giá xe đã bao gồm thuế VAT.</p>
            <div className="flex justify-between items-center">
                <p className="text-muted-foreground">Số tiền cọc</p>
                <p className="font-semibold">2.000.000 VNĐ</p>
            </div>
        </div>
        <Button size="lg" className="w-full text-base h-12 mt-6 bg-primary hover:bg-primary/90" onClick={onNext}>
          TIẾP THEO
        </Button>
      </div>
    </div>
  );
}
