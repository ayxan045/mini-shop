export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
  tags?: string[];
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
  selectedColorHex: string;   
  priceMultiplier: number;    
}

export interface WishlistItem {
  product: Product;
  selectedSize: string;
  selectedColor: string;
  selectedColorHex: string;
  priceMultiplier: number;
}

export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'rating' | 'discount';
