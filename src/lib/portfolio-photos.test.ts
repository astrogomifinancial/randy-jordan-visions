import { describe, expect, it } from "vitest";
import { albumPhotos, photosForCategory, featuredPhotos } from "./site";

describe("Portfolio placement", () => {
  it("shares real photos in the requested homepage order, omitting missing Fire on the Steps", () => {
    expect(featuredPhotos.map((p) => p.category)).toEqual(["Events", "Portraits", "Nature", "Events", "Nature", "Nature"]);
    expect(featuredPhotos.map((p) => p.src.split("/").pop())).toEqual([
      "invest-fest-2026-fourva-tech-color.jpg", "portraits-democracy-got-soul-warner-robins.jpg",
      "nature-the-golden-hour-middle-georgia.png", "invest-fest-2026-man-of-destiny.jpg",
      "nature-lights-above-the-fence-augusta.jpg", "nature-the-eagles-view-georgia.jpg",
    ]);
    expect(featuredPhotos.every((p) => photosForCategory().includes(p))).toBe(true);
  });
  it("keeps the two replaced unedited Invest Fest photos out", () => {
    expect(albumPhotos("invest-fest-2026").some((p) => /invest-fest-2026-0[24]\./.test(p.src))).toBe(false);
  });
  it("shows all four supplied photos under Nature", () => {
    expect(photosForCategory("Nature")).toHaveLength(4);
  });
  it("shows all seven Invest Fest photos under Events", () => {
    expect(photosForCategory("Events")).toHaveLength(7);
    expect(albumPhotos("invest-fest-2026")).toHaveLength(7);
  });
  it("shows every supplied photo under All", () => {
    expect(photosForCategory()).toHaveLength(12);
  });
  it.each(["Worship"] as const)("adds nothing to %s", (category) => {
    expect(photosForCategory(category)).toHaveLength(0);
  });
  it("keeps the lake sunset first as the Nature cover", () => {
    expect(photosForCategory("Nature")[0]?.src).toContain("nature-the-golden-hour-middle-georgia.png");
  });
  it("keeps the tree-line sunset second", () => {
    expect(photosForCategory("Nature")[1]?.src).toContain("nature-the-suns-signature-middle-georgia.png");
  });
  it("adds Lights Above the Fence last, at its original dimensions", () => {
    const lights = photosForCategory("Nature")[2];
    expect(lights?.src).toContain("nature-lights-above-the-fence-augusta.jpg");
    expect(lights).toMatchObject({ width: 1280, height: 1920, embeddedTitle: true, watermark: "bottom-right" });
    expect(lights?.caption).toBe("Lights Above the Fence | Nature | Augusta, GA");
    expect(lights?.alt).toContain("church steeple");
    expect(lights?.description).toContain("beyond the fence");
  });
  it("retains each supplied Nature photo's original dimensions", () => {
    expect(photosForCategory("Nature").map(({ width, height }) => [width, height])).toEqual([[1920, 1079], [1920, 1280], [1280, 1920], [1440, 1920]]);
  });
  it("uses the edited Fourva Tech photo as the Events cover", () => {
    expect(photosForCategory("Events")[0]?.src).toContain("invest-fest-2026-fourva-tech-color.jpg");
  });
  it("places Man of Destiny right after the album cover", () => {
    expect(albumPhotos("invest-fest-2026")[1]?.caption).toBe("Man of Destiny | Invest Fest 2026");
  });
  it("gives both Fourva Tech photos the Fourva Tech caption", () => {
    const fourva = albumPhotos("invest-fest-2026").filter((photo) => photo.src.includes("fourva-tech"));
    expect(fourva).toHaveLength(2);
    expect(fourva.every((photo) => photo.caption === "Fourva Tech | Invest Fest 2026")).toBe(true);
  });
  it("keeps the edited photos' full banners and original dimensions", () => {
    expect(albumPhotos("invest-fest-2026").map(({ width, height }) => [width, height]))
      .toContainEqual([1506, 1920]);
    expect(albumPhotos("invest-fest-2026").map(({ width, height }) => [width, height]))
      .toContainEqual([1752, 1920]);
    expect(albumPhotos("invest-fest-2026").map(({ width, height }) => [width, height]))
      .toContainEqual([1280, 1920]);
  });
  it("keeps every Events photo inside the Invest Fest 2026 album", () => {
    expect(photosForCategory("Events").every((photo) => photo.album === "invest-fest-2026")).toBe(true);
  });
  it("keeps the grainy eight-women photo out of the portfolio", () => {
    expect(photosForCategory().some((photo) => photo.src.includes("invest-fest-2026-01"))).toBe(false);
  });
  it("keeps the candle booth photo out of the portfolio", () => {
    expect(photosForCategory().some((photo) => photo.src.includes("invest-fest-2026-06"))).toBe(false);
  });
  it("labels embedded-title event photos below the image, not on top of the artwork", () => {
    for (const photo of albumPhotos("invest-fest-2026")) {
      if (photo.embeddedTitle) expect(photo.belowLabel).toBeTruthy();
    }
  });
});
describe("Democracy Got Soul", () => {
  it("is in Portraits with Randy's caption at original size", async () => {
    const { photosForCategory } = await import("./site");
    const p = photosForCategory("Portraits").find((x) => x.src.includes("portraits-democracy-got-soul-warner-robins.jpg"));
    expect(p?.caption).toBe("Democracy Got Soul | Warner Robins, GA");
    expect([p?.width, p?.height]).toEqual([1280, 1920]);
  });
});

describe("The Eagle's View", () => {
  it("is in Nature with Randy's caption at original size", async () => {
    const { photosForCategory } = await import("./site");
    const p = photosForCategory("Nature").find((x) => x.src.includes("nature-the-eagles-view-georgia.jpg"));
    expect(p?.caption).toBe("The Eagle’s View | Nature | Georgia");
    expect([p?.width, p?.height]).toEqual([1440, 1920]);
  });
});
