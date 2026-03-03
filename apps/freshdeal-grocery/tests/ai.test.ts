import { describe, expect, it } from "vitest";
import { createMockAiAssistant } from "../src/services/ai/assistant";

describe("AI mock", () => {
  const ai = createMockAiAssistant();

  it("generates deterministic meal list", () => {
    const list = ai.mealTextToList("tacos for dinner");
    expect(list.map((i) => i.name)).toEqual(["beans", "avocado", "tomato", "onion", "corn tortillas"]);
  });

  it("scan marks processed items", () => {
    const scanned = ai.scanProcessed([{ id: "1", name: "candy", category: "snack", quantity: 1, unit: "bag" }], "strict");
    expect(scanned[0].processedWarning).toContain("Processed");
    expect(scanned[0].suggestedSwap).toBe("fruit + nuts");
  });

  it("creates store split plan", () => {
    const plan = ai.makeStoreSplitPlan(
      [{ id: "1", name: "beans", category: "dry", quantity: 1, unit: "lb" }],
      [{ id: "d", itemName: "beans", store: "A", price: 2, unitAmount: 1, unitLabel: "lb", pricePerUnit: 2, capturedAt: "2026-01-01" }]
    );
    expect(plan[0].store).toBe("A");
  });
});
