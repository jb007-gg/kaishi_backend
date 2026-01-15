
'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Phone } from 'lucide-react';
import { ALL_STORES, ALL_PROVINCES } from '@/lib/data/stores';

export default function StoresPage() {
  const [selectedProvince, setSelectedProvince] = useState('all');

  const filteredStores = useMemo(() => {
    if (selectedProvince === 'all') {
      return ALL_STORES;
    }
    return ALL_STORES.filter(store => store.province === selectedProvince);
  }, [selectedProvince]);

  return (
    <div className="bg-gray-50 dark:bg-gray-950">
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-primary">
            Danh sách đại lý Kaishi
          </h1>
          <div className="w-full md:w-auto">
            <Select value={selectedProvince} onValueChange={setSelectedProvince}>
              <SelectTrigger className="w-full md:w-[240px]">
                <SelectValue placeholder="Tất cả tỉnh thành" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả tỉnh thành</SelectItem>
                {ALL_PROVINCES.map(province => (
                  <SelectItem key={province} value={province}>{province}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStores.map(store => (
            <Card key={store.id} className="overflow-hidden bg-background shadow-md hover:shadow-lg transition-shadow">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={store.image}
                  alt={`Đại lý ${store.name}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-primary mb-4">{store.name}</h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-gray-400" />
                    <span>{store.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 flex-shrink-0 text-gray-400" />
                    <a href={`tel:${store.phone}`} className="hover:text-primary transition-colors">{store.phone}</a>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredStores.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            <p>Không tìm thấy đại lý nào ở tỉnh thành đã chọn.</p>
          </div>
        )}
      </div>
    </div>
  );
}
