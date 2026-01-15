
import type { Scooter, DetailedSpecs } from './types';

const zgooSpecs: DetailedSpecs = {
  weight: '75kg',
  dimensions: '1720 x 700 x 1050',
  wheelbase: '1250mm',
  tires: 'Lốp không săm 10x3.0',
  motor: 'Inhub',
  brakes: 'Phanh Cơ / Cơ',
  display: 'LCD',
  maxSpeed: '39 km/h',
  charger: '60V-20Ah',
  battery: '5 bình 60V-20Ah'
};

const gogoSSpecs: DetailedSpecs = {
  ...zgooSpecs,
  weight: '90kg',
  maxSpeed: '45 km/h',
};

const fushikaS1Specs: DetailedSpecs = {
  ...zgooSpecs,
  weight: '85kg',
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
    galleryImages: ['/images/products/daruma.png', '/images/products/daruma-white.png'],
    certificateImages: [
      'https://firebasestorage.googleapis.com/v0/b/studio-6966167154-6fbaa.firebasestorage.app/o/certificates%2Fdaruma%2Fcert-1.jpg?alt=media&token=f20fb9d8-5eac-4753-8cfa-0a12d95452d5',
      'https://firebasestorage.googleapis.com/v0/b/studio-6966167154-6fbaa.firebasestorage.app/o/certificates%2Fdaruma%2Fcert-2.jpg?alt=media&token=aff33d33-f4fa-450e-844a-0625f805155c',
      
    ],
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
    certificateImages: [
      'https://firebasestorage.googleapis.com/v0/b/studio-6966167154-6fbaa.firebasestorage.app/o/certificates%2Fgogo-s%2Fcert-1.jpg?alt=media&token=cac0e07c-7893-4cbc-9004-bfadce3f2f83',
      'https://firebasestorage.googleapis.com/v0/b/studio-6966167154-6fbaa.firebasestorage.app/o/certificates%2Fgogo-s%2Fcert-2.jpg?alt=media&token=6002b08f-7d5d-4948-a5a6-53bad6c86174',
    ],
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
    certificateImages: [
      ''
    ],
    highlights: {
      maxSpeed: '42 km/h',
      range: '75 km',
      trunkCapacity: '18 lít',
    },
    colors: [
      { name: 'Đen', hex: '#000000', imageUrl: '/images/products/fushika-s1.png' },
    ],
    detailedSpecs: fushikaS1Specs,
  },
  {
    id: 'xman-ii',
    slug: 'xman-ii',
    name: 'XMAN II',
    description: 'Dominate the road with the XMAN II. A perfect blend of aggressive styling, robust power, and exceptional handling for the ultimate riding thrill.',
    tags: ['E-Scooter', 'Sporty', 'Powerful'],
    coverImage: '/images/products/xman-ii.png',
    galleryImages: ['/images/products/xman-ii.png'],
    certificateImages: [],
    highlights: {
      maxSpeed: '50 km/h',
      range: '80 km',
      trunkCapacity: '15 lít',
    },
    colors: [
      { name: 'Đỏ Đen', hex: '#FF0000', imageUrl: '/images/products/xman-ii.png' },
    ],
    detailedSpecs: { ...fushikaS1Specs, maxSpeed: '50 km/h' },
  },
  {
    id: 'k-one-x',
    slug: 'k-one-x',
    name: 'K-ONE-X',
    description: 'The K-ONE-X is a compact and efficient e-scooter, perfect for daily errands and short commutes. Its lightweight design makes it easy to handle and park.',
    tags: ['E-Scooter', 'Compact', 'Efficient'],
    coverImage: '/images/products/k-one-x.png',
    galleryImages: ['/images/products/k-one-x.png'],
    certificateImages: [],
    highlights: { maxSpeed: '40 km/h', range: '60 km', trunkCapacity: '12 lít' },
    colors: [{ name: 'Bạc', hex: '#C0C0C0', imageUrl: '/images/products/k-one-x.png' }],
    detailedSpecs: { ...zgooSpecs },
  },
  {
    id: 'tennis',
    slug: 'tennis',
    name: 'TENNIS',
    description: 'Sporty and agile, the TENNIS e-scooter offers a fun and zippy ride. Its unique design is sure to turn heads wherever you go.',
    tags: ['E-Scooter', 'Sporty', 'Agile'],
    coverImage: '/images/products/tennis.png',
    galleryImages: ['/images/products/tennis.png'],
    certificateImages: [],
    highlights: { maxSpeed: '45 km/h', range: '70 km', trunkCapacity: '16 lít' },
    colors: [{ name: 'Vàng', hex: '#FFD700', imageUrl: '/images/products/tennis.png' }],
    detailedSpecs: { ...gogoSSpecs },
  },
  {
    id: 'fushima',
    slug: 'fushima',
    name: 'FUSHIMA',
    description: 'The FUSHIMA combines classic scooter aesthetics with modern electric technology. Enjoy a smooth, quiet, and stylish ride through the city.',
    tags: ['E-Scooter', 'Classic', 'Stylish'],
    coverImage: '/images/products/fushima.png',
    galleryImages: ['/images/products/fushima.png'],
    certificateImages: [],
    highlights: { maxSpeed: '45 km/h', range: '75 km', trunkCapacity: '18 lít' },
    colors: [{ name: 'Xanh Đậm', hex: '#00008B', imageUrl: '/images/products/fushima.png' }],
    detailedSpecs: { ...fushikaS1Specs },
  },
  {
    id: 'k-one',
    slug: 'k-one',
    name: 'K-ONE',
    description: 'The K-ONE is a reliable and practical e-scooter designed for everyday use. It offers a comfortable ride and ample storage for your belongings.',
    tags: ['E-Scooter', 'Reliable', 'Practical'],
    coverImage: '/images/products/k-one.png',
    galleryImages: ['/images/products/k-one.png'],
    certificateImages: [],
    highlights: { maxSpeed: '40 km/h', range: '65 km', trunkCapacity: '15 lít' },
    colors: [{ name: 'Xám', hex: '#808080', imageUrl: '/images/products/k-one.png' }],
    detailedSpecs: { ...zgooSpecs },
  },
  {
    id: 's-one',
    slug: 's-one',
    name: 'S-ONE',
    description: 'Experience the future of urban mobility with the S-ONE. Its sleek, futuristic design is matched by its impressive performance and smart features.',
    tags: ['E-Scooter', 'Futuristic', 'Smart'],
    coverImage: '/images/products/s-one.png',
    galleryImages: ['/images/products/s-one.png'],
    certificateImages: [],
    highlights: { maxSpeed: '48 km/h', range: '75 km', trunkCapacity: '18 lít' },
    colors: [{ name: 'Xanh Cyan', hex: '#00FFFF', imageUrl: '/images/products/s-one.png' }],
    detailedSpecs: { ...gogoSSpecs, maxSpeed: '48 km/h' },
  },
   {
    id: 's-five',
    slug: 's-five',
    name: 'S-FIVE',
    description: 'The S-FIVE is the pinnacle of e-scooter luxury and performance. With top-of-the-line features and a powerful motor, it offers an unparalleled riding experience.',
    tags: ['E-Scooter', 'Luxury', 'Performance'],
    coverImage: '/images/products/s-five.png',
    galleryImages: ['/images/products/s-five.png'],
    certificateImages: [],
    highlights: { maxSpeed: '55 km/h', range: '90 km', trunkCapacity: '22 lít' },
    colors: [{ name: 'Đen Mờ', hex: '#2C2C2C', imageUrl: '/images/products/s-five.png' }],
    detailedSpecs: { ...gogoSSpecs, maxSpeed: '55 km/h', battery: 'Lithium-ion' },
  },
];
