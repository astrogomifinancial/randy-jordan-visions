// Central content for Astrogomi Media Group.
// Add new projects to `projects` — they automatically appear in Work and get their own page.

export type Category =
  | "Photography" | "Videography" | "Cinematography" | "Film" | "Weddings"
  | "Families" | "Nature" | "Real Estate" | "Automotive" | "Business";

export const categories: Category[] = [
  "Photography", "Videography", "Cinematography", "Film", "Weddings",
  "Families", "Nature", "Real Estate", "Automotive", "Business",
];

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

export const chapters = [
  {
    no: "01", title: "Photography", line: "Capture the moment.", cta: "View Photography", filter: "Photography",
    items: ["Portraits", "Families", "Nature", "Events", "Weddings", "Businesses", "Real Estate", "Automotive", "Lifestyle", "Branding"],
  },
  {
    no: "02", title: "Videography", line: "Bring the moment to life.", cta: "Watch Our Videos", filter: "Videography",
    items: ["Events", "Weddings", "Businesses", "Promotional Content", "Social Media", "Interviews", "Real Estate", "Churches / Ministry", "Automotive"],
  },
  {
    no: "03", title: "Cinematography", line: "Make it feel like a movie.", cta: "Enter the Cinematic World", filter: "Cinematography",
    items: ["Cinematic portraits", "Music videos", "Commercials", "Narrative productions", "Creative projects", "Short films", "Film projects"],
  },
  {
    no: "04", title: "Film", line: "Have a story? Let's shoot it.", cta: "Let's Make a Film", filter: "Film",
    items: ["Short films", "Narrative films", "Film scenes", "Trailers", "Music videos", "Creative productions", "Commercial films", "Behind-the-scenes content"],
  },
] as const;

export const projectTypes = [
  "Photography", "Family", "Wedding", "Event", "Videography", "Cinematography", "Film",
  "Music Video", "Real Estate", "Automotive", "Business", "Church / Ministry", "Commercial", "Other",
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
