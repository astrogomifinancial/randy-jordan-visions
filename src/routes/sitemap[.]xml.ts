import { createFileRoute } from "@tanstack/react-router";

const BASE = "https://astrogomimedia.com";
const paths = ["/", "/work", "/work/invest-fest-2026", "/services", "/retainers", "/about", "/contact", "/book"];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
          .map((p) => `  <url><loc>${BASE}${p}</loc></url>`)
          .join("\n")}\n</urlset>\n`;
        return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
      },
    },
  },
});
