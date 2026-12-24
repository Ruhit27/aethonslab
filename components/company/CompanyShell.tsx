import "./company.css";
import { COPY, type Locale } from "./copy";
import { commissioner } from "./fonts";

/** The document around every company page: used by both root layouts and the 404. */
export function CompanyShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} className={commissioner.variable}>
      <body>
        <a className="skip" href="#main">{COPY[locale].ui.skip}</a>
        {children}
      </body>
    </html>
  );
}
