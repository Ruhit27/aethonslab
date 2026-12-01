import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 90 for the hero photo, 75 (the default) everywhere else.
  images: { qualities: [75, 90] },
  // Old agency pages point home. /services and /pricing are real pages again in the 2026-12 redesign.
  async redirects() {
    return ["/brand-deals"].map((source) => ({
      source,
      destination: "/",
      permanent: true,
    }));
  },
};

export default nextConfig;
