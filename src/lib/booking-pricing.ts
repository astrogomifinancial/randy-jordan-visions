// Edit prices here. Everything on the Book a Shoot page reads from this file.

export type Service = "Photography" | "Film" | "Session";
export type Wardrobes = 1 | 2 | 3;

export const services: { id: Service; title: string; blurb: string }[] = [
  { id: "Photography", title: "Photography", blurb: "Events and worship coverage." },
  { id: "Film", title: "Film", blurb: "Cinematic video, built around your story." },
  { id: "Session", title: "Session", blurb: "Portrait, family, or couple session." },
];

export const sessionPackages: Record<Wardrobes, { price: number; duration: string; photos: number }> = {
  1: { price: 150, duration: "30 min", photos: 10 },
  2: { price: 225, duration: "45–60 min", photos: 15 },
  3: { price: 300, duration: "60–75 min", photos: 25 },
};

export const photographyRate = { perHour: 150, minimumHours: 2 };
export const filmStartingAt = 400;

export const vibes = ["Nature", "Urban", "Church/Worship", "Home", "Surprise me"];

export function estimate(service?: Service, wardrobes?: Wardrobes): string {
  if (service === "Session") {
    return wardrobes ? `$${sessionPackages[wardrobes].price}` : `From $${sessionPackages[1].price}`;
  }
  if (service === "Photography") {
    return `From $${photographyRate.perHour}/hr · ${photographyRate.minimumHours}-hour minimum ($${photographyRate.perHour * photographyRate.minimumHours}+)`;
  }
  if (service === "Film") return `From $${filmStartingAt} · custom quote`;
  return "—";
}
