'use client';

import { motion, AnimatePresence } from 'framer-motion';
import styles from '@/app/product/[slug]/Toast.module.css';

interface ToastProps {
  isVisible: boolean;
  message: string;
}

export default function Toast({ isVisible, message }: ToastProps) {
  return (
    <div className={styles.toastWrapper}>
      <AnimatePresence>
        {isVisible && (
          <motion.div
            className={styles.toast}
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <div className={styles.icon}>
              {/* Simple SVG Checkmark */}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}