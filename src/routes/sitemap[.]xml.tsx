import { canonicalOrigin, publicPages } from "@/config/seo";
import { insights } from "@/config/insights";
import { createFileRoute } from "@tanstack/react-router";

const paths = [...publicPages, ...insights.map((article) => `/insights/${article.slug}`)];

/** Lists the public pages for search engines, at the canonical production address. */
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const origin = canonicalOrigin;
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join("\n")}
</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml" } });
      },
    },
  },
});
