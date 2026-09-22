/* ============================================================
   SITE CONFIG  —  Fill this in first on every new project.
   Metadata, sitemap, robots, nav, footer and structured data
   all read from here, so nothing else needs hunting down.
   ============================================================ */

export const site = {
  name: "Site Name",
  // Used as the default <title> on the home page. Lead with what
  // the business does + where, then the brand name.
  title: "What We Do in Location | Site Name",
  // ~150–160 characters. Written for humans; shown in search results.
  description:
    "One or two sentences describing the business, what it offers and where. This is what shows under the title in Google.",

  // Production URL, no trailing slash. Drives canonicals, OG urls & sitemap.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.co.uk",

  locale: "en_GB",
  lang: "en-GB",

  // Social share image in /public. Ideal size: 1200 × 630.
  ogImage: {
    url: "/World.png",
    width: 980,
    height: 980,
    alt: "Site Name",
  },

  // Browser UI colour on mobile — usually matches --background.
  themeColor: "#ECE6D9",

  // Contact details — used in the footer and structured data.
  email: "hello@example.co.uk",
  phone: "", // e.g. "+44 20 1234 5678"

  // Leave any blank to omit.
  address: {
    street: "",
    locality: "London",
    postcode: "",
    country: "GB",
  },

  // Full URLs. Linked in the footer and listed as `sameAs` for Google.
  socials: {
    instagram: "",
    facebook: "",
    linkedin: "",
    tiktok: "",
  },

  // schema.org type — e.g. "LocalBusiness", "ProfessionalService",
  // "WeddingService", "MusicGroup", "Person", "Organization".
  schemaType: "LocalBusiness",
  priceRange: "", // e.g. "££" or "£450 - £750"

  nav: [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ],
};

export const socialLinks = Object.entries(site.socials)
  .filter(([, href]) => href)
  .map(([name, href]) => ({ name, href }));
