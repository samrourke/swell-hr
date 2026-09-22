import { site } from "@/src/config/site";

/*
 * Served at /robots.txt. Set NEXT_PUBLIC_NOINDEX=true on staging /
 * preview deploys so they never end up in Google.
 */
export default function robots() {
  if (process.env.NEXT_PUBLIC_NOINDEX === "true") {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
