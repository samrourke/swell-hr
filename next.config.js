/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Uncomment for static hosting (Firebase / Netlify "out" folder).
  // Remove src/app/api if you do — API routes need a server.
  // output: "export",

  images: {
    formats: ["image/avif", "image/webp"],
    // Allow external images, e.g. { protocol: "https", hostname: "cdn.sanity.io" }
    remotePatterns: [],
  },
};

module.exports = nextConfig;
