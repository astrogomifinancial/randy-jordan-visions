import { createServerFn } from "@tanstack/react-start";
import { getRequestIP } from "@tanstack/react-start/server";
import { z } from "zod";
import { estimate, getService } from "./booking-pricing";
import { sendBookingEmails } from "./booking-email";

const schema = z.object({
  service: z.string().refine((id) => !!getService(id), "Choose a service."),
  preferredDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  preferredTime: z.string().min(1).max(20),
  backupDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().or(z.literal("")),
  locationMode: z.enum(["address", "help"]),
  location: z.string().max(300).optional(),
  vibe: z.string().max(40).optional(),
  wardrobes: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(7).max(30),
  peopleCount: z.number().int().min(1).max(500),
  notes: z.string().max(3000).optional(),
  propertyAddress: z.string().max(300).optional(),
  scope: z.string().max(200).optional(), // photo count or video length (real estate)
  projectDescription: z.string().max(2000).optional(),
  budget: z.string().max(40).optional(),
  timeline: z.string().max(200).optional(),
  website: z.string().max(0).optional(), // honeypot
});

export type BookingInput = z.infer<typeof schema>;

export const submitBooking = createServerFn({ method: "POST" })
  .validator((d: unknown) => schema.parse(d))
  .handler(async ({ data }) => {
    if (data.website) return { ok: true };
    const svc = getService(data.service);
    if (!svc) throw new Error("Choose a service.");
    const isSession = svc.kind === "session";
    const serviceLabel = `${svc.group === svc.title ? svc.title : `${svc.group}: ${svc.title}`}`;
    const extras = [
      svc.kind === "realEstate" && data.propertyAddress ? `Property address: ${data.propertyAddress}` : null,
      svc.kind === "realEstate" && data.scope ? `Photos / video length: ${data.scope}` : null,
      svc.kind === "project" && data.projectDescription ? `Project: ${data.projectDescription}` : null,
      svc.kind === "project" && data.budget ? `Budget range: ${data.budget}` : null,
      svc.kind === "project" && data.timeline ? `Timeline: ${data.timeline}` : null,
    ].filter((l): l is string => !!l);
    if (svc.kind === "project" && !data.projectDescription?.trim()) throw new Error("Please describe your project.");
    if (isSession && !data.wardrobes) throw new Error("Please choose a wardrobe option.");
    if (data.locationMode === "address" && !data.location?.trim()) throw new Error("Please add a location.");

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const ip = getRequestIP({ xForwardedFor: true }) ?? null;
    if (ip) {
      const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
      const { count } = await supabaseAdmin.from("booking_requests").select("id", { count: "exact", head: true })
        .eq("ip", ip).gte("created_at", since);
      if ((count ?? 0) >= 3) throw new Error("Too many requests. Please try again in a few minutes.");
    }

    const est = estimate(data.service, isSession ? data.wardrobes : undefined);
    const { data: row, error } = await supabaseAdmin.from("booking_requests").insert({
      service: serviceLabel,
      preferred_date: data.preferredDate,
      preferred_time: data.preferredTime,
      backup_date: data.backupDate || null,
      location_mode: data.locationMode,
      location: data.locationMode === "address" ? data.location : null,
      vibe: data.locationMode === "help" ? data.vibe ?? "Surprise me" : null,
      wardrobes: isSession ? data.wardrobes : null,
      estimate: est,
      full_name: data.fullName,
      email: data.email,
      phone: data.phone,
      people_count: data.peopleCount,
      notes: [...extras, data.notes].filter(Boolean).join("\n\n") || null,
      ip,
    }).select("id").single();
    if (error) {
      console.error(error);
      throw new Error("We couldn't save your request. Please call 478-578-4072.");
    }

    let emailStatus = "sent";
    try {
      await sendBookingEmails({
        service: serviceLabel,
        preferredDate: data.preferredDate,
        preferredTime: data.preferredTime,
        backupDate: data.backupDate || undefined,
        locationMode: data.locationMode,
        location: data.locationMode === "address" ? data.location : undefined,
        vibe: data.locationMode === "help" ? data.vibe ?? "Surprise me" : undefined,
        wardrobes: isSession ? data.wardrobes : undefined,
        extras,
        estimate: est,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        peopleCount: data.peopleCount,
        notes: data.notes || undefined,
      });
    } catch (e) {
      // The request is saved; never fail the booking because an email didn't go out.
      emailStatus = "failed";
      console.error("Booking emails failed:", e);
    }
    if (row?.id) {
      await supabaseAdmin.from("booking_requests").update({ email_status: emailStatus }).eq("id", row.id);
    }
    return { ok: true };
  });
