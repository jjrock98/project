export interface SanityImage {
  _key: string;
  asset: {
    _ref: string;
    _type: string;
  };
  alt?: string;
}

export interface Product {
  _id: string;
  name: string;
  description: string;
  stock: number;
  priceDozen: number;
  priceHalfDozen: number;
  colors: string[];
  images: SanityImage[];
  byOrder: boolean;
  whatsappMessage?: string;
}

export type DeliveryMethod = 'moto' | 'correo' | 'local';

export interface CartItem {
  product: Product;
  quantity: number;
  type: 'dozen' | 'halfDozen';
  unitPrice: number;
  label: string;
}

export interface ContactInfo {
  address: string;
  whatsappNumber: string;
  description: string;
  mapsEmbedUrl: string;
}
