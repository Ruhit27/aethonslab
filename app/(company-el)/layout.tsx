import { CompanyShell } from "@/components/company/CompanyShell";
import { companyMetadata, companyViewport } from "@/components/company/metadata";

// Root layout of the Greek company site. Each language has its own, so <html lang> is right.
export const metadata = companyMetadata("el");
export const viewport = companyViewport;

export default function CompanyElLayout({ children }: { children: React.ReactNode }) {
  return <CompanyShell locale="el">{children}</CompanyShell>;
}
