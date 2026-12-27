// ONE PRICE SOURCE. Edit prices here — Services, Retainers, Booking and the homepage all read from this file.

export type ServiceGroup = "Photography" | "Video" | "Editing" | "Marketing" | "Retainer" | "Custom Quote";
/** Which extra questions the booking form asks. */
export type ServiceKind = "session" | "realEstate" | "project" | "standard";
export type Wardrobes = 1 | 2 | 3;

export type Price =
  | { type: "from"; amount: number; unit?: string }
  | { type: "hourly"; amount: number; minimumHours: number }
  | { type: "monthly"; amount: number }
  | { type: "custom" };

export type ServiceItem = {
  id: string;
  group: ServiceGroup;
  title: string;
  blurb?: string;
  includes?: string[];
  price: Price;
  kind: ServiceKind;
  popular?: boolean;
};

export const sessionPackages: Record<Wardrobes, { price: number; duration: string; photos: number }> = {
  1: { price: 150, duration: "30 min", photos: 10 },
  2: { price: 225, duration: "45–60 min", photos: 15 },
  3: { price: 300, duration: "60–75 min", photos: 25 },
};

export const serviceCatalog: ServiceItem[] = [
  // PHOTOGRAPHY
  { id: "portraits", group: "Photography", title: "Portraits, Family & Prom", kind: "session",
    blurb: "Everyday people, extraordinary frames. Cinematic sessions in real locations.",
    price: { type: "from", amount: sessionPackages[1].price } },
  { id: "real-estate-photo", group: "Photography", title: "Real Estate Photography", kind: "realEstate",
    blurb: "Bright, clean photos that help listings sell.", price: { type: "from", amount: 150 } },
  { id: "corporate-photo", group: "Photography", title: "Corporate Photography", kind: "project",
    blurb: "Headshots, team photos, and brand imagery.", price: { type: "from", amount: 200 } },
  { id: "cinema-photo", group: "Photography", title: "Cinema Photography", kind: "standard",
    blurb: "Cinematic stills with film-quality light, color, and story.", price: { type: "from", amount: 300 } },
  { id: "event-photo", group: "Photography", title: "Event Photography", kind: "standard",
    blurb: "Coverage that tells the whole story.", price: { type: "hourly", amount: 150, minimumHours: 2 } },
  // VIDEO
  { id: "real-estate-video", group: "Video", title: "Real Estate Video", kind: "realEstate",
    blurb: "Cinematic walkthroughs and listing films.", price: { type: "from", amount: 300 } },
  { id: "corporate-video", group: "Video", title: "Corporate Video", kind: "project",
    blurb: "Promos, brand films, testimonials, and company stories.", price: { type: "from", amount: 500 } },
  { id: "music-video", group: "Video", title: "Music Videos", kind: "project",
    blurb: "Concept, shoot, and edit, built to be seen.", price: { type: "from", amount: 750 } },
  { id: "cinema-video", group: "Video", title: "Cinema Videography", kind: "standard",
    blurb: "Short films, documentaries, and story-driven projects.", price: { type: "from", amount: 750 } },
  { id: "ai-films", group: "Video", title: "AI Short Films", kind: "standard",
    blurb: "Concept pieces and short films created with AI-assisted production.", price: { type: "from", amount: 750 } },
  { id: "commercials", group: "Video", title: "Commercials", kind: "project",
    blurb: "Ad spots for brands and businesses.", price: { type: "custom" } },
  { id: "worship-video", group: "Video", title: "Worship & Church Video", kind: "standard",
    blurb: "Services, programs, and church moments with reverence.", price: { type: "from", amount: 400 } },
  // EDITING
  { id: "short-form-edit", group: "Editing", title: "Short-Form Edits", kind: "standard",
    blurb: "Reels, TikTok, and Shorts.", price: { type: "from", amount: 75, unit: "per video" } },
  { id: "long-form-edit", group: "Editing", title: "Long-Form Edits", kind: "standard",
    blurb: "Long-form, event recaps, and memories/tribute videos.", price: { type: "from", amount: 150 } },
  { id: "real-estate-nature-edit", group: "Editing", title: "Real Estate & Nature Edits", kind: "standard",
    blurb: "Edits for real estate and nature footage.", price: { type: "from", amount: 100 } },
  // MARKETING
  { id: "brand-launch", group: "Marketing", title: "Business & Brand Launch", kind: "project",
    blurb: "For businesses, realtors, and brands.",
    includes: ["Half-day shoot", "6 edited short-form videos", "20 edited photos", "30-day content calendar"],
    price: { type: "from", amount: 1200 } },
  { id: "personal-brand", group: "Marketing", title: "Personal Brand Package", kind: "project",
    blurb: "For creators, ministers, and individuals building their name.",
    includes: ["Portrait and lifestyle shoot", "4 edited short-form videos", "15 edited photos"],
    price: { type: "from", amount: 750 } },
  { id: "music-rollout", group: "Marketing", title: "Music Video Rollout", kind: "project",
    blurb: "A music video plus the content to promote it.",
    includes: ["The music video", "4 teaser clips", "A set of promo photos"],
    price: { type: "from", amount: 1500 } },
  // RETAINERS
  { id: "retainer-starter", group: "Retainer", title: "Starter Retainer", kind: "project",
    includes: ["1 shoot session", "4 edited short-form videos", "10 edited photos", "Light content guidance"], price: { type: "monthly", amount: 500 } },
  { id: "retainer-growth", group: "Retainer", title: "Growth Retainer", kind: "project", popular: true,
    includes: ["2 shoot sessions", "8 edited short-form videos", "20 edited photos", "Monthly content calendar", "Caption writing"], price: { type: "monthly", amount: 900 } },
  { id: "retainer-premium", group: "Retainer", title: "Premium Retainer", kind: "project",
    includes: ["4 shoot sessions", "12 edited short-form videos", "30 edited photos", "Content strategy", "Monthly strategy call", "Priority booking"], price: { type: "monthly", amount: 1500 } },
  // CUSTOM
  { id: "custom", group: "Custom Quote", title: "Custom Quote", kind: "project",
    blurb: "Something else in mind? Tell us about it.", price: { type: "custom" } },
];

export const serviceGroups: ServiceGroup[] = ["Photography", "Video", "Editing", "Marketing", "Retainer", "Custom Quote"];

export const pricingNote =
  "All prices are starting prices. Final quotes are confirmed after your request. Travel fees may apply beyond 30 miles.";

export const retainerTerms = "3-month minimum. Custom plans available for churches, ministries, and businesses.";

export const budgetRanges = ["Under $500", "$500 – $1,000", "$1,000 – $2,500", "$2,500 – $5,000", "$5,000+", "Not sure yet"];

export const vibes = ["Nature", "Urban", "Church/Worship", "Home", "Surprise me"];

export function getService(id?: string) {
  return serviceCatalog.find((s) => s.id === id);
}

const money = (n: number) => `$${n.toLocaleString("en-US")}`;

/** Card label, e.g. "From $150", "$150/hr · 2-hour minimum", "$500/mo", "Custom quote". */
export function priceLabel(p: Price): string {
  if (p.type === "from") return `From ${money(p.amount)}${p.unit ? ` ${p.unit}` : ""}`;
  if (p.type === "hourly") return `From ${money(p.amount)}/hr · ${p.minimumHours}-hour minimum`;
  if (p.type === "monthly") return `${money(p.amount)}/mo`;
  return "Custom quote";
}

/** Lowest numeric starting price in a group, as a label. Used by the homepage tiles. */
export function lowestPriceLabel(group: ServiceGroup): string {
  const priced = serviceCatalog.flatMap((s) => (s.group === group && s.price.type !== "custom" ? [s.price] : []));
  const low = priced.sort((a, b) => a.amount - b.amount)[0];
  return low ? priceLabel(low) : "Custom quote";
}

export function estimate(serviceId?: string, wardrobes?: Wardrobes): string {
  const s = getService(serviceId);
  if (!s) return "—";
  if (s.kind === "session") return wardrobes ? money(sessionPackages[wardrobes].price) : priceLabel(s.price);
  if (s.price.type === "hourly") return `${priceLabel(s.price)} (${money(s.price.amount * s.price.minimumHours)}+)`;
  return priceLabel(s.price);
}
