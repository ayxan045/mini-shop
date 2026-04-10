import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { CartItem, Product } from '../types';

interface CartState { items: CartItem[] }

type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; size: string; color: string; colorHex: string; multiplier: number } }
  | { type: 'REMOVE_ITEM'; payload: { productId: number; size: string; color: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: number; size: string; color: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'LOAD_CART'; payload: CartItem[] };

interface CartContextValue {
  items: CartItem[];
  addToCart: (product: Product, size: string, color: string, colorHex: string, multiplier: number) => void;
  removeFromCart: (productId: number, size: string, color: string) => void;
  updateQuantity: (productId: number, size: string, color: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, size, color, colorHex, multiplier } = action.payload;
      const existingIndex = state.items.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === size && item.selectedColor === color
      );
      if (existingIndex >= 0) {
        const updated = [...state.items];
        updated[existingIndex] = { ...updated[existingIndex], quantity: updated[existingIndex].quantity + 1 };
        return { items: updated };
      }
      return {
        items: [...state.items, {
          product, quantity: 1,
          selectedSize: size, selectedColor: color,
          selectedColorHex: colorHex, priceMultiplier: multiplier,
        }],
      };
    }
    case 'REMOVE_ITEM':
      return {
        items: state.items.filter((item) =>
          !(item.product.id === action.payload.productId &&
            item.selectedSize === action.payload.size &&
            item.selectedColor === action.payload.color)
        ),
      };
    case 'UPDATE_QUANTITY': {
      const { productId, size, color, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          items: state.items.filter((item) =>
            !(item.product.id === productId && item.selectedSize === size && item.selectedColor === color)
          ),
        };
      }
      return {
        items: state.items.map((item) =>
          item.product.id === productId && item.selectedSize === size && item.selectedColor === color
            ? { ...item, quantity }
            : item
        ),
      };
    }
    case 'CLEAR_CART': return { items: [] };
    case 'LOAD_CART': return { items: action.payload };
    default: return state;
  }
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  useEffect(() => {
    try {
      const saved = localStorage.getItem('mini-shop-cart');
      if (saved) dispatch({ type: 'LOAD_CART', payload: JSON.parse(saved) });
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    localStorage.setItem('mini-shop-cart', JSON.stringify(state.items));
  }, [state.items]);

  const addToCart = (product: Product, size: string, color: string, colorHex: string, multiplier: number) => {
    dispatch({ type: 'ADD_ITEM', payload: { product, size, color, colorHex, multiplier } });
  };
  const removeFromCart = (productId: number, size: string, color: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { productId, size, color } });
  };
  const updateQuantity = (productId: number, size: string, color: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, size, color, quantity } });
  };
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = state.items.reduce((sum, item) => {
    const discounted = item.product.price * (1 - item.product.discountPercentage / 100);
    return sum + discounted * (item.priceMultiplier ?? 1) * item.quantity;
  }, 0);

  return (
    <CartContext.Provider value={{ items: state.items, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
