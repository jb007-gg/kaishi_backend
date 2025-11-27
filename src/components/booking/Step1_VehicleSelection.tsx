
'use client';

import Image from 'next/image';
import type { Scooter } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { Zap, Gauge, BatteryCharging, Clock } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { scooters } from '@/lib/data';

interface ModelSidebarProps {
  currentModel: Scooter;
  onSelectModel: (scooter: Scooter) => void;
}

function ModelSidebar({ currentModel, onSelectModel }: ModelSidebarProps) {
  return (
    <aside className="hidden lg:block w-64 bg-gray-50 dark:bg-gray-900 p-4 space-y-4">
      <h3 className="text-sm font-bold uppercase text-muted-foreground tracking-wider">Dòng xe</h3>
      <div className="space-y-2">
        {scooters.map((scooter) => {
          const image = PlaceHolderImages.find((img) => img.id === scooter.image.id);
          const isSelected = scooter.id === currentModel.id;
          return (
            <button
              key={scooter.id}
              onClick={() => onSelectModel(scooter)}
              className={cn(
                'w-full p-2 rounded-lg transition-colors text-left flex items-center gap-4',
                isSelected ? 'bg-primary/10' : 'hover:bg-gray-100 dark:hover:bg-gray-800'
              )}
            >
              {image && (
                <div className="w-20 h-20 relative flex-shrink-0">
                  <Image
                    src={image.imageUrl}
                    alt={scooter.name}
                    fill
                    sizes="80px"
                    className="object-contain"
                  />
                </div>
              )}
              <p
                className={cn(
                  'text-sm font-semibold',
                  isSelected ? 'text-primary' : 'text-foreground'
                )}
              >
                {scooter.name}
              </p>
            </button>
          );
        })}
      </div>
    </aside>
  );
}

interface Step1Props {
  selectedModel: Scooter;
  setSelectedModel: (scooter: Scooter) => void;
  selectedColor: { name: string; hex: string };
  setSelectedColor: (color: { name: string; hex: string }) => void;
  onNext: () => void;
}

export function Step1_VehicleSelection({
  selectedModel,
  setSelectedModel,
  selectedColor,
  setSelectedColor,
  onNext,
}: Step1Props) {
  const handleSelectModel = (scooter: Scooter) => {
    setSelectedModel(scooter);
    setSelectedColor(scooter.colors[0]);
  };

  const mainImage = PlaceHolderImages.find((img) => img.id === selectedModel.image.id);

  return (
    <div className="flex flex-col lg:flex-row flex-grow w-full">
      <ModelSidebar currentModel={selectedModel} onSelectModel={handleSelectModel} />

      <main className="flex-1 flex flex-col items-center justify-center p-4 lg:p-12 relative">
         <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none">
            <h1 className="text-[10rem] md:text-[16rem] font-black text-gray-100 dark:text-gray-800 uppercase leading-none opacity-80 select-none">
                {selectedModel.name}
            </h1>
        </div>
        <div className="w-full max-w-4xl z-10">
          <div className="relative aspect-[4/3]">
            {mainImage && (
              <Image
                src={mainImage.imageUrl}
                alt={`${selectedModel.name} in ${selectedColor.name}`}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 50vw"
                className="object-contain"
              />
            )}
          </div>
          <div className="grid grid-cols-3 gap-4 mt-8 text-center max-w-lg mx-auto">
            <div className="flex flex-col items-center gap-1">
              <p className="text-3xl font-bold">{selectedModel.specifications.topSpeed}</p>
              <p className="text-xs text-muted-foreground">Tốc độ tối đa</p>
            </div>
            <div className="flex flex-col items-center gap-1">
              <p className="text-3xl font-bold">{selectedModel.specifications.range}</p>
              <p className="text-xs text-muted-foreground">Quãng đường</p>
            </div>
             <div className="flex flex-col items-center gap-1">
              <p className="text-3xl font-bold">{selectedModel.specifications.trunkCapacity}</p>
              <p className="text-xs text-muted-foreground">Dung tích cốp</p>
            </div>
          </div>
        </div>
      </main>

      <aside className="w-full lg:w-96 bg-card border-l border-border p-6 lg:p-8 flex flex-col">
        <h1 className="text-lg font-bold">Xin mời Quý khách lựa chọn màu xe, dịch vụ (nếu có).</h1>
        <Separator className="my-6" />

        <div className="flex-grow">
          <Tabs defaultValue="exterior" className="w-full">
            <TabsContent value="exterior" className="pt-2">
              <div className="space-y-6">
                <div>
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
                 <TabsList className="grid w-full grid-cols-3 bg-transparent p-0 gap-2">
                    <TabsTrigger value="exterior" className="border data-[state=active]:border-primary data-[state=inactive]:border-gray-200">Ngoại thất</TabsTrigger>
                    <TabsTrigger value="battery" disabled className="border">Pin</TabsTrigger>
                    <TabsTrigger value="service" disabled className="border">Dịch vụ</TabsTrigger>
                </TabsList>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <div className="mt-auto pt-6 space-y-4">
            <Separator />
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
          <Button size="lg" className="w-full text-base h-12 bg-gray-500 hover:bg-gray-600" onClick={onNext}>
            TIẾP THEO
          </Button>
        </div>
      </aside>
    </div>
  );
}
