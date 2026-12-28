import { Brand } from "@/components/company/Brand";
import { footer, nav, ui } from "./copy";
import { WhatsAppLink } from "./WhatsAppLink";

/** `base` is the home page's address when the footer is on another page (the 404). */
export function Footer({ base = "" }: { base?: string }) {
  return (
    <footer>
      <div className="wrap">
        <div>
          <Brand href={base || "#main"} label={ui.home} />
          <p>{footer.line}</p>
        </div>
        <div>
          <ul>
            <li><a href={`${base}#services`}>{nav.services}</a></li>
            <li><a href={`${base}#how`}>{nav.how}</a></li>
            <li><a href={`${base}#about`}>{nav.about}</a></li>
            <li><WhatsAppLink>{footer.contact}</WhatsAppLink></li>
          </ul>
          <p>© {new Date().getFullYear()} Aethon Lab</p>
        </div>
      </div>
    </footer>
  );
}
