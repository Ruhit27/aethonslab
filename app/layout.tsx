import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const sans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const title = "Aethon Lab | AI video ads for small businesses";
const description =
  "Cinematic video ads and product photos made with AI from your real products. Free samples first. For small businesses in the UK, US, Australia and Europe.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.aethonslab.com"),
  title,
  description,
  openGraph: { title, description, url: "/", siteName: "Aethon Lab", type: "website" },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = { themeColor: "#f3f3f1", colorScheme: "light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
