import type { Metadata } from "next";
import PricingPage from "@/components/landing_page/pricing-page";

export const metadata: Metadata = {
  title: "Pricing | Aethon Lab",
  description:
    "3D reel packages for product brands: 10 reels a month for $1,250, 20 for $2,000, or talk to us about 30 or more. Script, animation, voices, music and edit included.",
};

export default function Pricing() {
  return <PricingPage />;
}
