'use client';

import { ProductOption } from '@/types/product';
import styles from '../../app/product/[slug]/ProductPage.module.css';

interface OptionSelectorProps {
  option: ProductOption;
  selectedOption: string;
  onOptionSelect: (optionId: string, value: string) => void;
}

export default function OptionSelector({
  option,
  selectedOption,
  onOptionSelect,
}: OptionSelectorProps) {
  return (
    <div className={styles.optionGroup}>
      <label className={styles.optionLabel}>{option.name}</label>
      <div className={styles.optionButtons}>
        {option.values.map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => onOptionSelect(option.id, value)}
            data-active={selectedOption === value}
            className={styles.optionButton}
          >
            {value}
          </button>
        ))}
      </div>
    </div>
  );
}
