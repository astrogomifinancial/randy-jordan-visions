import { describe, expect, it } from "vitest";
import { photosForCategory } from "./site";

describe("Nature portfolio placement", () => {
  it("shows both supplied photos under Nature", () => {
    expect(photosForCategory("Nature")).toHaveLength(2);
  });
  it("shows both supplied photos under All", () => {
    expect(photosForCategory()).toHaveLength(2);
  });
  it.each(["Events", "Worship", "Portraits"] as const)("does not add Nature photos to %s", (category) => {
    expect(photosForCategory(category)).toHaveLength(0);
  });
  it("keeps the lake sunset first as the category cover", () => {
    expect(photosForCategory("Nature")[0]?.src).toContain("nature-sunset-middle-georgia-01.jpg");
  });
});