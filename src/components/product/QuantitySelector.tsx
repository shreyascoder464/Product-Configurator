'use client';

import styles from '../../app/product/[slug]/ProductPage.module.css';

interface QuantitySelectorProps {
  quantity: number;
  onQuantityChange: (newQuantity: number) => void;
}

export default function QuantitySelector({
  quantity,
  onQuantityChange,
}: QuantitySelectorProps) {
  return (
    <div className={styles.quantity}>
      <button
        type="button"
        onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
        className={styles.quantityButton}
      >
        −
      </button>
      <span className={styles.quantityValue}>{quantity}</span>
      <button
        type="button"
        onClick={() => onQuantityChange(quantity + 1)}
        className={styles.quantityButton}
      >
        +
      </button>
    </div>
  );
}
