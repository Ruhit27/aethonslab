import type { Metadata } from "next";
import BrandDealsPage from "@/components/landing_page/brand-deals-page";

export const metadata: Metadata = {
  title: "Brand deals | Aethon Lab",
  description:
    "Sponsor a spot on @10x.with.ai: a bio link, a story or a collab reel. See the page's audience, numbers and how we work.",
};

export default function BrandDeals() {
  return <BrandDealsPage />;
}
