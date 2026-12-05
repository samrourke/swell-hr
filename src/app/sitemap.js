import { site } from "@/src/config/site";

/*
 * Served at /sitemap.xml. Top-level pages come from the nav in
 * site.js — add anything else (blog posts, [slug] pages) below.
 */
export default function sitemap() {
  // Nav links can be in-page anchors ("/#help"), so list each path once.
  const paths = [...new Set(site.nav.map((link) => link.href.split("#")[0]))];

  const pages = paths.map((path) => ({
    url: new URL(path, site.url).href,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));

  return [...pages];
}
