import heroDesktop from "@/assets/hero-desktop-background.jpg.asset.json";
import { serviceCatalog } from "./booking-pricing";

export const SITE_URL = "https://astrogomimedia.com";
const shareImage = `${SITE_URL}${heroDesktop.url}`;

/** Title, description, sharing tags and the one official address (canonical) for a page. */
export function meta(title: string, description: string, path?: string, image?: string) {
  const t = title.includes(" | ") ? title : `${title} | Astrogomi Media Group`;
  const img = image ? `${SITE_URL}${image}` : shareImage;
  const url = path && `${SITE_URL}${path}`;
  return {
    meta: [
      { title: t },
      { name: "description", content: description },
      { property: "og:title", content: t },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Astrogomi Media Group" },
      { property: "og:image", content: img },
      ...(url ? [{ property: "og:url", content: url }] : []),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: t },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: img },
    ],
    links: url ? [{ rel: "canonical", href: url }] : [],
  };
}

/** `<` is escaped so page text can never close the script tag early. */
export const jsonLd = (data: unknown) => ({ type: "application/ld+json", children: JSON.stringify(data).replace(/</g, "\\u003c") });

const amounts = serviceCatalog.flatMap((s) => (s.price.type === "custom" ? [] : [s.price.amount]));

/** The business facts search engines read. Keep in step with the footer and Google Business Profile. */
export const business = {
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: "Astrogomi Media Group",
  alternateName: "AMG",
  description: "Photography, video, editing and marketing in Middle Georgia.",
  url: `${SITE_URL}/`,
  image: shareImage,
  logo: `${SITE_URL}/android-chrome-512x512.png`,
  telephone: "+1-478-578-4072",
  email: "AstrogomiMedia@gmail.com",
  founder: { "@type": "Person", name: "Randy L. Jordan" },
  priceRange: `$${Math.min(...amounts)}-$${Math.max(...amounts)}`,
  areaServed: ["Middle Georgia", "McRae, Georgia", "Covington, Georgia"].map((name) => ({ "@type": "Place", name })),
};
export const website = {
  "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: "Astrogomi Media Group", url: `${SITE_URL}/`, publisher: { "@id": business["@id"] },
};
