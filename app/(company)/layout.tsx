import { HomeShell, homeMetadata, homeViewport } from "@/components/home/HomeShell";

// Root layout of the English home page. Greek (/el) has its own, so <html lang> is right.
export const metadata = homeMetadata;
export const viewport = homeViewport;

export default function CompanyEnLayout({ children }: { children: React.ReactNode }) {
  return <HomeShell>{children}</HomeShell>;
}
