import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 90 for the hero photo, 75 (the default) everywhere else.
  images: { qualities: [75, 90] },
  // The company site (English and Greek), the old studio and /forward-deployed have separate root layouts; see app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  // The film studio pages are off the site since the 2026-12-24 change to AI automation, websites
  // and business systems (owner's choice). Their files stay in app/(studio); delete a line here to
  // bring a page back. Temporary redirects, so browsers don't remember them.
  async redirects() {
    const moved = {
      "/services/:path*": "/#services",
      "/work/:path*": "/#projects",
      "/about": "/#about",
      "/pricing": "/#contact",
      "/brand-deals": "/",
    };
    return Object.entries(moved).map(([source, destination]) => ({ source, destination, permanent: false }));
  },
};

export default nextConfig;
