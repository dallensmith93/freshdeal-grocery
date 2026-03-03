import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { DealEntry, GroceryItem, MealPlanDay, PantryItem, PriceHistoryPoint, WholeFoodStrictness } from "../domain/types";
import { enrichItemForStrictness } from "../domain/wholeFood";
import { createDealEntry } from "../domain/deals";
import { estimateWeeklyTotal } from "../domain/budget";
import { aiAssistantService } from "../services/ai";
import { mealPlanToGroceryList } from "../domain/phase2";
import { partitionedStorage } from "../providers/partitionedStorage";

interface AppState {
  strictness: WholeFoodStrictness;
  weeklyBudget: number;
  groceryItems: GroceryItem[];
  deals: DealEntry[];
  recents: string[];
  pantry: PantryItem[];
  mealPlan: MealPlanDay[];
  priceHistory: Record<string, PriceHistoryPoint[]>;
  setStrictness: (strictness: WholeFoodStrictness) => void;
  setWeeklyBudget: (amount: number) => void;
  addGroceryItem: (item: Omit<GroceryItem, "id">) => void;
  toggleFavorite: (id: string) => void;
  addDeal: (deal: Omit<DealEntry, "id" | "capturedAt" | "pricePerUnit">) => void;
  addPantryItem: (item: Omit<PantryItem, "id">) => void;
  setMealPlan: (mealPlan: MealPlanDay[]) => void;
  generateListFromMealPlan: () => void;
  aiGenerateFromMealText: (mealText: string) => void;
  aiScanCurrentList: () => void;
  getStoreSplitPlan: () => ReturnType<typeof aiAssistantService.makeStoreSplitPlan>;
  estimateTotal: () => number;
  resetAll: () => void;
}

const initialState = {
  strictness: "balanced" as WholeFoodStrictness,
  weeklyBudget: 150,
  groceryItems: [] as GroceryItem[],
  deals: [] as DealEntry[],
  recents: [] as string[],
  pantry: [] as PantryItem[],
  mealPlan: [] as MealPlanDay[],
  priceHistory: {} as Record<string, PriceHistoryPoint[]>
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...initialState,
      setStrictness: (strictness) => set((state) => ({
        strictness,
        groceryItems: state.groceryItems.map((item) => enrichItemForStrictness(item, strictness))
      })),
      setWeeklyBudget: (amount) => set({ weeklyBudget: amount }),
      addGroceryItem: (item) => set((state) => {
        const enriched = enrichItemForStrictness({ ...item, id: crypto.randomUUID() }, state.strictness);
        return {
          groceryItems: [...state.groceryItems, enriched],
          recents: [enriched.name, ...state.recents.filter((entry) => entry !== enriched.name)].slice(0, 12)
        };
      }),
      toggleFavorite: (id) => set((state) => ({
        groceryItems: state.groceryItems.map((item) => (item.id === id ? { ...item, isFavorite: !item.isFavorite } : item))
      })),
      addDeal: (deal) => set((state) => {
        const created = createDealEntry(deal);
        return {
          deals: [created, ...state.deals],
          priceHistory: {
            ...state.priceHistory,
            [created.itemName]: [...(state.priceHistory[created.itemName] ?? []), { date: created.capturedAt, price: created.pricePerUnit }].slice(-24)
          }
        };
      }),
      addPantryItem: (item) => set((state) => ({ pantry: [...state.pantry, { ...item, id: crypto.randomUUID() }] })),
      setMealPlan: (mealPlan) => set({ mealPlan }),
      generateListFromMealPlan: () => set((state) => ({
        groceryItems: [...state.groceryItems, ...mealPlanToGroceryList(state.mealPlan, state.pantry)]
      })),
      aiGenerateFromMealText: (mealText) => set((state) => ({
        groceryItems: [...state.groceryItems, ...aiAssistantService.mealTextToList(mealText).map((item) => enrichItemForStrictness(item, state.strictness))]
      })),
      aiScanCurrentList: () => set((state) => ({
        groceryItems: aiAssistantService.scanProcessed(state.groceryItems, state.strictness)
      })),
      getStoreSplitPlan: () => aiAssistantService.makeStoreSplitPlan(get().groceryItems, get().deals),
      estimateTotal: () => estimateWeeklyTotal(get().groceryItems, get().deals),
      resetAll: () => set(initialState)
    }),
    {
      name: "app",
      storage: createJSONStorage(() => partitionedStorage)
    }
  )
);
