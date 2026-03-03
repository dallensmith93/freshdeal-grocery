import { DealEntry, GroceryItem } from "./types";
import { findBestDeal } from "./deals";

export const estimateWeeklyTotal = (items: GroceryItem[], deals: DealEntry[]): number => {
  const total = items.reduce((sum, item) => {
    const best = findBestDeal(item.name, deals);
    if (best) {
      return sum + best.pricePerUnit * item.quantity;
    }
    return sum + (item.lastPrice ?? 0) * item.quantity;
  }, 0);
  return Number(total.toFixed(2));
};
