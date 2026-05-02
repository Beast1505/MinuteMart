
export interface Product {
  id: string;
  name: string;
  weight: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  brand: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface UserLocation {
  address: string;
  lat?: number;
  lng?: number;
}

export interface AiSuggestion {
  itemName: string;
  reason: string;
}
