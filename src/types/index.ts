// Types for the Wardrobe AI application

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  gender?: string;
  location?: string;
  stylePreferences?: string[];
  favoriteColors?: string[];
  favoriteCategories?: string[];
  preferredOccasions?: string[];
  createdAt: string;
}

export interface ClothingItem {
  id: string;
  name: string;
  category: ClothingCategory;
  color: string;
  season?: Season[];
  occasion?: Occasion[];
  imageUrl: string;
  isFavorite: boolean;
  timesWorn: number;
  dateAdded: string;
  lastWorn?: string;
}

export type ClothingCategory = 
  | 'tops'
  | 'bottoms'
  | 'dresses'
  | 'shoes'
  | 'accessories'
  | 'outerwear';

export type Season = 'summer' | 'monsoon' | 'winter' | 'all';

export type Occasion = 
  | 'casual'
  | 'college'
  | 'work'
  | 'date-night'
  | 'party'
  | 'traditional'
  | 'travel'
  | 'evening';

export interface Outfit {
  id: string;
  name: string;
  items: ClothingItem[];
  occasion?: Occasion;
  season?: Season;
  isFavorite: boolean;
  createdAt: string;
  imageUrl?: string;
}

export interface StyleSuggestion {
  id: string;
  title: string;
  description: string;
  outfit: Outfit;
  occasion: Occasion;
  confidence: number;
}

export interface WardrobeStats {
  totalItems: number;
  totalOutfits: number;
  totalFavorites: number;
  recentlyWorn: number;
}

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}

