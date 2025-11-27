
import type { Vehicle, Scooter, DetailedSpecs } from './types';

const zgooSpecs: DetailedSpecs = {
  colors: 'Đỏ tươi, Đen nhám, Đen bóng, Xanh rêu, Trắng ngọc trai',
  nominalPower: '600 W',
  maxPower: '1100 W',
  motorType: 'Inhub',
  batteryType: 'LFP',
  batteryCapacity: '1,2 kWh',
  batteryWeight: '10 +/- 1 kg',
  chargerType: '210W',
  chargingTime: 'Khoảng 6h30 phút (0-100%)',
  batteryPosition: 'Dưới sàn để chân',
  motorWaterproofing: 'IP67',
  shockAbsorber: 'Ống lồng-giảm chấn thủy lực; giảm xóc đôi, giảm chấn thủy lực',
  brake: 'Phanh Cơ / Cơ',
  wheelbase: '1230 mm',
  trunkVolume: '14L',
  dimensions: '1720 x 700 x 1050 mm',
  groundClearance: '137 mm',
  tireSize: '10 x 3.0',
  payload: '130 kg',
  headlight: 'LED Projector',
  topSpeedSport: '39 km/h',
  topSpeedEco: '30 km/h',
  rangePerCharge: 'Khoảng 70 km',
  climbingAbility: '4~5 km/h (20%)',
};

const felizSpecs: DetailedSpecs = {
  ...zgooSpecs,
  trunkVolume: '22L',
  rangePerCharge: 'Khoảng 112 km',
  topSpeedSport: '60 km/h',
  topSpeedEco: '40 km/h',
};

const dragonflySpecs: DetailedSpecs = {
    ...zgooSpecs,
    trunkVolume: '18L',
    rangePerCharge: 'Khoảng 90 km',
    topSpeedSport: '75 km/h',
    topSpeedEco: '50 km/h',
};

const veroxSpecs: DetailedSpecs = {
    ...zgooSpecs,
    trunkVolume: '20L',
    rangePerCharge: 'Khoảng 110 km',
    topSpeedSport: '85 km/h',
    topSpeedEco: '55 km/h',
};


export const vehicles: Vehicle[] = [
  {
    id: '1',
    slug: 'aura',
    name: 'Electron Aura',
    description:
      "The Electron Aura is a masterpiece of design and engineering, a luxury sedan that redefines the electric driving experience. With its sleek, aerodynamic profile and a serene, spacious interior, the Aura delivers breathtaking performance and unparalleled comfort. It's more than a car; it's your personal sanctuary on the road.",
    price: 75900,
    tags: ['Sedan', 'Luxury', 'Performance'],
    images: [
      { id: 'aura-1', alt: 'Front view of the Electron Aura sedan' },
      { id: 'aura-2', alt: 'Side profile of the Electron Aura sedan' },
      { id: 'aura-3', alt: 'Interior dashboard of the Electron Aura' },
    ],
    specifications: {
      range: '402 miles',
      topSpeed: '155 mph',
      acceleration: '0-60 mph in 3.1s',
    },
    features: [
      'Panoramic Glass Roof',
      'Autopilot',
      '22-speaker Premium Audio',
      'Heated and Ventilated Seats',
      'Wireless Phone Charging',
      'Adaptive Air Suspension',
    ],
    colors: [
      { name: 'Stellar White', hex: '#FFFFFF' },
      { name: 'Midnight Black', hex: '#000000' },
      { name: 'Neptune Blue', hex: '#36454F' },
      { name: 'Crimson Red', hex: '#990000' },
    ],
  },
  {
    id: '2',
    slug: 'nebula',
    name: 'Electron Nebula',
    description:
      'The Electron Nebula is the ultimate all-electric SUV, built for adventure and everyday life. Offering versatile space, all-wheel drive capability, and a commanding presence, the Nebula is ready for any journey. Its robust construction and advanced safety features provide peace of mind for you and your family, wherever the road takes you.',
    price: 84900,
    tags: ['SUV', 'Family', 'Adventure'],
    images: [
      { id: 'nebula-1', alt: 'Front view of the Electron Nebula SUV' },
      { id: 'nebula-2', alt: 'Electron Nebula SUV in a mountain landscape' },
      { id: 'nebula-3', alt: 'Spacious interior of the Electron Nebula SUV' },
    ],
    specifications: {
      range: '375 miles',
      topSpeed: '130 mph',
      acceleration: '0-60 mph in 4.5s',
    },
    features: [
      'Seven Seat Configuration',
      'All-Wheel Drive',
      'Towing Package',
      'Off-Road Modes',
      'Expansive Cargo Space',
      'HEPA Air Filtration',
    ],
    colors: [
      { name: 'Alpine Silver', hex: '#C0C0C0' },
      { name: 'Forest Green', hex: '#228B22' },
      { name: 'Oceanic Blue', hex: '#0077be' },
      { name: 'Obsidian Black', hex: '#080808' },
    ],
  },
  {
    id: '3',
    slug: 'pulse',
    name: 'Electron Pulse',
    description:
      'The Electron Pulse is a dynamic and agile hatchback designed for the vibrant energy of city life. Its compact size makes it perfect for navigating tight streets, while its surprisingly spacious interior and smart storage solutions adapt to your lifestyle. The Pulse is your fun, efficient, and stylish partner for urban exploration.',
    price: 42500,
    tags: ['Hatchback', 'City', 'Efficient'],
    images: [
      { id: 'pulse-1', alt: 'Front view of the Electron Pulse hatchback' },
      { id: 'pulse-2', alt: 'Electron Pulse hatchback driving through a city' },
      { id: 'pulse-3', alt: 'Compact and modern interior of the Electron Pulse' },
    ],
    specifications: {
      range: '280 miles',
      topSpeed: '115 mph',
      acceleration: '0-60 mph in 5.8s',
    },
    features: [
      'Agile Handling',
      'Smart Connectivity',
      '360° Camera System',
      'Fast Charging Ready',
      'Regenerative Braking',
      'Compact Footprint',
    ],
    colors: [
      { name: 'Solar Yellow', hex: '#FFD700' },
      { name: 'Electric Lime', hex: '#7CFC00' },
      { name: 'Aqua Marine', hex: '#7FFFD4' },
      { name: 'Graphite Gray', hex: '#696969' },
    ],
  },
];

export const scooters: Scooter[] = [
  {
    id: 'zgoo-1',
    slug: 'zgoo',
    name: 'Zgoo',
    description: 'The Electron Zgoo is your ideal companion for navigating the bustling city streets. With its smart design, impressive range, and agile performance, it transforms your daily commute into an enjoyable experience. Embrace the future of urban mobility with the Zgoo e-scooter.',
    price: 14900000,
    priceCurrency: 'VND',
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
    specifications: {
      topSpeed: '39 km/h',
      range: '70 km',
      trunkCapacity: '14 lít',
    },
    colors: [
      { name: 'Arctic White', hex: '#FFFFFF' },
      { name: 'Stealth Black', hex: '#000000' },
      { name: 'Cobalt Blue', hex: '#0047AB' },
      { name: 'Racing Red', hex: '#FF0000' },
    ],
    detailedSpecs: zgooSpecs,
  },
  {
    id: 'feliz-1',
    slug: 'feliz',
    name: 'Feliz',
    description: 'Elegance meets efficiency. The Feliz features a timeless design, extended range, and smart features for the discerning urban rider.',
    price: 28800000,
    priceCurrency: 'VND',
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
    specifications: {
      topSpeed: '60 km/h',
      range: '112 km',
      trunkCapacity: '22 lít',
    },
    colors: [
      { name: 'Pearl White', hex: '#FDFCF5' },
      { name: 'Matte Black', hex: '#1C1C1C' },
      { name: 'Sapphire Blue', hex: '#0F52BA' },
      { name: 'Titanium Gray', hex: '#808080' },
    ],
    detailedSpecs: felizSpecs,
  },
  {
    id: 'dragonfly-1',
    slug: 'dragonfly',
    name: 'DragonFly',
    description: 'Unleash the power. The DragonFly is built for performance, with rapid acceleration and a sporty design that stands out from the crowd.',
    price: 22500000,
    priceCurrency: 'VND',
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
    specifications: {
      topSpeed: '75 km/h',
      range: '90 km/1 lần sạc',
      trunkCapacity: '18 lít',
    },
    colors: [
      { name: 'Viper Green', hex: '#56F505' },
      { name: 'Gunmetal Gray', hex: '#53565A' },
      { name: 'Electric Yellow', hex: '#FFD700' },
      { name: 'Pure Black', hex: '#000000' },
    ],
    detailedSpecs: dragonflySpecs,
  },
    {
    id: 'verox-1',
    slug: 'verox',
    name: 'Verox',
    description: 'The Verox model combines a sporty look with cutting edge technology for the ultimate ride.',
    price: 32500000,
    priceCurrency: 'VND',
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
    specifications: {
      topSpeed: '85 km/h',
      range: '110 km/1 lần sạc',
      trunkCapacity: '20 lít',
    },
    colors: [
      { name: 'Viper Green', hex: '#56F505' },
      { name: 'Gunmetal Gray', hex: '#53565A' },
      { name: 'Electric Yellow', hex: '#FFD700' },
      { name: 'Pure Black', hex: '#000000' },
    ],
    detailedSpecs: veroxSpecs,
  },
];
