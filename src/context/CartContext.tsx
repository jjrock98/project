// src/context/CartContext.tsx
import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import type { CartItem, Product } from '../types';

interface CartContextValue {
  items: CartItem[];
  addItem: (product: Product, type: 'dozen' | 'halfDozen') => void;
  removeItem: (productId: string, type: 'dozen' | 'halfDozen') => void;
  updateQuantity: (productId: string, type: 'dozen' | 'halfDozen', qty: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  // Inicializamos con lo que haya en localStorage para no perder el pedido
  const [items, setItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const addItem = useCallback((product: Product, type: 'dozen' | 'halfDozen') => {
    const price = type === 'dozen' ? product.priceDozen : product.priceHalfDozen;
    const label = type === 'dozen' ? 'Docena' : 'Media Docena';
    
    setItems(prev => {
      const existing = prev.find(i => i.product._id === product._id && i.type === type);
      if (existing) {
        return prev.map(i =>
          i.product._id === product._id && i.type === type
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, quantity: 1, type, unitPrice: price, label }];
    });
  }, []);

  const removeItem = useCallback((productId: string, type: 'dozen' | 'halfDozen') => {
    setItems(prev => prev.filter(i => !(i.product._id === productId && i.type === type)));
  }, []);

  const updateQuantity = useCallback((productId: string, type: 'dozen' | 'halfDozen', qty: number) => {
    if (qty <= 0) {
      setItems(prev => prev.filter(i => !(i.product._id === productId && i.type === type)));
    } else {
      setItems(prev =>
        prev.map(i =>
          i.product._id === productId && i.type === type ? { ...i, quantity: qty } : i
        )
      );
    }
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}