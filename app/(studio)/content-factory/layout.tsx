import type { Metadata } from "next";
import { CFHeader } from "@/components/content-factory/CFHeader";
import { CFFooter } from "@/components/content-factory/parts";

// Its own site on the same domain: own name, own header and footer, no Aethon links.
// Demo pages: kept out of search until the owner says they're live.
export const metadata: Metadata = {
  title: { default: "Content Factory", template: "%s | Content Factory" },
  description: "Courses from creators who grew their own pages with AI.",
  openGraph: { siteName: "Content Factory", type: "website" },
  robots: { index: false, follow: false },
};

export default function ContentFactoryLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="cf">
      <CFHeader />
      {children}
      <CFFooter />
    </div>
  );
}
