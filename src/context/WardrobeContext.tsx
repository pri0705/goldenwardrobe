import React, { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import type { ClothingItem, Outfit, ClothingCategory } from '../types';

interface WardrobeContextType {
  items: ClothingItem[];
  outfits: Outfit[];
  addItem: (item: Omit<ClothingItem, 'id' | 'dateAdded' | 'timesWorn' | 'isFavorite'>) => void;
  removeItem: (id: string) => void;
  toggleFavoriteItem: (id: string) => void;
  addOutfit: (outfit: Omit<Outfit, 'id' | 'createdAt' | 'isFavorite'>) => void;
  removeOutfit: (id: string) => void;
  toggleFavoriteOutfit: (id: string) => void;
  getItemsByCategory: (category: ClothingCategory) => ClothingItem[];
  getFavoriteItems: () => ClothingItem[];
  getFavoriteOutfits: () => Outfit[];
}

const WardrobeContext = createContext<WardrobeContextType | undefined>(undefined);

const ITEMS_KEY = 'wardrobe_ai_items';
const OUTFITS_KEY = 'wardrobe_ai_outfits';

export function WardrobeProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ClothingItem[]>([]);
  const [outfits, setOutfits] = useState<Outfit[]>([]);

  useEffect(() => {
    try {
      const storedItems = localStorage.getItem(ITEMS_KEY);
      if (storedItems) setItems(JSON.parse(storedItems));
      const storedOutfits = localStorage.getItem(OUTFITS_KEY);
      if (storedOutfits) setOutfits(JSON.parse(storedOutfits));
    } catch { /* ignore */ }
  }, []);

  const persistItems = (newItems: ClothingItem[]) => {
    setItems(newItems);
    localStorage.setItem(ITEMS_KEY, JSON.stringify(newItems));
  };

  const persistOutfits = (newOutfits: Outfit[]) => {
    setOutfits(newOutfits);
    localStorage.setItem(OUTFITS_KEY, JSON.stringify(newOutfits));
  };

  const addItem = useCallback((item: Omit<ClothingItem, 'id' | 'dateAdded' | 'timesWorn' | 'isFavorite'>) => {
    const newItem: ClothingItem = {
      ...item,
      id: crypto.randomUUID(),
      dateAdded: new Date().toISOString(),
      timesWorn: 0,
      isFavorite: false,
    };
    setItems(prev => {
      const updated = [newItem, ...prev];
      localStorage.setItem(ITEMS_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems(prev => {
      const updated = prev.filter(i => i.id !== id);
      localStorage.setItem(ITEMS_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const toggleFavoriteItem = useCallback((id: string) => {
    setItems(prev => {
      const updated = prev.map(i => i.id === id ? { ...i, isFavorite: !i.isFavorite } : i);
      localStorage.setItem(ITEMS_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const addOutfit = useCallback((outfit: Omit<Outfit, 'id' | 'createdAt' | 'isFavorite'>) => {
    const newOutfit: Outfit = {
      ...outfit,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      isFavorite: false,
    };
    setOutfits(prev => {
      const updated = [newOutfit, ...prev];
      localStorage.setItem(OUTFITS_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const removeOutfit = useCallback((id: string) => {
    setOutfits(prev => {
      const updated = prev.filter(o => o.id !== id);
      localStorage.setItem(OUTFITS_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const toggleFavoriteOutfit = useCallback((id: string) => {
    setOutfits(prev => {
      const updated = prev.map(o => o.id === id ? { ...o, isFavorite: !o.isFavorite } : o);
      localStorage.setItem(OUTFITS_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const getItemsByCategory = useCallback((category: ClothingCategory) => {
    return items.filter(i => i.category === category);
  }, [items]);

  const getFavoriteItems = useCallback(() => items.filter(i => i.isFavorite), [items]);
  const getFavoriteOutfits = useCallback(() => outfits.filter(o => o.isFavorite), [outfits]);

  return (
    <WardrobeContext.Provider value={{
      items, outfits, addItem, removeItem, toggleFavoriteItem,
      addOutfit, removeOutfit, toggleFavoriteOutfit,
      getItemsByCategory, getFavoriteItems, getFavoriteOutfits,
    }}>
      {children}
    </WardrobeContext.Provider>
  );
}

export function useWardrobe() {
  const ctx = useContext(WardrobeContext);
  if (!ctx) throw new Error('useWardrobe must be used within WardrobeProvider');
  return ctx;
}

