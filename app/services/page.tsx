import type { Metadata } from "next";
import ServicesPage from "@/components/landing_page/services-page";

export const metadata: Metadata = {
  title: "Services | Aethon Lab",
  description:
    "3D reels for product brands, made from start to finish, with no filming, actors or shoot days. Already have footage? We offer video editing too.",
};

export default function Services() {
  return <ServicesPage />;
}
