import React, { createContext, useContext, useMemo, useState, PropsWithChildren } from "react";

type Ctx = {
  favorites: string[];                // post IDs
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
  clearFavorites: () => void;
};

const FavoritesContext = createContext<Ctx>(null as any);
export const useFavorites = () => useContext(FavoritesContext);

export function FavoritesProvider({ children }: PropsWithChildren) {
  const [favorites, setFavorites] = useState<string[]>([]);

  const isFavorite = (id: string) => favorites.includes(id);
  const toggleFavorite = (id: string) =>
    setFavorites(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  const clearFavorites = () => setFavorites([]);

  const value = useMemo(() => ({ favorites, isFavorite, toggleFavorite, clearFavorites }), [favorites]);
  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}
