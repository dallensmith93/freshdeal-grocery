import { GroceryItem, StoreSplitItem } from "../../domain/types";
import { analyzeWholeFood } from "../../domain/wholeFood";
import { WholeFoodStrictness } from "../../domain/types";
import { DealEntry } from "../../domain/types";
import { findBestDeal } from "../../domain/deals";

export interface AiAssistantService {
  mealTextToList: (mealText: string) => GroceryItem[];
  scanProcessed: (items: GroceryItem[], strictness: WholeFoodStrictness) => GroceryItem[];
  makeStoreSplitPlan: (items: GroceryItem[], deals: DealEntry[]) => StoreSplitItem[];
}

const pantrySynonyms: Record<string, string[]> = {
  tacos: ["beans", "avocado", "tomato", "onion", "corn tortillas"],
  stirfry: ["broccoli", "carrots", "brown rice", "tofu"],
  oatmeal: ["rolled oats", "banana", "almonds"]
};

export const createMockAiAssistant = (): AiAssistantService => ({
  mealTextToList: (mealText) => {
    const lower = mealText.toLowerCase();
    const picked = Object.entries(pantrySynonyms).find(([keyword]) => lower.includes(keyword));
    const ingredients = picked?.[1] ?? lower.split(/[+,]/).map((value) => value.trim()).filter(Boolean);
    return ingredients.map((name, index) => ({
      id: `ai_${index}_${name}`,
      name,
      category: "ai-suggested",
      quantity: 1,
      unit: "unit"
    }));
  },
  scanProcessed: (items, strictness) => items.map((item) => {
    const result = analyzeWholeFood(item.name, strictness);
    return { ...item, processedWarning: result.warning, suggestedSwap: result.swap };
  }),
  makeStoreSplitPlan: (items, deals) => items.map((item) => {
    const best = findBestDeal(item.name, deals);
    return {
      itemName: item.name,
      store: best?.store ?? "primary-store",
      reason: best ? `Best unit price $${best.pricePerUnit}/${best.unitLabel}` : "No deal history"
    };
  })
});
