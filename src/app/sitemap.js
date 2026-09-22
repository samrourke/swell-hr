import { site } from "@/src/config/site";

/*
 * Served at /sitemap.xml. Top-level pages come from the nav in
 * site.js — add anything else (blog posts, [slug] pages) below.
 */
export default function sitemap() {
  const pages = site.nav.map((link) => ({
    url: new URL(link.href, site.url).href,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: link.href === "/" ? 1 : 0.8,
  }));

  return [...pages];
}
