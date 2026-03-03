import { describe, expect, it } from "vitest";
import { hashEmailToUserId } from "../src/auth/userId";
import { scopedStorageKey } from "../src/auth/sessionScope";

describe("auth partitioning", () => {
  it("creates stable user id for normalized email", () => {
    expect(hashEmailToUserId("User@Example.com")).toBe(hashEmailToUserId("user@example.com"));
  });

  it("partitions keys by user", () => {
    const keyA = scopedStorageKey("freshdeal:state:app", "u_a");
    const keyB = scopedStorageKey("freshdeal:state:app", "u_b");
    expect(keyA).not.toBe(keyB);
    expect(keyA).toContain("u_a");
  });
});
