import { siteMeta } from "../data/siteContent.js";

export function GET() {
  const sitemapUrl = new URL("/sitemap.xml", siteMeta.siteUrl).href;
  return new Response(
    `User-agent: *
Allow: /

Sitemap: ${sitemapUrl}
`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
}
