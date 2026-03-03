import { describe, expect, it } from "vitest";
import { calculatePricePerUnit, findBestDeal } from "../src/domain/deals";
import { estimateWeeklyTotal } from "../src/domain/budget";

describe("deal and budget logic", () => {
  it("calculates price per unit", () => {
    expect(calculatePricePerUnit(4, 2)).toBe(2);
  });

  it("picks best deal by lowest unit price", () => {
    const best = findBestDeal("beans", [
      { id: "1", itemName: "beans", store: "A", price: 4, unitAmount: 2, unitLabel: "lb", pricePerUnit: 2, capturedAt: "2026-01-01" },
      { id: "2", itemName: "beans", store: "B", price: 3, unitAmount: 2, unitLabel: "lb", pricePerUnit: 1.5, capturedAt: "2026-01-01" }
    ]);
    expect(best?.store).toBe("B");
  });

  it("budget estimate uses best deal then last price fallback", () => {
    const total = estimateWeeklyTotal(
      [
        { id: "i1", name: "beans", category: "dry", quantity: 2, unit: "lb", lastPrice: 2.6 },
        { id: "i2", name: "banana", category: "fruit", quantity: 3, unit: "lb", lastPrice: 1 }
      ],
      [
        { id: "d1", itemName: "beans", store: "B", price: 3, unitAmount: 2, unitLabel: "lb", pricePerUnit: 1.5, capturedAt: "2026-01-01" }
      ]
    );
    expect(total).toBe(6);
  });
});
