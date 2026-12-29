export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  size: string;
  fabric: string;
  border: string;
  desc: string;
  color: string;
  images: string[];
  stock: boolean;
  featured?: boolean;
  createdAt?: number;
};

export type CartItem = { id: string; name: string; price: number; image?: string; color: string; qty: number };

export type OrderStatus = "Placed" | "Confirmed" | "Packed" | "Shipped" | "Delivered" | "Cancelled";

export type Order = {
  id: string;
  uid: string;
  name: string;
  phone: string;
  email?: string;
  address: string;
  pincode: string;
  items: CartItem[];
  total: number;
  note?: string;
  status: OrderStatus;
  courier?: string;
  trackingId?: string;
  history: { status: OrderStatus; at: number }[];
  createdAt: number;
};

export type GalleryItem = { id: string; url: string; caption: string; createdAt?: number };

export type Message = { id: string; name: string; phone: string; message: string; createdAt: number };
