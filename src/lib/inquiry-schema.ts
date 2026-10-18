import { z } from "zod";

export const contactGroups = ["Photography", "Video", "Editing", "Marketing", "Retainer", "Custom Quote"] as const;
export const inquirySchema = z.object({
  kind: z.enum(["pricing-guide", "contact"]),
  fullName: z.string().trim().min(2).max(100).regex(/^[^\r\n]+$/),
  email: z.string().trim().email().max(255),
  planning: z.string().trim().max(3000).default(""),
  projectType: z.enum(contactGroups).optional(),
  phone: z.string().trim().max(30).default(""),
  date: z.string().max(10).default(""),
  location: z.string().trim().max(300).default(""),
  budget: z.string().max(40).default("Not sure yet"),
  website: z.string().max(0).default(""),
}).superRefine((d, ctx) => {
  if (d.kind === "contact" && (!d.projectType || !d.planning)) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Choose a project type and tell us about your project." });
  }
});
export type InquiryInput = z.infer<typeof inquirySchema>;

// Add the supplied PDF asset URL here when Randy uploads the pricing sheet.
export const pricingGuideUrl: string | null = null;