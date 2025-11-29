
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
  specifications: {
    range: string;
    topSpeed: string;
    acceleration: string;
  };
  features: string[];
  colors: { name: string; hex: string }[];
};

export type DetailedSpecs = {
  maxPower: string;
  batteryType: string;
  batteryCapacity: string;
  chargingTime: string;
  weight: string;
  dimensions: string;
  colorString: string;
  suspension: string;
  trunkVolume: string;
  groundClearance: string;
  maxSpeedSport: string;
  maxSpeedEco: string;
  range: string;
  climbingAbility: string;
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
