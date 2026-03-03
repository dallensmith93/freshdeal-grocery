import { DealEntry, GroceryItem, PriceHistoryPoint, PantryItem, MealPlanDay } from "./types";

const csvEscape = (value: string | number | boolean) => {
  const text = String(value).replace(/"/g, '""');
  return `"${text}"`;
};

export const exportDealsCsv = (deals: DealEntry[]): string => {
  const header = ["itemName", "store", "price", "unitAmount", "unitLabel", "pricePerUnit", "capturedAt"];
  const rows = deals.map((deal) => [deal.itemName, deal.store, deal.price, deal.unitAmount, deal.unitLabel, deal.pricePerUnit, deal.capturedAt]);
  return [header, ...rows].map((row) => row.map(csvEscape).join(",")).join("\n");
};

export const exportGroceryCsv = (items: GroceryItem[]): string => {
  const header = ["name", "category", "quantity", "unit", "isFavorite", "lastPrice"];
  const rows = items.map((item) => [item.name, item.category, item.quantity, item.unit, !!item.isFavorite, item.lastPrice ?? ""]);
  return [header, ...rows].map((row) => row.map(csvEscape).join(",")).join("\n");
};

export const importSimpleCsvRows = (csv: string): string[][] => {
  return csv
    .trim()
    .split(/\r?\n/)
    .map((line) => line.replace(/^"|"$/g, "").split('","'));
};

export const lowStockAlerts = (pantry: PantryItem[]): PantryItem[] => pantry.filter((item) => item.quantity <= item.threshold);

export const consolidateMealQuantities = (items: GroceryItem[]): GroceryItem[] => {
  const map = new Map<string, GroceryItem>();
  items.forEach((item) => {
    const key = `${item.name.toLowerCase()}|${item.unit.toLowerCase()}`;
    const existing = map.get(key);
    if (!existing) {
      map.set(key, { ...item });
      return;
    }
    existing.quantity += item.quantity;
  });
  return [...map.values()];
};

export const mealPlanToGroceryList = (mealPlan: MealPlanDay[], pantry: PantryItem[]): GroceryItem[] => {
  const pantryNames = new Set(pantry.map((item) => item.itemName.toLowerCase()));
  const generated: GroceryItem[] = [];
  mealPlan.forEach((day) => {
    day.meals.forEach((meal) => {
      const tokenized = meal.split(/[+,]/).map((part) => part.trim()).filter(Boolean);
      tokenized.forEach((name) => {
        if (!pantryNames.has(name.toLowerCase())) {
          generated.push({
            id: crypto.randomUUID(),
            name,
            category: "meal-plan",
            quantity: 1,
            unit: "unit"
          });
        }
      });
    });
  });
  return consolidateMealQuantities(generated);
};

export const buyNowVsWait = (history: PriceHistoryPoint[]): "buy-now" | "wait" => {
  if (history.length < 3) {
    return "buy-now";
  }
  const latest = history[history.length - 1].price;
  const avg = history.reduce((sum, point) => sum + point.price, 0) / history.length;
  return latest <= avg * 0.95 ? "buy-now" : "wait";
};
