import { describe, expect, it } from "vitest";
import { analyzeWholeFood } from "../src/domain/wholeFood";

describe("whole-food strictness", () => {
  it("flags processed foods in strict mode", () => {
    const result = analyzeWholeFood("potato chips", "strict");
    expect(result.warning).toContain("Processed");
    expect(result.swap).toBe("air-popped popcorn");
  });

  it("is less strict in balanced mode", () => {
    const result = analyzeWholeFood("frozen pizza", "balanced");
    expect(result.warning).toBeUndefined();
  });

  it("allows all in off mode", () => {
    const result = analyzeWholeFood("soda", "off");
    expect(result.warning).toBeUndefined();
  });
});
