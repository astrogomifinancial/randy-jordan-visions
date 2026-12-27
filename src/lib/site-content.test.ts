import { describe, expect, it } from "vitest";
import { getService, lowestPriceLabel } from "./booking-pricing";
import { business, meta, SITE_URL } from "./meta";

const sources = import.meta.glob(["/src/**/*.{ts,tsx}", "!/src/**/*.test.ts"], { eager: true, query: "?raw", import: "default" }) as Record<string, string>;

describe("site content", () => {
  it("does not offer weddings anywhere", () => {
    expect(Object.keys(sources).length).toBeGreaterThan(20);
    expect(Object.entries(sources).filter(([, text]) => /wedding/i.test(text)).map(([file]) => file)).toEqual([]);
    expect(getService("wedding-highlight-edit")).toBeUndefined();
  });
  it("shows the lowest price per group", () => {
    expect(lowestPriceLabel("Photography")).toMatch(/^From \$150/);
    expect(lowestPriceLabel("Video")).toBe("From $300");
    expect(lowestPriceLabel("Editing")).toBe("From $75 per video");
    expect(lowestPriceLabel("Retainer")).toBe("$500/mo");
  });
  it("gives each page one official address and a share image", () => {
    const m = meta("Book", "x", "/book");
    expect(m.links).toEqual([{ rel: "canonical", href: `${SITE_URL}/book` }]);
    expect(m.meta).toContainEqual({ property: "og:url", content: `${SITE_URL}/book` });
    expect(business.priceRange).toBe("$75-$1500");
  });
});
