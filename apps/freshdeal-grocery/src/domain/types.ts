export type WholeFoodStrictness = "strict" | "balanced" | "off";

export interface GroceryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  isFavorite?: boolean;
  lastPrice?: number;
  processedWarning?: string;
  suggestedSwap?: string;
}

export interface DealEntry {
  id: string;
  itemName: string;
  store: string;
  price: number;
  unitAmount: number;
  unitLabel: string;
  pricePerUnit: number;
  capturedAt: string;
}

export interface PantryItem {
  id: string;
  itemName: string;
  quantity: number;
  threshold: number;
  unit: string;
}

export interface MealPlanDay {
  date: string;
  meals: string[];
}

export interface PriceHistoryPoint {
  date: string;
  price: number;
}

export interface StoreSplitItem {
  itemName: string;
  store: string;
  reason: string;
}
