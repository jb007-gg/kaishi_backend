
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

const gogoSSpecs: DetailedSpecs = {
  ...zgooSpecs,
  specColors: 'Xanh cửu long, Xanh rêu, Đỏ mận, Đen bóng, Trắng ngọc trai',
  rangePerCharge: 'Khoảng 80 km',
  maxSpeed: '45 km/h',
};

const fushikaS1Specs: DetailedSpecs = {
  ...zgooSpecs,
  specColors: 'Đen, Xám, Trắng, Đỏ, Xanh',
  rangePerCharge: 'Khoảng 75 km',
  maxSpeed: '42 km/h',
};

export const scooters: Scooter[] = [
  {
    id: 'daruma',
    slug: 'daruma',
    name: 'DARUMA',
    description: 'The DARUMA is your ideal companion for navigating the bustling city streets. With its smart design, impressive range, and agile performance, it transforms your daily commute into an enjoyable experience.',
    tags: ['E-Scooter', 'Urban', 'Commuter'],
    coverImage: '/images/products/daruma.png',
    galleryImages: ['/images/products/daruma.png'],
    highlights: {
      maxSpeed: '39 km/h',
      range: '70 km',
      trunkCapacity: '14 lít',
    },
    colors: [
      { name: 'Đen', hex: '#000000', imageUrl: '/images/products/daruma.png' },
      { name: 'Trắng', hex: '#FFFFFF', imageUrl: '/images/products/daruma-white.png' },
    ],
    detailedSpecs: zgooSpecs,
  },
  {
    id: 'gogo-s',
    slug: 'gogo-s',
    name: 'GOGO S',
    description: 'Elegance meets efficiency. The GOGO S features a timeless design, extended range, and smart features for the discerning urban rider.',
    tags: ['E-Scooter', 'Style', 'Premium'],
    coverImage: '/images/products/gogo-s.png',
    galleryImages: ['/images/products/gogo-s.png'],
    highlights: {
      maxSpeed: '45 km/h',
      range: '80 km',
      trunkCapacity: '20 lít',
    },
    colors: [
       { name: 'Xanh', hex: '#3B82F6', imageUrl: '/images/products/gogo-s.png' },
    ],
    detailedSpecs: gogoSSpecs,
  },
  {
    id: 'fushika-s1',
    slug: 'fushika-s1',
    name: 'FUSHIKA S1',
    description: 'Unleash the power. The FUSHIKA S1 is built for performance, with rapid acceleration and a sporty design that stands out from the crowd.',
    tags: ['E-Scooter', 'Performance', 'Sport'],
    coverImage: '/images/products/fushika-s1.png',
    galleryImages: ['/images/products/fushika-s1.png'],
    highlights: {
      topSpeed: '42 km/h',
      range: '75 km/1 lần sạc',
      trunkCapacity: '18 lít',
    },
    colors: [
      { name: 'Đen', hex: '#000000', imageUrl: '/images/products/fushika-s1.png' },
    ],
    detailedSpecs: fushikaS1Specs,
  },
  {
    id: 'k-one-x',
    slug: 'k-one-x',
    name: 'K-ONE-X',
    coverImage: '/images/products/k-one-x.png',
  },
  {
    id: 'tennis',
    slug: 'tennis',
    name: 'TENNIS',
    coverImage: '/images/products/tennis.png',
  },
  {
    id: 'fushima',
    slug: 'fushima',
    name: 'FUSHIMA',
    coverImage: '/images/products/fushima.png',
  },
  {
    id: 'k-one',
    slug: 'k-one',
    name: 'K-ONE',
    coverImage: '/images/products/k-one.png',
  },
  {
    id: 's-one',
    slug: 's-one',
    name: 'S-ONE',
    coverImage: '/images/products/s-one.png',
  },
   {
    id: 's-five',
    slug: 's-five',
    name: 'S-FIVE',
    coverImage: '/images/products/s-five.png',
  },
];
