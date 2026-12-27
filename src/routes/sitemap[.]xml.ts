import { createFileRoute } from "@tanstack/react-router";
import { albumPhotos, investFest, portfolioPhotos, projects, type PortfolioPhoto } from "@/lib/site";
import { SITE_URL as BASE } from "@/lib/meta";

const paths = ["/", "/work", `/work/${investFest.slug}`, "/services", "/retainers", "/about", "/contact", "/book", ...projects.map((p) => `/work/${p.slug}`)];

// Photo addresses help Google Images and Bing Images find the portfolio.
const photosByPath: Record<string, PortfolioPhoto[]> = { "/work": portfolioPhotos, [`/work/${investFest.slug}`]: albumPhotos(investFest.slug) };
const images = (p: string) => (photosByPath[p] ?? []).map((i) => `<image:image><image:loc>${BASE}${i.src}</image:loc></image:image>`).join("");

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${paths
          .map((p) => `  <url><loc>${BASE}${p}</loc>${images(p)}</url>`)
          .join("\n")}\n</urlset>\n`;
        return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
      },
    },
  },
});
