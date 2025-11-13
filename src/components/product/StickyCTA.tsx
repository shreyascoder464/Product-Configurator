'use client';

import styles from '../../app/product/[slug]/ProductPage.module.css';

interface StickyCTAProps {
  price: number;
  onAddToCart: () => void;
  disabled?: boolean;
}

export default function StickyCTA({ price, onAddToCart, disabled }: StickyCTAProps) {
  const formattedPrice = `₹${price.toFixed(2)}`;

  return (
    <div className={styles.cta}>
       <span className={styles.ctaPrice}>{formattedPrice}</span>
      
      <button 
        onClick={onAddToCart} 
        disabled={disabled}
        className={styles.ctaButton}
      >
        Add to Cart
      </button>
    </div>
  );
}
