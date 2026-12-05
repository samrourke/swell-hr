import Nav from "@/components/Nav/Nav";
import MobileNav from "@/components/Nav/MobileNav";
import Footer from "@/components/Footer/Footer";
import SmoothScroll from "@/components/SmoothScroll/SmoothScroll";
import ScrollAnimations from "@/components/ScrollAnimations/ScrollAnimations";
import Cursor from "@/components/Cursor/Cursor";
import JsonLd from "@/components/JsonLd/JsonLd";
import { site } from "@/src/config/site";
import { sans, display, hand } from "./fonts";

import "./globals.css";

/*
 * Site-wide defaults. Everything comes from src/config/site.js —
 * individual pages override title/description/canonical via
 * pageMetadata() in src/lib/metadata.js.
 */
export const metadata = {
  // Makes relative URLs (OG images, canonicals) absolute. Without it,
  // social previews break in production.
  metadataBase: new URL(site.url),

  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: site.title,
    description: site.description,
    url: "/",
    siteName: site.name,
    images: [site.ogImage],
    locale: site.locale,
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [site.ogImage.url],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  // Icons: drop icon.png (512×512) and apple-icon.png (180×180) into
  // src/app/ and Next wires them up automatically.

  // Paste the Search Console verification code here once the site is live.
  // verification: { google: "" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: site.themeColor,
};

export default function RootLayout({ children }) {
  return (
    <html lang={site.lang} className={`${sans.variable} ${display.variable} ${hand.variable}`}>
      <body>
        <JsonLd />
        <a href="#main" className="skipLink">
          Skip to content
        </a>
        <Nav />
        <MobileNav />
        <SmoothScroll>
          <main id="main">{children}</main>
          <Footer />
          <ScrollAnimations />
        </SmoothScroll>
        <Cursor />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
