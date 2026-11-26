import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old agency pages point home (the homepage is the AI ad studio since 2026-11-26).
  async redirects() {
    return ["/services", "/pricing", "/brand-deals"].map((source) => ({
      source,
      destination: "/",
      permanent: true,
    }));
  },
};

export default nextConfig;
