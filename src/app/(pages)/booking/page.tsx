
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { scooters } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Scooter } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { Zap, Gauge, BatteryCharging, Clock } from 'lucide-react';
import { useSearchParams } from 'next/navigation';

function ModelSidebar({
  currentModel,
  onSelectModel,
}: {
  currentModel: Scooter;
  onSelectModel: (scooter: Scooter) => void;
}) {
  return (
    <aside className="hidden lg:block w-32 bg-gray-50 dark:bg-gray-900 p-4 space-y-4">
      <h3 className="text-xs font-bold uppercase text-muted-foreground tracking-wider">Dòng xe</h3>
      <div className="space-y-2">
        {scooters.map((scooter) => {
          const image = PlaceHolderImages.find((img) => img.id === scooter.image.id);
          const isSelected = scooter.id === currentModel.id;
          return (
            <button
              key={scooter.id}
              onClick={() => onSelectModel(scooter)}
              className={cn(
                'w-full p-2 rounded-lg transition-colors text-left',
                isSelected ? 'bg-primary/10' : 'hover:bg-gray-100 dark:hover:bg-gray-800'
              )}
            >
              {image && (
                <div className="aspect-square relative">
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
                  'text-xs font-semibold mt-1 text-center',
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

export default function BookingPage() {
  const searchParams = useSearchParams();
  const initialModelSlug = searchParams.get('model') || scooters[0].slug;
  const initialModel = scooters.find(s => s.slug === initialModelSlug) || scooters[0];

  const [selectedModel, setSelectedModel] = useState<Scooter>(initialModel);
  const [selectedColor, setSelectedColor] = useState(selectedModel.colors[0]);

  const handleSelectModel = (scooter: Scooter) => {
    setSelectedModel(scooter);
    setSelectedColor(scooter.colors[0]);
  };

  const mainImage = PlaceHolderImages.find((img) => img.id === selectedModel.image.id);

  return (
    <div className="min-h-screen bg-background flex flex-col lg:flex-row">
      <ModelSidebar currentModel={selectedModel} onSelectModel={handleSelectModel} />

      {/* Center: Main Visual */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 lg:p-12">
        <div className="w-full max-w-4xl">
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
              <Gauge className="h-6 w-6 text-muted-foreground" />
              <p className="text-sm font-bold">{selectedModel.specifications.topSpeed}</p>
              <p className="text-xs text-muted-foreground">Tốc độ tối đa</p>
            </div>
            <div className="flex flex-col items-center gap-1">
              <BatteryCharging className="h-6 w-6 text-muted-foreground" />
              <p className="text-sm font-bold">{selectedModel.specifications.range}</p>
              <p className="text-xs text-muted-foreground">Quãng đường</p>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Clock className="h-6 w-6 text-muted-foreground" />
              <p className="text-sm font-bold">4 giờ</p>
              <p className="text-xs text-muted-foreground">Sạc đầy</p>
            </div>
          </div>
        </div>
      </main>

      {/* Right Sidebar: Configuration */}
      <aside className="w-full lg:w-96 bg-card border-l border-border p-6 lg:p-8 flex flex-col">
        <h1 className="text-2xl font-bold font-headline">{selectedModel.name}</h1>
        <p className="text-sm text-muted-foreground">Chọn cấu hình cho xe của bạn</p>
        <Separator className="my-6" />

        <div className="flex-grow">
          <Tabs defaultValue="exterior" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="exterior">Ngoại thất</TabsTrigger>
              <TabsTrigger value="battery" disabled>Pin</TabsTrigger>
              <TabsTrigger value="service" disabled>Dịch vụ</TabsTrigger>
            </TabsList>
            <TabsContent value="exterior" className="pt-6">
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-sm font-medium">Màu sắc</h3>
                    <p className="text-sm text-muted-foreground">{selectedColor.name}</p>
                  </div>
                  <div className="flex flex-wrap gap-3 mt-3">
                    {selectedModel.colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color)}
                        className={cn(
                          'h-9 w-9 rounded-full border-2 transition-all',
                          selectedColor.name === color.name
                            ? 'border-primary ring-2 ring-primary/50 ring-offset-2 ring-offset-background'
                            : 'border-transparent hover:border-gray-300'
                        )}
                        style={{ backgroundColor: color.hex }}
                        aria-label={`Select ${color.name} color`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <div className="mt-auto pt-6 space-y-4">
            <Separator />
            <div className="flex justify-between items-center">
                <p className="text-muted-foreground">Giá xe (Đã bao gồm VAT)</p>
                <p className="font-bold text-lg">
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(selectedModel.price)}
                </p>
            </div>
             <div className="flex justify-between items-center text-sm">
                <p className="text-muted-foreground">Số tiền đặt cọc</p>
                <p className="font-semibold">2.000.000 VNĐ</p>
            </div>
          <Button size="lg" className="w-full text-base h-12">
            TIẾP THEO
          </Button>
        </div>
      </aside>
    </div>
  );
}
