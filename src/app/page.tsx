import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Future Wear.</h1>
        <p className={styles.subtitle}>
          Minimalist apparel for the modern developer.
        </p>
      </div>

      <div className={styles.grid}>
        {/* Product Card 1 */}
        <Link href="/product/t-shirt" className={styles.card}>
          <div className={styles.imagePlaceholder}>
             {/* Use one of your public images here */}
             <img 
               src="/images/default-product-image.jpg" 
               alt="Premium Cotton T-Shirt" 
               className={styles.image}
             />
          </div>
          <div className={styles.cardBody}>
            <h2 className={styles.productName}>Premium Cotton T-Shirt</h2>
            <p className={styles.price}>From ₹499</p>
          </div>
        </Link>

        {/* Placeholder for more products later */}
        <div className={styles.card} style={{ opacity: 0.5, pointerEvents: 'none' }}>
          <div className={styles.imagePlaceholder}>Coming Soon</div>
          <div className={styles.cardBody}>
            <h2 className={styles.productName}>Developer Hoodie</h2>
            <p className={styles.price}>Coming 2025</p>
          </div>
        </div>
      </div>
    </main>
  );
}