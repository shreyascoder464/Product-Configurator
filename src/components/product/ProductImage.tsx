'use client';

import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import styles from '../../app/product/[slug]/ProductPage.module.css';

interface ProductImageProps {
  imageUrl: string;
  altText: string;
}

export default function ProductImage({ imageUrl, altText }: ProductImageProps) {
  return (
    <div className={styles.imageWrapper}>
      <AnimatePresence mode="wait">
        <motion.div
          key={imageUrl}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className={styles.imageMotion}
        >
          <Image
            src={imageUrl}
            alt={altText}
            fill
            className={styles.image}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
