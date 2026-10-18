import { createServerFn } from "@tanstack/react-start";
import { inquirySchema, pricingGuideUrl } from "./inquiry-schema";

export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => inquirySchema.parse(input))
  .handler(async ({ data }) => {
    // Only validated, fixed-form submissions can reach privileged storage/email operations.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { sendGmail } = await import("./booking-email");
    const { data: row, error } = await supabaseAdmin.from("site_inquiries").insert({
      kind: data.kind, full_name: data.fullName, email: data.email,
      details: { planning: data.planning, projectType: data.projectType, phone: data.phone, date: data.date, location: data.location, budget: data.budget },
    }).select("id").single();
    if (error || !row) throw new Error("We couldn't save your request. Please call 478-578-4072.");

    const owner = "AstrogomiMedia@gmail.com";
    const isGuide = data.kind === "pricing-guide";
    const subject = isGuide ? "Pricing Guide Request" : "New Project Request";
    const details = ["Name: " + data.fullName, "Email: " + data.email,
      data.projectType && "Project type: " + data.projectType,
      data.phone && "Phone: " + data.phone, data.date && "Date: " + data.date,
      data.location && "Location: " + data.location, !isGuide && "Budget: " + data.budget,
      "Plans: " + (data.planning || "Not provided")].filter(Boolean).join("\n");
    const signature = "\n\nRandy L. Jordan\nFounder & Creative Director, Astrogomi Media Group\n478-578-4072\nastrogomimedia.com";
    const reply = isGuide
      ? pricingGuideUrl ? "Thanks. Here's your pricing guide: " + pricingGuideUrl : "Thanks. We'll send the pricing guide shortly."
      : "Thank you for your request. I'll respond within 24 hours. This is a request, not a confirmed booking.";
    const results = await Promise.allSettled([
      sendGmail(owner, `${subject}: ${data.fullName}`, details, data.email),
      sendGmail(data.email, isGuide ? "Your pricing guide request | AMG" : "We got your project request | AMG", `Hi ${data.fullName},\n\n${reply}${signature}`, owner),
    ]);
    const ownerSent = results[0].status === "fulfilled", visitorSent = results[1].status === "fulfilled";
    await supabaseAdmin.from("site_inquiries").update({ owner_email_status: ownerSent ? "sent" : "failed", visitor_email_status: visitorSent ? "sent" : "failed" }).eq("id", row.id);
    return { ok: true, emailSent: ownerSent && visitorSent };
  });