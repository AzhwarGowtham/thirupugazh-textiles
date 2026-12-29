"use client";
import { createContext, useCallback, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";
import type { CartItem, Product } from "@/lib/types";

type Ctx = {
  items: CartItem[];
  count: number;
  total: number;
  add: (p: Product, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const KEY = "tt-cart";
const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => { listeners.delete(cb); window.removeEventListener("storage", cb); };
};
const read = () => localStorage.getItem(KEY) || "[]";
const write = (items: CartItem[]) => {
  localStorage.setItem(KEY, JSON.stringify(items));
  listeners.forEach((l) => l());
};

const CartCtx = createContext<Ctx>(null as unknown as Ctx);
export const useCart = () => useContext(CartCtx);

export function CartProvider({ children }: { children: ReactNode }) {
  const raw = useSyncExternalStore(subscribe, read, () => "[]");
  const items = useMemo<CartItem[]>(() => { try { return JSON.parse(raw); } catch { return []; } }, [raw]);

  const add = useCallback((p: Product, qty = 1) => {
    const cur: CartItem[] = JSON.parse(read());
    const found = cur.find((i) => i.id === p.id);
    write(found
      ? cur.map((i) => (i.id === p.id ? { ...i, qty: i.qty + qty } : i))
      : [...cur, { id: p.id, name: p.name, price: p.price, image: p.images?.[0], color: p.color, qty }]);
  }, []);
  const setQty = useCallback((id: string, qty: number) =>
    write((JSON.parse(read()) as CartItem[]).map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i))), []);
  const remove = useCallback((id: string) => write((JSON.parse(read()) as CartItem[]).filter((i) => i.id !== id)), []);
  const clear = useCallback(() => write([]), []);

  const count = items.reduce((n, i) => n + i.qty, 0);
  const total = items.reduce((n, i) => n + i.qty * i.price, 0);

  return <CartCtx.Provider value={{ items, count, total, add, setQty, remove, clear }}>{children}</CartCtx.Provider>;
}
