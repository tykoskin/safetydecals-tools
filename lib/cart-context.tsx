"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { calculatePrice } from "@/lib/pricing";
import type { CartItem, CutStyle, MaterialId } from "@/lib/types";

const STORAGE_KEY = "sd-cart-v1";

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  addItem: (item: Omit<CartItem, "id" | "unitPrice"> & { unitPrice?: number }) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function reprice(item: CartItem, quantity: number): CartItem {
  const quote = calculatePrice({
    width: item.width,
    height: item.height,
    quantity,
    material: item.material,
    cut: item.cut,
  });
  return { ...item, quantity, unitPrice: quote.unitPrice };
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      setItems([]);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const addItem = useCallback(
    (item: Omit<CartItem, "id" | "unitPrice"> & { unitPrice?: number }) => {
      const quote = calculatePrice({
        width: item.width,
        height: item.height,
        quantity: item.quantity,
        material: item.material as MaterialId,
        cut: item.cut as CutStyle,
      });
      const next: CartItem = {
        ...item,
        id: `${item.sku}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        unitPrice: item.unitPrice ?? quote.unitPrice,
      };
      setItems((current) => [...current, next]);
    },
    [],
  );

  const updateQuantity = useCallback((id: string, quantity: number) => {
    setItems((current) =>
      current.map((item) => (item.id === id ? reprice(item, Math.max(1, quantity)) : item)),
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    return {
      items,
      itemCount,
      subtotal: Math.round(subtotal * 100) / 100,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    };
  }, [items, addItem, updateQuantity, removeItem, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
