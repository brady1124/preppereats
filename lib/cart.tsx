"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProduct } from "./products";

export type CartLine = { slug: string; qty: number };

type CartState = {
  lines: CartLine[];
  count: number;
  subtotal: number; // cents
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
  ready: boolean;
};

const CartContext = createContext<CartState | null>(null);
const KEY = "pe-cart-v1";
const MAX_QTY = 24;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartLine[];
        setLines(parsed.filter((l) => getProduct(l.slug) && l.qty > 0));
      }
    } catch {
      /* storage unavailable: start with an empty cart */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {
      /* ignore */
    }
  }, [lines, ready]);

  const setQty = useCallback((slug: string, qty: number) => {
    setLines((prev) => {
      const q = Math.max(0, Math.min(MAX_QTY, Math.floor(qty)));
      if (q === 0) return prev.filter((l) => l.slug !== slug);
      const exists = prev.some((l) => l.slug === slug);
      return exists ? prev.map((l) => (l.slug === slug ? { ...l, qty: q } : l)) : [...prev, { slug, qty: q }];
    });
  }, []);

  const add = useCallback(
    (slug: string, qty = 1) => {
      setLines((prev) => {
        const cur = prev.find((l) => l.slug === slug)?.qty ?? 0;
        const q = Math.min(MAX_QTY, cur + qty);
        return cur ? prev.map((l) => (l.slug === slug ? { ...l, qty: q } : l)) : [...prev, { slug, qty: q }];
      });
    },
    [],
  );

  const remove = useCallback((slug: string) => setLines((p) => p.filter((l) => l.slug !== slug)), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartState>(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((s, l) => s + (getProduct(l.slug)?.price ?? 0) * l.qty, 0);
    return { lines, count, subtotal, add, setQty, remove, clear, ready };
  }, [lines, add, setQty, remove, clear, ready]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartState {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
