'use client';

import { useCart } from '@/components/CartContext';
import styles from './cart.module.css';
import { Fragment } from 'react';

export default function CartPage() {
  const { cartItems, setCartItems, totalItems } = useCart();

  const handleRemoveItem = (variantId: string) => {
    setCartItems(prev => prev.filter(item => item.variantId !== variantId));
  };

  // TODO: Implement this
  const handleUpdateQuantity = (variantId: string, newQuantity: number) => {
    if (newQuantity < 1) {
      handleRemoveItem(variantId);
      return;
    }
    setCartItems(prev => 
      prev.map(item => 
        item.variantId === variantId ? { ...item, quantity: newQuantity } : item
      )
    );
  };
  
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Your Cart</h1>

      {totalItems === 0 ? (
        <p className={styles.emptyMessage}>Your cart is empty.</p>
      ) : (
        <>
          <div className={styles.cartGrid}>
            {cartItems.map(item => (
              <div key={item.variantId} className={styles.cartItem}>
                <img src={item.imageUrl} alt={item.productName} className={styles.itemImage} />
                
                <div className={styles.itemDetails}>
                  <span className={styles.itemName}>{item.productName}</span>
                  <span className={styles.itemOptions}>
                    {Object.entries(item.options).map(([key, value], i) => (
                      <Fragment key={key}>
                        {i > 0 && ' / '}
                        {value}
                      </Fragment>
                    ))}
                  </span>
                </div>
                
                <div className={styles.itemActions}>
                  {/* Simple quantity text - you can replace with a selector */}
                  <span>Qty: {item.quantity}</span>
                  <button 
                    onClick={() => handleRemoveItem(item.variantId)}
                    className={styles.removeButton}
                  >
                    Remove
                  </button>
                </div>

                <span className={styles.itemPrice}>
                  ₹{(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className={styles.summary}>
            <div className={styles.total}>
              Subtotal: ₹{subtotal.toFixed(2)}
            </div>
            <button className={styles.buyButton} disabled>
              Proceed to Buy (Disabled)
            </button>
          </div>
        </>
      )}
    </main>
  );
}