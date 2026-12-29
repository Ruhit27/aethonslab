import Image from "next/image";
import { chat, ui, whatsapp } from "./copy";

export const waLink = (text: string = chat.hello) => `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(text)}`;

/** Opens a WhatsApp chat with us. `text` is the first line, already written. */
export function Wa({ className, text, tabIndex, onClick, children }: {
  className?: string;
  text?: string;
  tabIndex?: number;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <a className={className} href={waLink(text)} target="_blank" rel="noopener" tabIndex={tabIndex} onClick={onClick}>
      {children}
      <span className="vh">{`, ${ui.newTab}`}</span>
    </a>
  );
}

export function Arrow({ way = "up" }: { way?: "up" | "right" | "down" }) {
  const d = { up: "M6 14 14 6M7.5 6H14v6.5", right: "M4 10h12M11 5l5 5-5 5", down: "m5 8 5 5 5-5" }[way];
  return (
    <svg className="arrow" viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

/** The words of a text link, with its round arrow. */
export function Go({ children }: { children: React.ReactNode }) {
  return <span className="go"><span>{children}</span><i><Arrow /></i></span>;
}

/** A title that comes in word by word as it scrolls into view. Each line of `lines` is its own row. */
export function Words({ lines }: { lines: string | string[] }) {
  const rows = [lines].flat().map((line) => line.split(" "));
  const before = rows.map((_, r) => rows.slice(0, r).reduce((sum, row) => sum + row.length, 0));
  return rows.map((row, r) => (
    <span className="row" key={r}>
      {row.map((word, i) => (
        <span key={i}><span className="w" style={{ "--i": before[r] + i } as React.CSSProperties}>{word}</span>{" "}</span>
      ))}
    </span>
  ));
}

export function Head({ tag, title, lead, children }: { tag: string; title: string | string[]; lead?: string; children?: React.ReactNode }) {
  return (
    <div className="head">
      <div>
        <p className="tag">{tag}</p>
        <h2><Words lines={title} /></h2>
        {lead && <p className="lead">{lead}</p>}
      </div>
      {children}
    </div>
  );
}

export function Art({ name, size = 640, ratio = 1, sizes }: { name: string; size?: number; ratio?: number; sizes?: string }) {
  return <Image className="art" src={`/blue/art/${name}.webp`} alt="" width={size} height={Math.round(size / ratio)} sizes={sizes} />;
}

export function Logo({ tool }: { tool: { name: string; slug?: string; color?: string; dir?: "blue" } }) {
  const from = tool.dir === "blue" ? "/blue/logos" : "/forward-deployed/logos";
  return (
    <span className="tool">
      {tool.slug && <span className="logo" aria-hidden="true" style={{ maskImage: `url(${from}/${tool.slug}.svg)`, background: tool.color }} />}
      <span>{tool.name}</span>
    </span>
  );
}

/** One of our demo screens inside a tablet or a phone. */
export function Device({ screen, phone }: { screen: string; phone?: boolean }) {
  return (
    <span className={phone ? "dev phone" : "dev"}>
      <Image src={`/blue/screens/${screen}.webp`} alt="" width={phone ? 420 : 1000} height={phone ? 800 : 717} unoptimized />
    </span>
  );
}

/** A row that never stops moving. The second copy is what makes the loop seamless. */
export function Belt({ back, slow, children }: { back?: boolean; slow?: boolean; children: React.ReactNode }) {
  return (
    <div className={["belt", back && "back", slow && "slow"].filter(Boolean).join(" ")}>
      <div>{children}</div>
      <div aria-hidden="true">{children}</div>
    </div>
  );
}

/** The moving blue background of the first screen and the 404: soft lights behind, glass strips in front. */
export function Lights() {
  return (
    <div className="lights" aria-hidden="true">
      <b /><b /><b /><b /><b /><b />
      <i /><i /><i /><i /><i />
    </div>
  );
}
