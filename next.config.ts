import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 90 for the hero photo, 75 (the default) everywhere else.
  images: { qualities: [75, 90] },
  // The studio site and /forward-deployed have separate root layouts; see app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  // Old agency pages point home. /services and /pricing are real pages again in the 2026-12 redesign.
  async redirects() {
    const old = ["/brand-deals"].map((source) => ({
      source,
      destination: "/",
      permanent: true,
    }));
    // Case studies reached by their title instead of their address.
    const titles = {
      "applied-to-400": "applied-400",
      "second-chance": "story",
      "family-home-walkthrough": "walkthrough",
      "through-the-earth": "earth",
      "phone-photo-to-studio-ad": "shop-gig",
      "ai-creator-for-product-promos": "influencer",
    };
    const work = Object.entries(titles).map(([title, id]) => ({
      source: `/work/${title}`,
      destination: `/work/${id}`,
      permanent: true,
    }));
    return [...old, ...work];
  },
};

export default nextConfig;
