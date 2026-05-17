'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface FavoritesContextType {
  favorites: number[]; // Guarda um array com os IDs dos animes favoritados
  toggleFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<number[]>([]);

  // Carrega os favoritos do localStorage assim que a página abre
  useEffect(() => {
    const storedFavorites = localStorage.getItem('@animeverse:favorites');
    if (storedFavorites) {
      setFavorites(JSON.parse(storedFavorites));
    }
  }, []);

  // Adiciona ou remove o anime da lista e salva no localStorage
  const toggleFavorite = (id: number) => {
    setFavorites((prev) => {
      const isAlreadyFav = prev.includes(id);
      const updated = isAlreadyFav ? prev.filter((favId) => favId !== id) : [...prev, id];
      
      localStorage.setItem('@animeverse:favorites', JSON.stringify(updated));
      return updated;
    });
  };

  const isFavorite = (id: number) => favorites.includes(id);

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites deve ser usado dentro de um FavoritesProvider');
  }
  return context;
}