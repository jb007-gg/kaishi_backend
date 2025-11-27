
'use client';

import type { DetailedSpecs } from '@/lib/types';

interface SpecRowProps {
  label: string;
  value: string;
}

const SpecRow = ({ label, value }: SpecRowProps) => (
  <div className="flex justify-between items-start py-3 border-b border-gray-100 dark:border-gray-800">
    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{label}</p>
    <p className="text-sm text-gray-900 dark:text-gray-100 font-bold text-right">{value}</p>
  </div>
);

interface ProductSpecsSectionProps {
  specs: DetailedSpecs;
}

export function ProductSpecsSection({ specs }: ProductSpecsSectionProps) {
  const column1 = [
    { label: 'Màu sắc', value: specs.colors },
    { label: 'Công suất danh định', value: specs.nominalPower },
    { label: 'Công suất tối đa', value: specs.maxPower },
    { label: 'Loại động cơ', value: specs.motorType },
    { label: 'Loại Pin', value: specs.batteryType },
    { label: 'Công suất/Dung lượng', value: specs.batteryCapacity },
    { label: 'Trọng lượng Pin/Ắc quy', value: specs.batteryWeight },
    { label: 'Loại sạc', value: specs.chargerType },
  ];

  const column2 = [
    { label: 'Thời gian sạc tiêu chuẩn', value: specs.chargingTime },
    { label: 'Vị trí lắp pin', value: specs.batteryPosition },
    { label: 'Tiêu chuẩn chống nước động cơ', value: specs.motorWaterproofing },
    { label: 'Giảm xóc trước và sau', value: specs.shockAbsorber },
    { label: 'Phanh trước và sau', value: specs.brake },
    { label: 'Khoảng cách trục bánh', value: specs.wheelbase },
    { label: 'Thể tích cốp', value: specs.trunkVolume },
    { label: 'Dài x Rộng x Cao', value: specs.dimensions },
  ];

  const column3 = [
    { label: 'Khoảng sáng gầm', value: specs.groundClearance },
    { label: 'Kích thước lốp Trước - Sau', value: specs.tireSize },
    { label: 'Tải trọng', value: specs.payload },
    { label: 'Đèn xi nhan trước', value: specs.headlight },
    { label: 'Tốc độ tối đa (1 người 65Kg), chế độ SPORT', value: specs.topSpeedSport },
    { label: 'Tốc độ tối đa (1 người 65Kg), chế độ ECO', value: specs.topSpeedEco },
    { label: 'Quãng đường 1 lần sạc', value: specs.rangePerCharge },
    { label: 'Khả năng leo dốc, 20% 1 người 65Kg', value: specs.climbingAbility },
  ];


  return (
    <section className="py-20 bg-gray-50 dark:bg-black">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h2 className="text-xl font-bold uppercase text-gray-900 dark:text-white">
            Thông số sản phẩm
          </h2>
          <div className="mt-2 w-24 h-1 bg-blue-600 rounded"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-16">
            <div>{column1.map(spec => <SpecRow key={spec.label} {...spec} />)}</div>
            <div>{column2.map(spec => <SpecRow key={spec.label} {...spec} />)}</div>
            <div>{column3.map(spec => <SpecRow key={spec.label} {...spec} />)}</div>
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
