import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The old agency pages were replaced by the waitlist homepage (2026-11-21).
  async redirects() {
    return ["/services", "/pricing", "/brand-deals"].map((source) => ({
      source,
      destination: "/",
      permanent: true,
    }));
  },
};

export default nextConfig;
