
export type Vehicle = {
  id: string;
  slug: string;
  name: string;
  description: string;
  tags: string[];
  images: {
    id: string;
    alt: string;
  }[];
  specifications: {
    range: string;
    topSpeed: string;
    acceleration: string;
  },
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

export type ScooterColor = {
  name: string;
  hex: string;
  imageUrl?: string;
};

export type Scooter = {
  id: string;
  slug: string;
  name: string;
  description?: string;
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
  colors?: ScooterColor[];
  detailedSpecs?: DetailedSpecs;
};

export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  content: string;
  thumbnailUrl: string;
  authorName: string;
  createdAt: { seconds: number; nanoseconds: number };
  category?: string;
}
