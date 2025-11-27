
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

export type Scooter = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  priceCurrency: string;
  tags: string[];
  image: {
    id: string;
    alt: string;
  };
  specifications: {
    topSpeed: string;
    range: string;
    trunkCapacity: string;
  };
  colors: { name: string; hex: string }[];
};
