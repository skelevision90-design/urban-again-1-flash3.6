import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number;
  purchaseOption: 'one-time' | 'subscribe';
  frequencyDays?: number;
}

interface CartContextType {
  cart: CartItem[];
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product, quantity?: number, purchaseOption?: 'one-time' | 'subscribe') => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  itemCount: number;
  freeShippingThreshold: number;
  promoCode: string;
  applyPromoCode: (code: string) => boolean;
  promoDiscountAmount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'urban_vital_cart_v1';
const FREE_SHIPPING_THRESHOLD = 999; // Free shipping above ₹999

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [promoDiscountRate, setPromoDiscountRate] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [cart]);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const addToCart = (product: Product, quantity = 1, purchaseOption: 'one-time' | 'subscribe' = 'one-time') => {
    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id && item.purchaseOption === purchaseOption);
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex].quantity += quantity;
        return next;
      } else {
        return [...prev, { product, quantity, purchaseOption }];
      }
    });
    openCart();
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item => item.product.id === productId ? { ...item, quantity } : item));
  };

  const clearCart = () => {
    setCart([]);
  };

  const applyPromoCode = (code: string): boolean => {
    const clean = code.trim().toUpperCase();
    if (clean === 'ROOTS10' || clean === 'NOURISH10') {
      setPromoCode(clean);
      setPromoDiscountRate(0.10); // 10% off
      return true;
    } else if (clean === 'HEALTH20' || clean === 'KIDS20') {
      setPromoCode(clean);
      setPromoDiscountRate(0.20); // 20% off
      return true;
    }
    return false;
  };

  // Subtotal calculation
  const subtotal = cart.reduce((sum, item) => {
    const itemPrice = item.purchaseOption === 'subscribe' ? Math.round(item.product.price * 0.85) : item.product.price;
    return sum + (itemPrice * item.quantity);
  }, 0);

  // Multi-item bundle discounts (Automatic)
  const totalItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  let bundleDiscountRate = 0;
  if (totalItemCount >= 4) {
    bundleDiscountRate = 0.20; // 20% off 4+ items
  } else if (totalItemCount >= 2) {
    bundleDiscountRate = 0.10; // 10% off 2+ items
  }

  const bundleDiscountAmount = Math.round(subtotal * bundleDiscountRate);
  const promoDiscountAmount = Math.round((subtotal - bundleDiscountAmount) * promoDiscountRate);
  const discount = bundleDiscountAmount + promoDiscountAmount;

  const afterDiscount = subtotal - discount;
  const shippingFee = afterDiscount >= FREE_SHIPPING_THRESHOLD || cart.length === 0 ? 0 : 79;
  const total = afterDiscount + shippingFee;

  return (
    <CartContext.Provider
      value={{
        cart,
        isCartOpen,
        openCart,
        closeCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        subtotal,
        discount,
        shippingFee,
        total,
        itemCount: totalItemCount,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        promoCode,
        applyPromoCode,
        promoDiscountAmount
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
};
