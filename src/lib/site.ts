// Central content for Astrogomi Media Group.
// Add new projects to `projects` — they automatically appear in Work and get their own page.
import sunset from "@/assets/nature-sunset-middle-georgia-01.jpg.asset.json";
import sunrise from "@/assets/nature-sunrise-middle-georgia-02.jpg.asset.json";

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
};

// Cover order is intentional. Individual photographs do not invent project records.
export const portfolioPhotos: PortfolioPhoto[] = [
  {
    src: sunset.url,
    category: "Nature",
    alt: "Golden sunset reflecting across a lake beneath orange clouds and a silhouetted tree-lined horizon in Middle Georgia",
    caption: "Nature | Middle Georgia",
    width: 1920,
    height: 1079,
  },
  {
    src: sunrise.url,
    category: "Nature",
    alt: "Golden sunrise behind silhouetted trees and a tall field light beneath sweeping blue-gray clouds in Middle Georgia",
    caption: "Nature | Middle Georgia",
    width: 1920,
    height: 1280,
  },
];

export function photosForCategory(category?: Category) {
  return category ? portfolioPhotos.filter((photo) => photo.category === category) : portfolioPhotos;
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
