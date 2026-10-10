import { describe, expect, it } from "vitest";
import { albumPhotos, photosForCategory } from "./site";

describe("Portfolio placement", () => {
  it("shows both supplied photos under Nature", () => {
    expect(photosForCategory("Nature")).toHaveLength(2);
  });
  it("shows all six Invest Fest photos under Events", () => {
    expect(photosForCategory("Events")).toHaveLength(6);
    expect(albumPhotos("invest-fest-2026")).toHaveLength(6);
  });
  it("shows every supplied photo under All", () => {
    expect(photosForCategory()).toHaveLength(8);
  });
  it.each(["Worship", "Portraits"] as const)("adds nothing to %s", (category) => {
    expect(photosForCategory(category)).toHaveLength(0);
  });
  it("keeps the lake sunset first as the Nature cover", () => {
    expect(photosForCategory("Nature")[0]?.src).toContain("nature-sunset-middle-georgia-01.jpg");
  });
  it("uses the group photo as the Events cover", () => {
    expect(photosForCategory("Events")[0]?.src).toContain("invest-fest-2026-01.jpg");
  });
});