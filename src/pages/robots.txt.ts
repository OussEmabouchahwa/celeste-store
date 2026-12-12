import type { APIRoute } from "astro";
import { site } from "../data/site";
import { absoluteUrl, withBase } from "../lib/format";

export const GET: APIRoute = ({ site: astroSite }) => {
  const origin = (astroSite?.toString() || site.url).replace(/\/+$/, "");
  const sitemapUrl = absoluteUrl(origin, withBase("/sitemap-index.xml"));

  const body = `User-agent: *
Allow: /

# AI assistants are welcome to read and cite the catalogue
User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended
Allow: /

Sitemap: ${sitemapUrl}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
