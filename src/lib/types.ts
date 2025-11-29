
export type Vehicle = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  tags: string[];
  images: {
    id: string;
    alt: string;
  }[];
  features: string[];
  colors: { name: string; hex: string }[];
};

export type DetailedSpecs = {
  specColors?: string;
  weight?: string;
  dimensions?: string;
  groundClearance?: string;
  seatHeight?: string;
  rimSize?: string;
  tires?: string;
  rangePerCharge?: string;
  motor?: string;
  controller?: string;
  brakes?: string;
  display?: string;
  maxSpeed?: string;
  charger?: string;
  features?: string;
};

export type ScooterImage = {
  id: string;
  url: string;
  alt: string;
  description?: string;
};

export type Scooter = {
  id: string;
  slug: string;
  name: string;
  description?: string;
  price: number;
  originalPrice?: number;
  priceCurrency?: string;
  category?: string;
  tags?: string[];
  showcaseImageId?: string;
  coverImage?: string;
  galleryImages?: string[];
  images?: ScooterImage[]; // Kept for compatibility with old static data
  highlights?: {
    maxSpeed?: string;
    range?: string;
    trunkCapacity?: string;
  };
  colors?: { name: string; hex: string }[];
  detailedSpecs?: DetailedSpecs;
};
