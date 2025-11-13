// types/product.ts

export interface VariantOptions {
  [key: string]: string;
}

export interface ProductVariant {
  id: string;
  priceModifier: number;
  imageUrl: string;
  options: VariantOptions;
}

export interface ProductOption {
  id: string;
  name: string;
  values: string[];
}

export interface Product {
  id: string;
  name: string;
  basePrice: number;
  description: string;
  options: ProductOption[];
  variants: ProductVariant[];
}

export interface CartItem {
  variantId: string;
  productName: string;
  options: VariantOptions;
  price: number;
  quantity: number;
  imageUrl: string;
}