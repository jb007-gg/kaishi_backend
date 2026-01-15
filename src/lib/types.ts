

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
  weight?: string;
  dimensions?: string;
  wheelbase?: string;
  tires?: string;
  motor?: string;
  brakes?: string;
  display?: string;
  maxSpeed?: string;
  charger?: string;
  battery?: string;
};

export type ScooterColor = {
  name: string;
  hex: string;
  imageUrl?: string;
};

export type ProductFeature = {
  title: string;
  description: string;
  imageUrl: string;
};

export type Scooter = {
  id: string;
  slug: string;
  name: string;
  description?: string;
  category?: string;
  tags?: string[];
  coverImage?: string;
  galleryImages?: string[];
  certificateImages?: string[];
  highlights?: {
    maxSpeed?: string;
    range?: string;
    trunkCapacity?: string;
  };
  colors?: ScooterColor[];
  detailedSpecs?: DetailedSpecs;
  productFeatures?: ProductFeature[];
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
