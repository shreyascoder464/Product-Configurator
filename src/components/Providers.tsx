'use client';

import { CartProvider } from '@/components/CartContext';

export function Providers({ children }: { children: React.ReactNode }) {
  // We can add more providers here later (e.g., ThemeProvider)
  return (
    <CartProvider>
      {children}
    </CartProvider>
  );
}