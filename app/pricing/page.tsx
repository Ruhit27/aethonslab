import type { Metadata } from "next";
import PricingPage from "@/components/landing_page/pricing-page";

export const metadata: Metadata = {
  title: "Pricing | Aethon Lab",
  description:
    "3D reel packages for product brands: 2, 4 or 6 reels a month, from $380 to $1,000. Script, animation, voices, music and edit included.",
};

export default function Pricing() {
  return <PricingPage />;
}
