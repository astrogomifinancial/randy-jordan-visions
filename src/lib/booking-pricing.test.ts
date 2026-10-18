import { describe, it, expect } from "vitest";
import { estimate, getService, priceLabel } from "./booking-pricing";

const label = (id: string) => {
  const service = getService(id);
  if (!service) throw new Error(`Missing service: ${id}`);
  return priceLabel(service.price);
};

describe("booking estimate", () => {
  it("session 1 wardrobe is $150", () => expect(estimate("portraits", 1)).toBe("$150"));
  it("session 2 wardrobes is $225", () => expect(estimate("portraits", 2)).toBe("$225"));
  it("session 3 wardrobes is $300", () => expect(estimate("portraits", 3)).toBe("$300"));
  it("event photography is $150/hr with 2-hour minimum", () => expect(estimate("event-photo")).toBe("From $150/hr · 2-hour minimum ($300+)"));
});

describe("starting prices", () => {
  it.each([
    ["real-estate-photo", "From $150"], ["corporate-photo", "From $200"], ["cinema-photo", "From $300"],
    ["real-estate-video", "From $300"], ["corporate-video", "From $500"], ["music-video", "From $750"],
    ["cinema-video", "From $750"], ["ai-films", "From $750"], ["commercials", "Custom quote"], ["worship-video", "From $400"],
    ["short-form-edit", "From $75 per video"], ["long-form-edit", "From $150"], ["real-estate-nature-edit", "From $100"],
    ["wedding-highlight-edit", "From $300"], ["brand-launch", "From $1,200"], ["personal-brand", "From $750"],
    ["music-rollout", "From $1,500"], ["retainer-starter", "$500/mo"], ["retainer-growth", "$900/mo"], ["retainer-premium", "$1,500/mo"],
  ])("%s is %s", (id, expected) => expect(label(id)).toBe(expected));
});
