// lib/product-data.ts

import { Product } from '@/types/product';

/**
 * Sample T-shirt product with complete variant matrix
 * 3 colors × 3 sizes = 9 variants
 */
export const SAMPLE_PRODUCT: Product = {
  id: 'tshirt-001',
  name: 'Premium Cotton T-Shirt',
  basePrice: 499,
  description: 'A comfortable, high-quality cotton t-shirt perfect for everyday wear. Made from 100% organic cotton with a modern fit.',
  
  options: [
    {
      id: 'color',
      name: 'Color',
      values: ['Red', 'Blue', 'Black']
    },
    {
      id: 'size',
      name: 'Size',
      values: ['S', 'M', 'L']
    }
  ],
  
  variants: [
    // Red variants
    {
      id: 'TS-RED-S',
      priceModifier: 0,
      imageUrl: '/images/tshirt-red.jpg',
      options: { color: 'Red', size: 'S' }
    },
    {
      id: 'TS-RED-M',
      priceModifier: 25,
      imageUrl: '/images/tshirt-red.jpg',
      options: { color: 'Red', size: 'M' }
    },
    {
      id: 'TS-RED-L',
      priceModifier: 50,
      imageUrl: '/images/tshirt-red.jpg',
      options: { color: 'Red', size: 'L' }
    },
    
    // Blue variants
    {
      id: 'TS-BLUE-S',
      priceModifier: 0,
      imageUrl: '/images/tshirt-blue.jpg',
      options: { color: 'Blue', size: 'S' }
    },
    {
      id: 'TS-BLUE-M',
      priceModifier: 25,
      imageUrl: '/images/tshirt-blue.jpg',
      options: { color: 'Blue', size: 'M' }
    },
    {
      id: 'TS-BLUE-L',
      priceModifier: 50,
      imageUrl: '/images/tshirt-blue.jpg',
      options: { color: 'Blue', size: 'L' }
    },
    
    // Black variants
    {
      id: 'TS-BLACK-S',
      priceModifier: 0,
      imageUrl: '/images/tshirt-black.jpg',
      options: { color: 'Black', size: 'S' }
    },
    {
      id: 'TS-BLACK-M',
      priceModifier: 25,
      imageUrl: '/images/tshirt-black.jpg',
      options: { color: 'Black', size: 'M' }
    },
    {
      id: 'TS-BLACK-L',
      priceModifier: 55,
      imageUrl: '/images/tshirt-black.jpg',
      options: { color: 'Black', size: 'L' }
    }
  ]
};