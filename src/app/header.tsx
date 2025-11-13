'use client';

import Link from 'next/link';
import styles from './page.module.css';
import { useCart } from '@/components/CartContext';

export default function Header() {
  const { totalItems } = useCart();
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo}>
        Future Wear.
      </Link>
      
      <nav className={styles.navRight}>
        <Link href="/cart">Cart ({totalItems})</Link>
      </nav>
    </header>
  );
}