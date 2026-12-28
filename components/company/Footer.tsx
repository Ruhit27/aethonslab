import { Brand } from "./Brand";
import type { Copy } from "./copy";

/** `base` is the home page's address when the footer is on another page (the 404). */
export function Footer({ copy, base = "" }: { copy: Copy; base?: string }) {
  const { nav, footer, ui } = copy;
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
            <li><a href={`${base}#projects`}>{nav.projects}</a></li>
            <li><a href={`${base}#about`}>{nav.about}</a></li>
            <li><a href={`${base}#contact`}>{footer.contact}</a></li>
          </ul>
          <p>© {new Date().getFullYear()} Aethons Lab</p>
        </div>
      </div>
    </footer>
  );
}
