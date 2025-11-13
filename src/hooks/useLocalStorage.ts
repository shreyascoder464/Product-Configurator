// hooks/useLocalStorage.ts

'use client';

import { useState, useEffect, Dispatch, SetStateAction } from 'react';

/**
 * Production-ready hook for persisting state to localStorage
 * Handles SSR hydration and type safety
 * 
 * @param key - localStorage key
 * @param initialValue - Default value if no stored value exists
 * @returns Tuple of [storedValue, setValue] similar to useState
 * 
 * @example
 * const [cart, setCart] = useLocalStorage<CartItem[]>('cart', []);
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, Dispatch<SetStateAction<T>>] {
  // State to store our value
  // Pass initial state function to useState so logic is only executed once
  const [storedValue, setStoredValue] = useState<T>(() => {
    // Server-side rendering: return initial value
    if (typeof window === 'undefined') {
      return initialValue;
    }

    try {
      // Get from local storage by key
      const item = window.localStorage.getItem(key);
      // Parse stored json or return initialValue
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch (error) {
      // If error, return initial value
      console.error(`Error loading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // State to track if we're on the client (hydration complete)
  const [isClient, setIsClient] = useState(false);

  // Set isClient to true after hydration
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Return a wrapped version of useState's setter function that
  // persists the new value to localStorage
  const setValue: Dispatch<SetStateAction<T>> = (value) => {
    try {
      // Allow value to be a function (like useState)
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      
      // Save state
      setStoredValue(valueToStore);
      
      // Save to local storage (only on client)
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error(`Error saving to localStorage key "${key}":`, error);
    }
  };

  // Sync state when localStorage changes in another tab/window
  useEffect(() => {
    if (!isClient) return;

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.newValue !== null) {
        try {
          setStoredValue(JSON.parse(e.newValue) as T);
        } catch (error) {
          console.error(`Error parsing localStorage change for key "${key}":`, error);
        }
      }
    };

    // Listen for changes in other tabs/windows
    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [key, isClient]);

  return [storedValue, setValue];
}

/**
 * Helper function to remove an item from localStorage
 * @param key - localStorage key to remove
 */
export function removeFromLocalStorage(key: string): void {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error);
    }
  }
}

/**
 * Helper function to clear all localStorage
 */
export function clearLocalStorage(): void {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.clear();
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  }
}