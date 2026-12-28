import { ui, whatsapp } from "./copy";

/** Opens a WhatsApp chat with us, with the first line already written. */
export function WhatsAppLink({ message = whatsapp.hello, className, onClick, children }: {
  message?: string;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <a className={className} href={`https://wa.me/${whatsapp.number}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener" onClick={onClick}>
      <span className="logo wa" aria-hidden="true" />
      <span>{children}</span>
      <span className="vh">{`, ${ui.newTab}`}</span>
    </a>
  );
}
