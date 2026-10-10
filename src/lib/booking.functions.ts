import { createServerFn } from "@tanstack/react-start";
import { getRequestIP } from "@tanstack/react-start/server";
import { z } from "zod";
import { estimate } from "./booking-pricing";
import { sendBookingEmails } from "./booking-email";

const schema = z.object({
  service: z.enum(["Photography", "Film", "Session"]),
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
  website: z.string().max(0).optional(), // honeypot
});

export type BookingInput = z.infer<typeof schema>;

export const submitBooking = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => schema.parse(d))
  .handler(async ({ data }) => {
    if (data.website) return { ok: true };
    if (data.service === "Session" && !data.wardrobes) throw new Error("Please choose a wardrobe option.");
    if (data.locationMode === "address" && !data.location?.trim()) throw new Error("Please add a location.");

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const ip = getRequestIP({ xForwardedFor: true }) ?? null;
    if (ip) {
      const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
      const { count } = await supabaseAdmin.from("booking_requests").select("id", { count: "exact", head: true })
        .eq("ip", ip).gte("created_at", since);
      if ((count ?? 0) >= 3) throw new Error("Too many requests. Please try again in a few minutes.");
    }

    const { error } = await supabaseAdmin.from("booking_requests").insert({
      service: data.service,
      preferred_date: data.preferredDate,
      preferred_time: data.preferredTime,
      backup_date: data.backupDate || null,
      location_mode: data.locationMode,
      location: data.locationMode === "address" ? data.location : null,
      vibe: data.locationMode === "help" ? data.vibe ?? "Surprise me" : null,
      wardrobes: data.service === "Session" ? data.wardrobes : null,
      estimate: estimate(data.service, data.wardrobes),
      full_name: data.fullName,
      email: data.email,
      phone: data.phone,
      people_count: data.peopleCount,
      notes: data.notes || null,
      ip,
    });
    if (error) {
      console.error(error);
      throw new Error("We couldn't save your request. Please call 478-578-4072.");
    }
    // Emails to Randy and the client are sent here once the sender domain is set up.
    return { ok: true };
  });
