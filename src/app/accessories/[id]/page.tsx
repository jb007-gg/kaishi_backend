'use client';

import { useParams, notFound } from 'next/navigation';
import Image from 'next/image';
import { ALL_ACCESSORIES, type Accessory } from '@/lib/data/accessories';
import { Button } from '@/components/ui/button';
import { ShieldCheck, Package, Wrench } from 'lucide-react';

export default function AccessoryDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const accessory = ALL_ACCESSORIES.find(acc => acc.id === id);

  if (!accessory) {
    notFound();
  }

  const formatCurrency = (value: number | undefined) => {
    if (value === undefined) return 'Liên hệ';
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
  }

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div>
            <div className="aspect-square relative bg-white dark:bg-gray-800 rounded-lg shadow-md flex items-center justify-center p-8">
              <Image
                src={accessory.imageUrl}
                alt={accessory.name}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center">
            <h1 className="text-3xl lg:text-4xl font-bold mb-4">{accessory.name}</h1>
            
            <p className="text-3xl font-bold text-primary mb-6">
                {formatCurrency(accessory.price)}
            </p>

            <div className="space-y-4 text-muted-foreground mb-8">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-green-500" />
                <span>Hàng chính hãng 100%</span>
              </div>
              <div className="flex items-center gap-3">
                <Package className="h-5 w-5 text-blue-500" />
                <span>Giao hàng toàn quốc</span>
              </div>
               <div className="flex items-center gap-3">
                <Wrench className="h-5 w-5 text-orange-500" />
                <span>Hỗ trợ lắp đặt tại đại lý</span>
              </div>
            </div>

            <Button size="lg" className="w-full md:w-auto">Thêm vào giỏ hàng</Button>

            <div className="mt-8 pt-6 border-t">
                <h3 className="font-semibold mb-2">Mô tả</h3>
                <p className="text-sm text-muted-foreground">
                    Đây là mô tả cho sản phẩm {accessory.name}. Phụ tùng thay thế chính hãng Kaishi, đảm bảo chất lượng và độ bền vượt trội. 
                    Vui lòng liên hệ đại lý gần nhất để được tư vấn và hỗ trợ lắp đặt.
                </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
