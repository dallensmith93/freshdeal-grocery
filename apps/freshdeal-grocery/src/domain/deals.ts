import { DealEntry } from "./types";

export const calculatePricePerUnit = (price: number, unitAmount: number): number => {
  if (unitAmount <= 0) {
    return Number.POSITIVE_INFINITY;
  }
  return Number((price / unitAmount).toFixed(4));
};

export const createDealEntry = (deal: Omit<DealEntry, "pricePerUnit" | "id" | "capturedAt">): DealEntry => ({
  ...deal,
  id: crypto.randomUUID(),
  capturedAt: new Date().toISOString(),
  pricePerUnit: calculatePricePerUnit(deal.price, deal.unitAmount)
});

export const findBestDeal = (itemName: string, deals: DealEntry[]): DealEntry | null => {
  const matching = deals.filter((deal) => deal.itemName.toLowerCase() === itemName.toLowerCase());
  if (!matching.length) {
    return null;
  }
  return matching.reduce((best, current) => (current.pricePerUnit < best.pricePerUnit ? current : best));
};
