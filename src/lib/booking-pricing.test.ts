import { describe, it, expect } from "vitest";
import { estimate } from "./booking-pricing";

describe("booking estimate", () => {
  it("session 1 wardrobe is $150", () => expect(estimate("Session", 1)).toBe("$150"));
  it("session 2 wardrobes is $225", () => expect(estimate("Session", 2)).toBe("$225"));
  it("session 3 wardrobes is $300", () => expect(estimate("Session", 3)).toBe("$300"));
  it("photography is $150/hr with 2-hour minimum", () => expect(estimate("Photography")).toContain("$150/hr · 2-hour minimum ($300+)"));
  it("film starts at $400", () => expect(estimate("Film")).toContain("From $400"));
});
