// Sends booking emails through Randy's connected Gmail account (Astrogomimedia@gmail.com)
// via the Lovable connector gateway. Server-side only.

const GATEWAY_URL = "https://connector-gateway.lovable.dev/google_mail/gmail/v1";
const RANDY_EMAIL = "Astrogomimedia@gmail.com";

const b64 = (s: string) =>
  btoa(Array.from(new TextEncoder().encode(s), (b) => String.fromCharCode(b)).join(""));
const header = (v: string) => (/^[\x00-\x7F]*$/.test(v) ? v : `=?UTF-8?B?${b64(v)}?=`);

function rawEmail(lines: { to: string; subject: string; replyTo?: string; body: string }) {
  const msg = [
    `To: ${lines.to}`,
    `Subject: ${header(lines.subject)}`,
    ...(lines.replyTo ? [`Reply-To: ${lines.replyTo}`] : []),
    "MIME-Version: 1.0",
    'Content-Type: text/plain; charset="UTF-8"',
    "",
    lines.body,
  ].join("\r\n");
  return b64(msg).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function sendGmail(to: string, subject: string, body: string, replyTo?: string) {
  const lovKey = process.env.LOVABLE_API_KEY;
  const connKey = process.env.GOOGLE_MAIL_API_KEY;
  if (!lovKey || !connKey) throw new Error("Email connection is not configured.");
  const res = await fetch(`${GATEWAY_URL}/users/me/messages/send`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${lovKey}`,
      "X-Connection-Api-Key": connKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ raw: rawEmail({ to, subject, body, replyTo }) }),
  });
  if (!res.ok) {
    const text = await res.text();
    console.error(`Gmail send failed [${res.status}]: ${text}`);
    throw new Error(`Email send failed [${res.status}]`);
  }
}

export interface BookingEmailData {
  service: string;
  preferredDate: string;
  preferredTime: string;
  backupDate?: string;
  locationMode: "address" | "help";
  location?: string;
  vibe?: string;
  wardrobes?: 1 | 2 | 3;
  estimate: number | null;
  fullName: string;
  email: string;
  phone: string;
  peopleCount: number;
  notes?: string;
}

const money = (n: number | null) => (n == null ? "Custom quote" : `$${n}`);

export async function sendBookingEmails(d: BookingEmailData) {
  const locationLine =
    d.locationMode === "address"
      ? `Location: ${d.location}`
      : `Location: Help me choose (vibe: ${d.vibe ?? "Surprise me"})`;

  const randyBody = [
    `New booking request from the website.`,
    ``,
    `Service: ${d.service}`,
    `Preferred date: ${d.preferredDate}`,
    `Preferred time: ${d.preferredTime}`,
    `Backup date: ${d.backupDate || "—"}`,
    locationLine,
    d.service === "Session" ? `Wardrobes: ${d.wardrobes}` : null,
    `Estimated starting price: ${money(d.estimate)}`,
    ``,
    `Name: ${d.fullName}`,
    `Email: ${d.email}`,
    `Phone: ${d.phone}`,
    `Number of people: ${d.peopleCount}`,
    ``,
    `Notes:`,
    d.notes || "—",
    ``,
    `— Sent from astrogomimedia.com. Hit Reply to respond directly to the client.`,
  ]
    .filter((l) => l !== null)
    .join("\n");

  const clientBody = [
    `Hi ${d.fullName},`,
    ``,
    `Thank you for your request. I'll respond within 24 hours.`,
    `This is a request, not a confirmed booking.`,
    ``,
    `Here's what you sent:`,
    `Service: ${d.service}`,
    `Preferred date: ${d.preferredDate} at ${d.preferredTime}`,
    d.backupDate ? `Backup date: ${d.backupDate}` : null,
    locationLine,
    d.service === "Session" ? `Wardrobes: ${d.wardrobes}` : null,
    `Estimated starting price: ${money(d.estimate)} (estimate only — final quote confirmed by Randy)`,
    ``,
    `Talk soon,`,
    `Randy L. Jordan`,
    `Founder & Creative Director, Astrogomi Media Group`,
    `478-578-4072`,
    `astrogomimedia.com`,
  ]
    .filter((l) => l !== null)
    .join("\n");

  await sendGmail(
    RANDY_EMAIL,
    `New Booking Request: ${d.service} - ${d.fullName} - ${d.preferredDate}`,
    randyBody,
    d.email,
  );
  await sendGmail(d.email, `We got your request — Astrogomi Media Group`, clientBody);
}
