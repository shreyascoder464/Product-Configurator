// components/product/ProductConfigurator.tsx

'use client';

import ProductImage from './ProductImage';
import OptionSelector from './OptionSelector';
import QuantitySelector from './QuantitySelector';
import StickyCTA from './StickyCTA';
import Toast from './Toast';
import { CartItem } from '@/types/product';
import { useCart } from '../CartContext';
import { useState, useMemo } from 'react';
import { Product, ProductVariant, VariantOptions } from '@/types/product';
import styles from '../../app/product/[slug]/ProductPage.module.css';

interface ProductConfiguratorProps {
  product: Product;
  searchParams?: { [key: string]: string | undefined };
}

export default function ProductConfigurator({ product, searchParams }: ProductConfiguratorProps) {  
  /**
   * Calculates the initial selected options.
   * It prioritizes valid values from searchParams,
   * falling back to the first available option.
   */
  const [selectedOptions, setSelectedOptions] = useState<VariantOptions>(() => {
    const initial: VariantOptions = {};

    product.options.forEach(option => {
      const paramValue = searchParams?.[option.id];

      // Check if the search param value is valid for this option
      if (paramValue && option.values.includes(paramValue)) {
        initial[option.id] = paramValue;
      } else {
        // Fallback to the first available value
        initial[option.id] = option.values[0];
      }
    });

    return initial;
  });

  const [quantity, setQuantity] = useState(1);
  const { setCartItems } = useCart();

  const [showToast, setShowToast] = useState(false);

  /**
   * Find the matching variant based on current selected options
   * This is the core matching logic that drives price and image display
   */
  const currentVariant = useMemo((): ProductVariant | undefined => {
    return product.variants.find(variant => {
      // Check if all selected options match this variant
      return Object.entries(selectedOptions).every(
        ([optionId, value]) => variant.options[optionId] === value
      );
    });
  }, [product.variants, selectedOptions]);

  /**
   * Calculate final display price (base price + variant modifier)
   */
  const displayPrice = useMemo((): number => {
    const modifier = currentVariant?.priceModifier || 0;
    return product.basePrice + modifier;
  }, [product.basePrice, currentVariant]);

  /**
   * Total Price (Unit Price * Quantity)
   * This is what we send to the "Add to Cart" button
   */
  const totalPrice = displayPrice * quantity;

  /**
   * Get current display image (from variant or fallback)
   */
  const displayImage = useMemo((): string => {
    return currentVariant?.imageUrl || '/images/default-product-image.jpg';
  }, [currentVariant]);

  /**
   * Handle option selection change
   */
  const handleOptionChange = (optionId: string, value: string): void => {
    setSelectedOptions(prev => ({
      ...prev,
      [optionId]: value
    }));
  };

  const handleAddToCart = (): void => {
    if (!currentVariant) {
      console.error('No variant selected');
      return;
    }

    const cartItem = {
      variantId: currentVariant.id,
      productName: product.name,
      options: selectedOptions,
      price: displayPrice,
      quantity: quantity,
      imageUrl: displayImage
    };

    // You'll need more complex logic to merge/update quantities,
    // but this is the simple "add" implementation.
    setCartItems(prevCart => [...prevCart, cartItem]);

    setShowToast(true);
    
    // Auto-hide after 2.5 seconds
    setTimeout(() => {
      setShowToast(false);
    }, 2500);
  };

  return (
    <div className={styles.productGrid}>
      <div className={styles.imageColumn}>
        <ProductImage imageUrl={displayImage} altText={product.name} />
      </div>
      <div className={styles.configColumn}>
        <h1 className={styles.productTitle}>{product.name}</h1>
        <p className={styles.productDescription}>{product.description}</p>

        <div className={styles.optionGroupContainer}>
          {product.options.map((option) => (
            <OptionSelector
              key={option.id}
              option={option}
              selectedOption={selectedOptions[option.id]}
              onOptionSelect={handleOptionChange}
            />
          ))}
        </div>

        <QuantitySelector quantity={quantity} onQuantityChange={setQuantity} />

        <StickyCTA
          price={totalPrice}
          onAddToCart={handleAddToCart}
          disabled={!currentVariant} // Pass down the disabled state
        />

      </div>
      <Toast 
        isVisible={showToast} 
        message={`Added ${quantity} item(s) to cart`} 
      />
    </div>
  );
}