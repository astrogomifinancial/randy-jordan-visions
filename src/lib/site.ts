// Central content for Astrogomi Media Group.
// Add new projects to `projects` — they automatically appear in Work and get their own page.
import sunset from "@/assets/nature-the-golden-hour-middle-georgia.png.asset.json";
import sunrise from "@/assets/nature-the-suns-signature-middle-georgia.png.asset.json";
import lightsFence from "@/assets/nature-lights-above-the-fence-augusta.jpg.asset.json";
import eaglesView from "@/assets/nature-the-eagles-view-georgia.jpg.asset.json";
import democracySoul from "@/assets/portraits-democracy-got-soul-warner-robins.jpg.asset.json";
import ifManOfDestiny from "@/assets/invest-fest-2026-man-of-destiny.jpg.asset.json";
import ifFourvaBw from "@/assets/invest-fest-2026-fourva-tech-bw.jpg.asset.json";
import ifFourvaColor from "@/assets/invest-fest-2026-fourva-tech-color.jpg.asset.json";
import if3 from "@/assets/invest-fest-2026-03.jpg.asset.json";
import if5 from "@/assets/invest-fest-2026-05.jpg.asset.json";
import bbe1 from "@/assets/event-team-bbe-atlanta-01.jpg.asset.json";
import nlm1 from "@/assets/event-next-level-motivation-01.jpg.asset.json";

import { contactGroups } from "./inquiry-schema";

export type Category = "Events" | "Worship" | "Portraits" | "Nature";

export const categories: Category[] = ["Events", "Worship", "Portraits", "Nature"];

export const categoryInfo: Record<Category, { no: string; description: string }> = {
  Events: { no: "01", description: "Coverage of gatherings and celebrations that tells the whole story." },
  Worship: { no: "02", description: "Capturing worship, sermons, and church moments with reverence and a cinematic eye." },
  Portraits: { no: "03", description: "Everyday people, extraordinary frames. Cinematic portraits in real locations." },
  Nature: { no: "04", description: "The landscapes and light of Middle Georgia, framed with intention." },
};

export const servicesLine =
  "Cinematic photography and videography for events, worship, portraits, and nature, serving Middle Georgia and beyond.";

/** One line used everywhere the site says what is being booked now. */
export const nowBooking = "Now booking: real estate, events and family sessions.";

export type Project = {
  slug: string;
  title: string;
  client?: string;
  categories: Category[];
  location?: string;
  date?: string;
  cover?: string; // image URL
  videoUrl?: string; // YouTube/Vimeo embed URL
  description?: string;
  story?: string;
  direction?: string;
  production?: string;
  gallery?: string[];
};

// No projects yet — add real work here. Empty list shows labeled placeholders.
export const projects: Project[] = [];

export type PortfolioPhoto = {
  src: string;
  category: Category;
  alt: string;
  caption: string;
  width: number;
  height: number;
  embeddedTitle?: boolean;
  belowLabel?: string; // short label shown under the image when the photo carries its own baked-in title
  description?: string; // Randy's caption story, shown in the lightbox under the title line
  album?: string;
  wide?: boolean; // spans two columns in album layouts
  watermark?: "bottom-right" | "top-right" | "top-left"; // move watermark off baked-in text
};

export const investFest = { slug: "invest-fest-2026", title: "Invest Fest 2026", subline: "Event Coverage by Astrogomi Media Group" };

const ifCaption = "Invest Fest 2026";
// All business-event shoots (Team BBE Atlanta, Next Level Motivation, …) are part of Invest Fest 2026.
const ifPhotos: PortfolioPhoto[] = [
  { src: ifFourvaColor.url, watermark: "top-left" as const, width: 1506, height: 1920, embeddedTitle: true, belowLabel: "Fourva Tech | Invest Fest 2026", alt: "Four men from Fourva Tech posing in front of the Invest Fest backdrop in Atlanta" },
  { src: ifManOfDestiny.url, width: 1280, height: 1920, embeddedTitle: true, belowLabel: "Man of Destiny | Invest Fest 2026", alt: "Man in a tan suit seated on a blue couch in front of a skyline mural at Invest Fest 2026, with the text Man of Destiny" },
  { src: ifFourvaBw.url, watermark: "top-left" as const, width: 1752, height: 1920, embeddedTitle: true, belowLabel: "Fourva Tech | Invest Fest 2026", alt: "Black-and-white group photo of four men from Fourva Tech at Invest Fest 2026" },
  { src: if3.url, width: 980, height: 1920, alt: "Woman in a bright green suit and white top standing in a beam of sunlight on a patterned convention carpet" },
  { src: if5.url, width: 1280, height: 1920, alt: "Black and white photo of a woman with curly hair seated on a stage sofa in front of a city skyline mural" },
  { src: nlm1.url, width: 1531, height: 1920, alt: "Man with long locs and sunglasses in a green knit polo and khaki pants standing on a blue carpet before a colorful city skyline backdrop" },
  { src: bbe1.url, width: 1920, height: 1694, wide: true, watermark: "top-right" as const, alt: "Eight smiling women posing together on a blue carpet in front of a bright pink and purple event backdrop" },
].map((p) => ({ ...p, category: "Events" as const, caption: p.belowLabel ?? ifCaption, album: investFest.slug }));

// Cover order is intentional. Individual photographs do not invent project records.
export const portfolioPhotos: PortfolioPhoto[] = [
  ...ifPhotos,
  {
    src: sunset.url,
    category: "Nature",
    alt: "Orange sunset reflecting on a calm lake in Middle Georgia",
    caption: "The Golden Hour | Nature | Middle Georgia",
    embeddedTitle: true,
    width: 1920,
    height: 1079,
  },
  {
    src: sunrise.url,
    category: "Nature",
    alt: "Golden sunset behind a silhouetted tree line and a tall light pole under streaking clouds in Middle Georgia",
    caption: "The Sun's Signature | Nature | Middle Georgia",
    embeddedTitle: true,
    width: 1920,
    height: 1280,
  },
  {
    src: lightsFence.url,
    category: "Nature",
    alt: "Night view of a lit white church steeple with a cross rising above an iron fence, trees, and a lit brick building with a fountain in Augusta, Georgia",
    caption: "Lights Above the Fence | Nature | Augusta, GA",
    belowLabel: "Lights Above the Fence | Nature | Augusta, GA",
    description:
      "Sometimes you have to step behind the fence to see the beauty you don't always notice. Above the iron, above the limit, above where you end, there's always something more. Look to the sky, day or night. Whatever has been cut down in front of you, let it be a remembrance of what was there, and make memories beyond the fence.",
    embeddedTitle: true,
    watermark: "bottom-right", // the baked-in title sits top-right; keep the watermark clear of it
    width: 1280,
    height: 1920,
  },
  {
    src: eaglesView.url,
    category: "Nature",
    alt: "Aerial view looking down from an overlook at a waterfall tumbling over rocks into a deep green pool in a forested gorge, with the title The Eagle’s View",
    caption: "The Eagle’s View | Nature | Georgia",
    belowLabel: "The Eagle’s View | Nature | Georgia",
    description:
      "Sometimes life hasn't moved the way you wanted because you were standing too low. Climb. Get above it. From the top, the same drop that looked like a threat becomes a view. A different perspective shows you the true beauty, and a higher one shows you the whole picture.",
    embeddedTitle: true,
    watermark: "bottom-right", // title sits at the top
    width: 1440,
    height: 1920,
  },
  {
    src: democracySoul.url,
    category: "Portraits",
    alt: "Large black-and-white mural of a man's face with a colorful watercolor backdrop on the side of a building in Warner Robins, Georgia, with the title Democracy Got Soul above it",
    caption: "Democracy Got Soul | Warner Robins, GA",
    belowLabel: "Democracy Got Soul | Warner Robins, GA",
    description:
      "Justice. Patience. Fortitude. Rectification. Some walls don't just hold up a building. They hold up a promise. In Warner Robins, Georgia, this mural reminds us that the fight to make things right is never finished, and that the work belongs to all of us.",
    embeddedTitle: true,
    watermark: "bottom-right", // title sits at the top; bottom-right is grass and fence
    width: 1280,
    height: 1920,
  },
];

// Smaller AVIF copies of photos live in src/assets/optimized/<same name>.avif.
// avifFor() finds the copy for an original asset URL; browsers without AVIF get the original.
const optimized = import.meta.glob("@/assets/optimized/*.avif", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const optimizedByName = Object.fromEntries(
  Object.entries(optimized).map(([path, url]) => [path.split("/").pop()!.replace(/\.avif$/, ""), url]),
);
export function avifFor(src?: string) {
  const name = src?.split("/").pop()?.replace(/\.(png|jpe?g)$/i, "");
  return name ? optimizedByName[name] : undefined;
}

export function photosForCategory(category?: Category) {
  return category ? portfolioPhotos.filter((photo) => photo.category === category) : portfolioPhotos;
}

export function albumPhotos(slug: string) {
  return portfolioPhotos.filter((photo) => photo.album === slug);
}

// Featured strip resolves only real photos from the same collection used by Work.
const featuredOrder = ["fourva-tech-color", "fire-on-the-steps", "democracy-got-soul", "the-golden-hour", "man-of-destiny", "lights-above-the-fence", "the-eagles-view"];
export const featuredPhotos = featuredOrder.flatMap((name) => {
  const photo = portfolioPhotos.find((p) => p.src.includes(name));
  return photo ? [photo] : [];
});

export const projectTypes = [...contactGroups];

export const serviceSections = [
  { id: "photography", label: "Photography" },
  { id: "video", label: "Video" },
  { id: "editing", label: "Editing" },
  { id: "marketing", label: "Marketing" },
  { id: "retainers", label: "Retainers" },
] as const;

export const creditLine = "An AMG Studios Production | Founded by Randy L. Jordan";

// Add real profile URLs here; icons only show for entries listed.
export const socials: { name: string; href: string }[] = [];
