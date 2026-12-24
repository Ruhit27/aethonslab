import { CompanyShell } from "@/components/company/CompanyShell";
import { companyMetadata, companyViewport } from "@/components/company/metadata";

// Root layout of the English company site. Each language has its own, so <html lang> is right.
export const metadata = companyMetadata("en");
export const viewport = companyViewport;

export default function CompanyEnLayout({ children }: { children: React.ReactNode }) {
  return <CompanyShell locale="en">{children}</CompanyShell>;
}
