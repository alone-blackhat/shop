export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  category: "Skincare" | "Haircare" | "Bodycare" | "Beauty" | "Personal Care";
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  description: string;
  longDescription: string;
  specs: { label: string; value: string }[];
  features: string[];
  colorTheme: string; // Tailwind gradient/glow color style
  imageColor: string; // Core hex color for 3D render
  modelType: "oculus" | "footwear" | "audio" | "chronos" | "vehicle" | "apparel" | "facewash" | "scope";
  reviews: Review[];
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isFlashSale?: boolean;
  imageUrl?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number;
  shippingAddress: {
    fullName: string;
    email: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
  paymentMethod: string;
  status: "Processing" | "In Transit" | "Out for Delivery" | "Delivered";
  estimatedDelivery: string;
  trackingNumber: string;
  date: string;
  timeline: { title: string; desc: string; date: string; done: boolean }[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "model" | "system";
  text: string;
  timestamp: string;
}
