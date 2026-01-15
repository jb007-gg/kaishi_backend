
'use client';

import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search } from 'lucide-react';
import { ALL_ACCESSORIES, type Accessory } from '@/lib/data/accessories';
import { AccessoryCard } from '@/components/vehicles/AccessoryCard';
import { Button } from '@/components/ui/button';

const ITEMS_PER_PAGE = 12;

export default function AccessoriesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('name-asc');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const filteredAndSortedAccessories = useMemo(() => {
    let accessories = ALL_ACCESSORIES.filter((acc) =>
      acc.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    accessories.sort((a, b) => {
      // Prioritize 'Đèn' category
      if (a.category === 'Đèn' && b.category !== 'Đèn') return -1;
      if (a.category !== 'Đèn' && b.category === 'Đèn') return 1;

      // Then apply the selected sort order
      switch (sortOrder) {
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'price-asc':
          return (a.price || Infinity) - (b.price || Infinity);
        case 'price-desc':
          return (b.price || 0) - (a.price || 0);
        default:
          return 0;
      }
    });

    return accessories;
  }, [searchTerm, sortOrder]);

  const visibleAccessories = useMemo(() => {
    return filteredAndSortedAccessories.slice(0, visibleCount);
  }, [filteredAndSortedAccessories, visibleCount]);

  const handleLoadMore = () => {
    setVisibleCount(prevCount => prevCount + ITEMS_PER_PAGE);
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-950">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold">
            Phụ kiện & Phụ tùng
          </h1>
          <p className="mt-4 text-base text-muted-foreground max-w-2xl mx-auto">
            Khám phá các phụ kiện và phụ tùng chính hãng để nâng cấp và bảo trì xe điện của bạn.
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          <div className="relative w-full md:w-auto md:flex-grow max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Tìm kiếm phụ kiện..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="w-full md:w-auto">
            <Select value={sortOrder} onValueChange={setSortOrder}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Sắp xếp theo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name-asc">Tên A-Z</SelectItem>
                <SelectItem value="name-desc">Tên Z-A</SelectItem>
                <SelectItem value="price-asc">Giá: Thấp đến Cao</SelectItem>
                <SelectItem value="price-desc">Giá: Cao đến Thấp</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {visibleAccessories.length > 0 ? (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
              {visibleAccessories.map((accessory) => (
                <AccessoryCard key={accessory.id} accessory={accessory} />
              ))}
            </div>
            {visibleCount < filteredAndSortedAccessories.length && (
              <div className="mt-12 text-center">
                <Button onClick={handleLoadMore} className="rounded-full px-8">
                  Xem thêm
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground">Không tìm thấy phụ kiện nào phù hợp.</p>
          </div>
        )}
      </div>
    </div>
  );
}
