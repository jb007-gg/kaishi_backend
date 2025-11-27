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
