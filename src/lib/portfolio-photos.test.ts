import { describe, expect, it } from "vitest";
import { albumPhotos, photosForCategory } from "./site";

describe("Portfolio placement", () => {
  it("shows both supplied photos under Nature", () => {
    expect(photosForCategory("Nature")).toHaveLength(2);
  });
  it("shows all five remaining Invest Fest photos under Events", () => {
    expect(photosForCategory("Events")).toHaveLength(7);
    expect(albumPhotos("invest-fest-2026")).toHaveLength(5);
  });
  it("shows every supplied photo under All", () => {
    expect(photosForCategory()).toHaveLength(9);
  });
  it.each(["Worship", "Portraits"] as const)("adds nothing to %s", (category) => {
    expect(photosForCategory(category)).toHaveLength(0);
  });
  it("keeps the lake sunset first as the Nature cover", () => {
    expect(photosForCategory("Nature")[0]?.src).toContain("nature-the-golden-hour-middle-georgia.png");
  });
  it("keeps the tree-line sunset second", () => {
    expect(photosForCategory("Nature")[1]?.src).toContain("nature-the-suns-signature-middle-georgia.png");
  });
  it("retains each supplied Nature photo's original dimensions", () => {
    expect(photosForCategory("Nature").map(({ width, height }) => [width, height])).toEqual([[1920, 1079], [1920, 1280]]);
  });
  it("uses the Fourva Tech group shot as the Events cover", () => {
    expect(photosForCategory("Events")[0]?.src).toContain("invest-fest-2026-02.jpg");
  });
  it("keeps each new shoot album to its own single photo", () => {
    expect(albumPhotos("team-bbe-atlanta")).toHaveLength(1);
    expect(albumPhotos("next-level-motivation")).toHaveLength(1);
  });
  it("keeps the grainy eight-women photo out of the portfolio", () => {
    expect(photosForCategory().some((photo) => photo.src.includes("invest-fest-2026-01"))).toBe(false);
  });
});