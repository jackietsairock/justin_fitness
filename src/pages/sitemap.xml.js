import { articles } from "../data/articles.js";
import { defaultLanguage, languages, localizedPath } from "../data/i18n.js";
import { siteMeta, sitemapEntries } from "../data/siteContent.js";

const xmlEntities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" };
const escapeXml = (value) => value.replace(/[&<>"']/g, (character) => xmlEntities[character]);
const absoluteUrl = (path) => new URL(path, siteMeta.siteUrl).href;

export function GET() {
  const lastModifiedByPath = new Map(sitemapEntries.map(({ path, lastModified }) => [path, lastModified]));
  const paths = new Set([
    ...sitemapEntries.map(({ path }) => path),
    "/articles/",
    ...articles.map(({ url }) => url),
  ]);

  const entries = [...paths].flatMap((path) => {
    const variants = languages.map(({ code }) => ({
      code,
      url: absoluteUrl(localizedPath(path, code)),
    }));
    const fallback = absoluteUrl(localizedPath(path, defaultLanguage));
    const alternateLinks = [...variants, { code: "x-default", url: fallback }]
      .map(({ code, url }) =>
        `    <xhtml:link rel="alternate" hreflang="${escapeXml(code)}" href="${escapeXml(url)}" />`)
      .join("\n");

    const lastModified = lastModifiedByPath.get(path);
    const dateTag = lastModified ? `\n    <lastmod>${escapeXml(lastModified)}</lastmod>` : "";
    return variants.map(({ url }) =>
      `  <url>\n    <loc>${escapeXml(url)}</loc>${dateTag}\n${alternateLinks}\n  </url>`);
  });

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
