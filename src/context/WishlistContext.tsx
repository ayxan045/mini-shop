import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, WishlistItem } from '../types';

interface WishlistContextValue {
  wishlistItems: WishlistItem[];
  toggleWishlist: (product: Product, size: string, color: string, colorHex: string, multiplier: number) => void;
  isWishlisted: (productId: number) => boolean;
}

const WishlistContext = createContext<WishlistContextValue | undefined>(undefined);

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>(() => {
    try {
      const saved = localStorage.getItem('mini-shop-wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('mini-shop-wishlist', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const toggleWishlist = (
    product: Product, size: string, color: string, colorHex: string, multiplier: number
  ) => {
    setWishlistItems((prev) => {
      const exists = prev.find((w) => w.product.id === product.id);
      if (exists) return prev.filter((w) => w.product.id !== product.id);
      return [...prev, { product, selectedSize: size, selectedColor: color, selectedColorHex: colorHex, priceMultiplier: multiplier }];
    });
  };

  const isWishlisted = (productId: number) =>
    wishlistItems.some((w) => w.product.id === productId);

  return (
    <WishlistContext.Provider value={{ wishlistItems, toggleWishlist, isWishlisted }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
};
