import type { Metadata, Viewport } from "next";
import "./blue.css";
import { meta, ui } from "./copy";
import { outfit } from "./fonts";

export const homeMetadata: Metadata = {
  metadataBase: new URL("https://www.aethonslab.com"),
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/", languages: { en: "/", el: "/el", "x-default": "/" } },
  openGraph: { title: meta.title, description: meta.description, url: "/", siteName: "Aethons Lab", type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
};

export const homeViewport: Viewport = { themeColor: "#1a52e8", colorScheme: "light" };

/** The document around the home page and the 404. */
export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={outfit.variable}>
      <body>
        <a className="skip" href="#main">{ui.skip}</a>
        {children}
      </body>
    </html>
  );
}
