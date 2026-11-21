import type { Metadata, Viewport } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const display = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const body = DM_Sans({
  variable: "--font-dm",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const title = "Aethon Lab | Grow a page that brands pay for";
const description =
  "The system behind @10x.with.ai and our other pages, 38.7K followers and a 2.9M-view reel, inside one community. Join the waitlist for one of 30 founding seats.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.aethonslab.com"),
  title,
  description,
  openGraph: { title, description, url: "/", siteName: "Aethon Lab", type: "website" },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = { themeColor: "#07090d", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} no-js`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
