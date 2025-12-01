
import type { Vehicle, Scooter, DetailedSpecs, ScooterColor } from './types';

const zgooSpecs: DetailedSpecs = {
  specColors: 'Đỏ tươi, Đen nhám, Đen bóng, Xanh rêu, Trắng ngọc trai',
  motor: 'Inhub',
  brakes: 'Phanh Cơ / Cơ',
  dimensions: '1720 x 700 x 1050 mm',
  groundClearance: '137 mm',
  tires: '10 x 3.0',
  rangePerCharge: 'Khoảng 70 km',
  maxSpeed: '39 km/h',
  weight: '10 +/- 1 kg'
};

const felizSpecs: DetailedSpecs = {
  ...zgooSpecs,
  rangePerCharge: 'Khoảng 112 km',
  maxSpeed: '60 km/h',
};

const dragonflySpecs: DetailedSpecs = {
    ...zgooSpecs,
    rangePerCharge: 'Khoảng 90 km',
    maxSpeed: '75 km/h',
};

const veroxSpecs: DetailedSpecs = {
    ...zgooSpecs,
    rangePerCharge: 'Khoảng 110 km',
    maxSpeed: '85 km/h',
};

export const scooters: Scooter[] = [
  {
    id: 'zgoo-1',
    slug: 'zgoo',
    name: 'Zgoo',
    description: 'The Electron Zgoo is your ideal companion for navigating the bustling city streets. With its smart design, impressive range, and agile performance, it transforms your daily commute into an enjoyable experience. Embrace the future of urban mobility with the Zgoo e-scooter.',
    tags: ['E-Scooter', 'Urban', 'Commuter'],
    showcaseImageId: 'e-scooter-zgoo',
    images: [
      {
        id: 'e-scooter-zgoo-front',
        url: '/images/product/zgoo.webp',
        alt: 'Front view of Zgoo',
        description: 'Hệ thống đèn Full LED và đèn pha projector.'
      },
      {
        id: 'e-scooter-zgoo-side',
        url: '/images/product/zgoo_side.webp',
        alt: 'Side view of Zgoo',
        description: 'Thiết kế hiện đại, phù hợp với mọi lứa tuổi.'
      },
      {
        id: 'e-scooter-zgoo-rear',
        url: '/images/product/zgoo_rear.webp',
        alt: 'Rear view of Zgoo',
        description: 'Phanh tái sinh giúp thu hồi năng lượng khi giảm ga.'
      }
    ],
    highlights: {
      topSpeed: '39 km/h',
      range: '70 km',
      trunkCapacity: '14 lít',
    },
    colors: [
      { name: 'Arctic White', hex: '#FFFFFF', imageUrl: '/images/product/zgoo_white.png' },
      { name: 'Stealth Black', hex: '#000000', imageUrl: '/images/product/zgoo_black.png' },
      { name: 'Cobalt Blue', hex: '#0047AB', imageUrl: '/images/product/zgoo_blue.png' },
      { name: 'Racing Red', hex: '#FF0000', imageUrl: '/images/product/zgoo_red.png' },
      { name: 'Moss Green', hex: '#8A9A5B', imageUrl: '/images/product/zgoo_green.png' },
    ],
    detailedSpecs: zgooSpecs,
  },
  {
    id: 'feliz-1',
    slug: 'feliz',
    name: 'Feliz',
    description: 'Elegance meets efficiency. The Feliz features a timeless design, extended range, and smart features for the discerning urban rider.',
    tags: ['E-Scooter', 'Style', 'Premium'],
    showcaseImageId: 'e-scooter-feliz',
    images: [
      {
        id: 'e-scooter-feliz-front',
        url: '/images/product/feliz2025_d.webp',
        alt: 'Front view of Feliz',
        description: 'Hệ thống đèn Full LED và đèn pha projector.'
      },
      {
        id: 'e-scooter-feliz-side',
        url: '/images/product/feliz2025_side.webp',
        alt: 'Side view of Feliz',
        description: 'Cốp xe dung tích lớn 22L, tối ưu sức chứa.'
      },
      {
        id: 'e-scooter-feliz-rear',
        url: '/images/product/feliz2025_rear.webp',
        alt: 'Rear view of Feliz',
        description: 'Phanh tái sinh giúp thu hồi năng lượng hiệu quả.'
      }
    ],
    highlights: {
      topSpeed: '60 km/h',
      range: '112 km',
      trunkCapacity: '22 lít',
    },
    colors: [
      { name: 'Pearl White', hex: '#FDFCF5', imageUrl: '/images/product/feliz_white.png' },
      { name: 'Matte Black', hex: '#1C1C1C', imageUrl: '/images/product/feliz_black.png' },
      { name: 'Sapphire Blue', hex: '#0F52BA', imageUrl: '/images/product/feliz_blue.png' },
      { name: 'Titanium Gray', hex: '#808080', imageUrl: '/images/product/feliz_gray.png' },
    ],
    detailedSpecs: felizSpecs,
  },
  {
    id: 'dragonfly-1',
    slug: 'dragonfly',
    name: 'DragonFly',
    description: 'Unleash the power. The DragonFly is built for performance, with rapid acceleration and a sporty design that stands out from the crowd.',
    tags: ['E-Scooter', 'Performance', 'Sport'],
    showcaseImageId: 'e-scooter-dragonfly',
    images: [
      {
        id: 'e-scooter-dragonfly-front',
        url: '/images/product/VfDrgnFly.webp',
        alt: 'Front view of DragonFly',
        description: 'Thiết kế thể thao, mạnh mẽ và cá tính.'
      },
      {
        id: 'e-scooter-dragonfly-side',
        url: '/images/product/VfDrgnFly_side.webp',
        alt: 'Side view of DragonFly',
        description: 'Động cơ mạnh mẽ cho khả năng tăng tốc vượt trội.'
      },
      {
        id: 'e-scooter-dragonfly-rear',
        url: '/images/product/VfDrgnFly_rear.webp',
        alt: 'Rear view of DragonFly',
        description: 'Hệ thống phanh an toàn, hiệu quả cao.'
      }
    ],
    highlights: {
      topSpeed: '75 km/h',
      range: '90 km/1 lần sạc',
      trunkCapacity: '18 lít',
    },
    colors: [
      { name: 'Viper Green', hex: '#56F505', imageUrl: '/images/product/dragonfly_green.png' },
      { name: 'Gunmetal Gray', hex: '#53565A', imageUrl: '/images/product/dragonfly_gray.png' },
      { name: 'Electric Yellow', hex: '#FFD700', imageUrl: '/images/product/dragonfly_yellow.png' },
      { name: 'Pure Black', hex: '#000000', imageUrl: '/images/product/dragonfly_black.png' },
    ],
    detailedSpecs: dragonflySpecs,
  },
    {
    id: 'verox-1',
    slug: 'verox',
    name: 'Verox',
    description: 'The Verox model combines a sporty look with cutting edge technology for the ultimate ride.',
    tags: ['E-Scooter', 'Performance', 'Sport'],
    showcaseImageId: 'e-scooter-verox',
    images: [
      {
        id: 'e-scooter-verox-front',
        url: '/images/product/verox_d.webp',
        alt: 'Front view of Verox',
        description: 'Công nghệ tiên tiến, trải nghiệm lái đỉnh cao.'
      },
      {
        id: 'e-scooter-verox-side',
        url: '/images/product/verox_side.webp',
        alt: 'Side view of Verox',
        description: 'Thiết kế khí động học tối ưu hiệu suất.'
      },
      {
        id: 'e-scooter-verox-rear',
        url: '/images/product/verox_rear.webp',
        alt: 'Rear view of Verox',
        description: 'An toàn và ổn định trên mọi cung đường.'
      }
    ],
    highlights: {
      topSpeed: '85 km/h',
      range: '110 km/1 lần sạc',
      trunkCapacity: '20 lít',
    },
    colors: [
      { name: 'Viper Green', hex: '#56F505', imageUrl: '/images/product/verox_green.png' },
      { name: 'Gunmetal Gray', hex: '#53565A', imageUrl: '/images/product/verox_gray.png' },
      { name: 'Electric Yellow', hex: '#FFD700', imageUrl: '/images/product/verox_yellow.png' },
      { name: 'Pure Black', hex: '#000000', imageUrl: '/images/product/verox_black.png' },
    ],
    detailedSpecs: veroxSpecs,
  },
];
