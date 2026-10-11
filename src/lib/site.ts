// Central content for Astrogomi Media Group.
// Add new projects to `projects` — they automatically appear in Work and get their own page.
import sunset from "@/assets/nature-the-golden-hour-middle-georgia.png.asset.json";
import sunrise from "@/assets/nature-the-suns-signature-middle-georgia.png.asset.json";
import if2 from "@/assets/invest-fest-2026-02.jpg.asset.json";
import if3 from "@/assets/invest-fest-2026-03.jpg.asset.json";
import if4 from "@/assets/invest-fest-2026-04.jpg.asset.json";
import if5 from "@/assets/invest-fest-2026-05.jpg.asset.json";
import if6 from "@/assets/invest-fest-2026-06.jpg.asset.json";
import bbe1 from "@/assets/event-team-bbe-atlanta-01.jpg.asset.json";
import nlm1 from "@/assets/event-next-level-motivation-01.jpg.asset.json";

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

export const nowBooking = ["Weddings", "Family sessions", "Real estate"];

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
  album?: string;
  wide?: boolean; // spans two columns in album layouts
};

export const investFest = { slug: "invest-fest-2026", title: "Invest Fest 2026", subline: "Event Coverage by Astrogomi Media Group" };

const ifCaption = "Invest Fest 2026";
const ifPhotos: PortfolioPhoto[] = [
  { src: if2.url, width: 1867, height: 1920, alt: "Four men in black Fourva Tech shirts and a white shirt posing with crossed arms before the colorful Invest Fest skyline backdrop" },
  { src: if3.url, width: 980, height: 1920, alt: "Woman in a bright green suit and white top standing in a beam of sunlight on a patterned convention carpet" },
  { src: if4.url, width: 1920, height: 1697, wide: true, alt: "Black and white portrait of four men standing side by side in front of the Invest Fest sign" },
  { src: if5.url, width: 1280, height: 1920, alt: "Black and white photo of a woman with curly hair seated on a stage sofa in front of a city skyline mural" },
  { src: if6.url, width: 1280, height: 1920, alt: "Vendor smiling behind a white candle booth counter while a man in a gray suit stands beside it in the exhibit hall" },
].map((p) => ({ ...p, category: "Events" as const, caption: ifCaption, album: investFest.slug }));

export type ShootAlbum = { slug: string; title: string; intro: string };
// Newest first. Invest Fest 2026 stays featured separately.
export const shootAlbums: ShootAlbum[] = [
  { slug: "next-level-motivation", title: "Next Level Motivation", intro: "Event coverage by Astrogomi Media Group." },
  { slug: "team-bbe-atlanta", title: "Team BBE Atlanta", intro: "Event coverage by Astrogomi Media Group." },
];

const shootPhotos: PortfolioPhoto[] = [
  { src: nlm1.url, width: 1531, height: 1920, album: "next-level-motivation", caption: "Next Level Motivation",
    alt: "Man with long locs and sunglasses in a green knit polo and khaki pants standing on a blue carpet before a colorful city skyline backdrop" },
  { src: bbe1.url, width: 1920, height: 1694, album: "team-bbe-atlanta", caption: "Team BBE Atlanta",
    alt: "Eight smiling women posing together on a blue carpet in front of a bright pink and purple event backdrop" },
].map((p) => ({ ...p, category: "Events" as const }));

// Cover order is intentional. Individual photographs do not invent project records.
export const portfolioPhotos: PortfolioPhoto[] = [
  ...ifPhotos,
  ...shootPhotos,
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
];

export function photosForCategory(category?: Category) {
  return category ? portfolioPhotos.filter((photo) => photo.category === category) : portfolioPhotos;
}

export function albumPhotos(slug: string) {
  return portfolioPhotos.filter((photo) => photo.album === slug);
}

export const projectTypes = [
  "Event", "Worship / Church", "Portrait", "Nature", "Wedding", "Family Session", "Real Estate", "Other",
];

// Placeholder links — replace "#" with real profile URLs.
export const socials = [
  { name: "Instagram", href: "#" },
  { name: "Facebook", href: "#" },
  { name: "YouTube", href: "#" },
  { name: "TikTok", href: "#" },
  { name: "LinkedIn", href: "#" },
  { name: "X", href: "#" },
];
