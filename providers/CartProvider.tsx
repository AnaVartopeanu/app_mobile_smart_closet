import React, { createContext, useContext, useMemo, useState, PropsWithChildren } from "react";
import { Post } from "../posts/mockApi";

type CartItem = Post & { qty: number };
type CartCtx = {
  items: CartItem[];
  add: (p: Post) => void;
  remove: (id: string) => void;
  clear: () => void;
  total: number;
};
const CartContext = createContext<CartCtx>(null as any);
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }: PropsWithChildren) => {
  const [items, set] = useState<CartItem[]>([]);
  const add = (p: Post) => set((it) => {
    const idx = it.findIndex(x => x.id === p.id);
    if (idx >= 0) { const copy = [...it]; copy[idx] = { ...copy[idx], qty: copy[idx].qty + 1 }; return copy; }
    return [...it, { ...p, qty: 1 }];
  });
  const remove = (id: string) => set((it) => it.filter(x => x.id !== id));
  const clear = () => set([]);
  const total = useMemo(() => items.reduce((s, it) => s + it.price * it.qty, 0), [items]);

  return <CartContext.Provider value={{ items, add, remove, clear, total }}>{children}</CartContext.Provider>;
};
