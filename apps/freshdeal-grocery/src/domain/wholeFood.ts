import { GroceryItem, WholeFoodStrictness } from "./types";

const processedRules = [
  { keyword: "chips", swap: "air-popped popcorn" },
  { keyword: "soda", swap: "sparkling water" },
  { keyword: "frozen pizza", swap: "whole-wheat flatbread + veggies" },
  { keyword: "candy", swap: "fruit + nuts" }
];

export const analyzeWholeFood = (name: string, strictness: WholeFoodStrictness): { warning?: string; swap?: string } => {
  if (strictness === "off") {
    return {};
  }
  const lower = name.toLowerCase();
  const hit = processedRules.find((rule) => lower.includes(rule.keyword));
  if (!hit) {
    return {};
  }
  if (strictness === "balanced" && hit.keyword === "frozen pizza") {
    return {};
  }
  return {
    warning: `Processed item detected: ${hit.keyword}`,
    swap: hit.swap
  };
};

export const enrichItemForStrictness = (item: GroceryItem, strictness: WholeFoodStrictness): GroceryItem => {
  const check = analyzeWholeFood(item.name, strictness);
  return {
    ...item,
    processedWarning: check.warning,
    suggestedSwap: check.swap
  };
};
