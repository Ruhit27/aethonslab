import Link from "next/link";
import { cn } from "@/lib/utils";

/** The eyebrow, heading and optional lead that open most sections. */
export function SectionHead({
  eyebrow,
  title,
  lead,
  center = false,
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("reveal", center && "flex flex-col items-center text-center", className)}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="h2">{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

/**
 * A link inside the site. Links to a homepage section stay plain anchors: going
 * through next/link after a page change can stack hashes (/#reels#brand-deals).
 */
export function SiteLink({
  href,
  className,
  onClick,
  children,
}: {
  href: string;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  const props = { href, className, onClick };
  return href.includes("#") ? <a {...props}>{children}</a> : <Link {...props}>{children}</Link>;
}

/** Opens in a new tab: every use is WhatsApp, Instagram or the media kit. */
export function ExternalLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
