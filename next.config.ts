import type { NextConfig } from "next";

/**
 * Public URLs: English at the root, Portuguese under /pt with translated slugs.
 * Internally every page lives at /[lang]/<english-segment>.
 */
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // Keep one canonical URL per page.
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path((?!opengraph-image).+)", destination: "/:path", permanent: true },
      { source: "/pt/work/:path*", destination: "/pt/projetos/:path*", permanent: true },
      { source: "/pt/work", destination: "/pt/projetos", permanent: true },
      { source: "/pt/about", destination: "/pt/sobre", permanent: true },
      { source: "/pt/contact", destination: "/pt/contacto", permanent: true },
      { source: "/projetos/:path*", destination: "/pt/projetos/:path*", permanent: true },
      { source: "/contacto", destination: "/pt/contacto", permanent: true },
    ];
  },
  async rewrites() {
    return [
      { source: "/pt/projetos", destination: "/pt/work" },
      { source: "/pt/projetos/:slug", destination: "/pt/work/:slug" },
      { source: "/pt/sobre", destination: "/pt/about" },
      { source: "/pt/contacto", destination: "/pt/contact" },
      { source: "/", destination: "/en" },
      // Everything else that is not /pt, /studio, /api or an asset is English.
      {
        source: "/:path((?!pt(?:/|$)|en(?:/|$)|studio(?:/|$)|api/|_next/).+)",
        destination: "/en/:path",
      },
    ];
  },
};

export default nextConfig;
