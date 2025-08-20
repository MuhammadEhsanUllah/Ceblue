
export interface Product {
  id: number;
  name: string;
  shopName: string;
  rating: number;
  reviews: number;
  category: string;
  image: string;
  images?: string[]; // Added optional images array
  price: string;
  currency: string;
  description: string;
  badges: string[];
  delivery: string;
}
