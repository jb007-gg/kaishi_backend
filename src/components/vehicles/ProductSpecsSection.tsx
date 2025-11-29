
'use client';

import type { DetailedSpecs } from '@/lib/types';

interface SpecRowProps {
  label: string;
  value?: string;
}

const SpecRow = ({ label, value }: SpecRowProps) => {
  if (!value) return null;
  return (
    <div className="flex justify-between items-start py-3 border-b border-gray-100 dark:border-gray-800">
      <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{label}</p>
      <p className="text-sm text-gray-900 dark:text-gray-100 font-bold text-right">{value}</p>
    </div>
  );
}

interface ProductSpecsSectionProps {
  specs?: DetailedSpecs;
}

export function ProductSpecsSection({ specs }: ProductSpecsSectionProps) {
  if (!specs) return null;

  const allSpecs = [
    { label: 'Màu sắc', value: specs.specColors },
    { label: 'Khối lượng (kg)', value: specs.weight },
    { label: 'Kích thước DxRxC (mm)', value: specs.dimensions },
    { label: 'Khoảng sáng gầm (mm)', value: specs.groundClearance },
    { label: 'Độ cao yên (mm)', value: specs.seatHeight },
    { label: 'Kích thước vành', value: specs.rimSize },
    { label: 'Lốp', value: specs.tires },
    { label: 'Quãng đường đi được/1 lần sạc (km)', value: specs.rangePerCharge },
    { label: 'Động cơ', value: specs.motor },
    { label: 'Bộ điều khiển', value: specs.controller },
    { label: 'Phanh', value: specs.brakes },
    { label: 'Đồng hồ', value: specs.display },
    { label: 'Vận tốc tối đa (km/h)', value: specs.maxSpeed },
    { label: 'Loại sạc', value: specs.charger },
    { label: 'Tiện ích, tính năng đặc biệt', value: specs.features },
  ].filter(spec => spec.value);

  if (allSpecs.length === 0) {
    return null;
  }
  
  const half = Math.ceil(allSpecs.length / 2);
  const column1 = allSpecs.slice(0, half);
  const column2 = allSpecs.slice(half);

  return (
    <section className="py-20 bg-gray-50 dark:bg-black">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h2 className="text-xl font-bold uppercase text-gray-900 dark:text-white">
            Thông số sản phẩm
          </h2>
          <div className="mt-2 w-24 h-1 bg-blue-600 rounded"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16">
            <div>{column1.map(spec => <SpecRow key={spec.label} {...spec} />)}</div>
            <div>{column2.map(spec => <SpecRow key={spec.label} {...spec} />)}</div>
        </div>
        
        <div className="mt-8 text-xs text-gray-500 dark:text-gray-400 italic space-y-2">
            <p>
                (*) Lưu ý: Hình ảnh xe mang tính minh họa. Phiên bản thực tế có thể có một số điểm khác biệt.
            </p>
            <p>
                Quãng đường đi chuyển có thể thay đổi tùy thuộc vào tốc độ, tải trọng và điều kiện đường xá.
            </p>
        </div>

      </div>
    </section>
  );
}
