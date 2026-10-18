import { describe, expect, it } from "vitest";
import { contactGroups, inquirySchema, pricingGuideUrl } from "./inquiry-schema";

describe("Inquiry rules", () => {
  it("accepts a pricing guide request with only name and email", () => {
    expect(inquirySchema.safeParse({ kind: "pricing-guide", fullName: "Test Visitor", email: "visitor@example.com" }).success).toBe(true);
  });
  it("allows only the six supplied contact groups", () => {
    expect(contactGroups).toEqual(["Photography", "Video", "Editing", "Marketing", "Retainer", "Custom Quote"]);
    expect(inquirySchema.safeParse({ kind: "contact", fullName: "Test Visitor", email: "visitor@example.com", projectType: "Music Videos", planning: "A film" }).success).toBe(false);
  });
  it("defaults optional budget to Not sure yet", () => {
    expect(inquirySchema.parse({ kind: "contact", fullName: "Test Visitor", email: "visitor@example.com", projectType: "Video", planning: "A film" }).budget).toBe("Not sure yet");
  });
  it("has no fabricated pricing PDF", () => {
    expect(pricingGuideUrl).toBeNull();
  });
  it("rejects invalid emails and header injection", () => {
    expect(inquirySchema.safeParse({ kind: "pricing-guide", fullName: "Visitor", email: "invalid" }).success).toBe(false);
    expect(inquirySchema.safeParse({ kind: "pricing-guide", fullName: "Visitor\r\nBcc: attacker", email: "visitor@example.com" }).success).toBe(false);
  });
});