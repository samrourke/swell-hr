import { site, socialLinks } from "@/src/config/site";

/*
 * Structured data so Google understands who the business is.
 * Rendered once in layout.js. Test with:
 * https://search.google.com/test/rich-results
 */
function buildSchema() {
  const { street, locality, postcode, country } = site.address;
  const hasAddress = street || locality || postcode;

  const schema = {
    "@context": "https://schema.org",
    "@type": site.schemaType,
    name: site.name,
    description: site.description,
    url: site.url,
    image: new URL(site.ogImage.url, site.url).href,
    email: site.email || undefined,
    telephone: site.phone || undefined,
    priceRange: site.priceRange || undefined,
    address: hasAddress
      ? {
          "@type": "PostalAddress",
          streetAddress: street || undefined,
          addressLocality: locality || undefined,
          postalCode: postcode || undefined,
          addressCountry: country || undefined,
        }
      : undefined,
    sameAs: socialLinks.length
      ? socialLinks.map((link) => link.href)
      : undefined,
  };

  return JSON.stringify(schema).replace(/</g, "\\u003c");
}

export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: buildSchema() }}
    />
  );
}
