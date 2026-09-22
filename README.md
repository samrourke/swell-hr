# Next.js Starter

Launch pad for new sites. Next 16 (App Router), CSS Modules, GSAP + Lenis, Resend contact form, SEO set up from the start.

```bash
npm install
cp .env.example .env.local
npm run dev
```

## New project checklist

1. **`src/config/site.js`**: name, title, description, URL, contact details, socials, nav. Metadata, sitemap, robots, structured data, nav and footer all read from this file.
2. **`src/app/globals.css`**: colour tokens (`--background`, `--foreground`, `--accent`).
3. **`src/app/fonts.js`**: swap the Google fonts, or use `localFont` with files in `/public/fonts`.
4. **Icons**: replace `src/app/icon.png` (512×512) and `src/app/apple-icon.png` (180×180).
5. **Share image**: add a 1200×630 image to `/public` and point `site.ogImage` at it.
6. **Pages**: every page exports `metadata = pageMetadata({ title, description, path })`. Each page gets exactly one `<h1>`.
7. **Contact form**: fill in `RESEND_API_KEY`, `CONTACT_EMAIL` and `CONTACT_FROM` in `.env.local` (and on the host).
   - Static hosting (Firebase)? Uncomment `output: "export"` in `next.config.js` and delete `src/app/api`.
8. **Staging deploys**: set `NEXT_PUBLIC_NOINDEX=true` so they stay out of Google.

## Going live

- Set `NEXT_PUBLIC_SITE_URL` (or `site.url`) to the real domain.
- Add the site to [Google Search Console](https://search.google.com/search-console), paste the verification code into `metadata.verification` in `layout.js`, and submit `/sitemap.xml`.
- Check structured data with the [Rich Results Test](https://search.google.com/test/rich-results).
- Check share previews with [opengraph.xyz](https://www.opengraph.xyz).

## What's where

| Path | Purpose |
| --- | --- |
| `src/config/site.js` | Site-wide details (the single source of truth) |
| `src/lib/metadata.js` | `pageMetadata()` helper for per-page SEO |
| `src/app/sitemap.js`, `robots.js`, `manifest.js` | Served at `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` |
| `components/JsonLd` | schema.org structured data (`site.schemaType`) |
| `components/SmoothScroll` | Lenis, synced to GSAP ScrollTrigger; add routes to `DISABLED_ROUTES` to opt out |
| `components/Nav` | Desktop nav + full-screen mobile menu |
| `components/Footer`, `components/ContactForm` | Footer, and the Resend form with a honeypot |
