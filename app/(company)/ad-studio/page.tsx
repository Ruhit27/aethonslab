import type { Metadata } from "next";
import { AdStudioPage } from "@/components/ad-studio/AdStudioPage";
import { meta } from "@/components/ad-studio/copy";

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/ad-studio" },
  openGraph: { title: meta.title, description: meta.description, url: "/ad-studio", siteName: "Aethons Lab", type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
  // A page to send to clients. Hidden from Google until the owner says it can be found there: the ads show real brands that didn't order them.
  robots: { index: false, follow: true },
};

export default function AdStudio() {
  return <AdStudioPage />;
}
