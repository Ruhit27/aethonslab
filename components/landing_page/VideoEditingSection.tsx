import { EDITING_MESSAGE, VIDEO_EDITING, whatsappHref } from "./content";
import { ExternalLink, SectionHead } from "./kit";

export function VideoEditingSection() {
  return (
    <section id="video-editing" className="sec">
      <div className="shell">
        <SectionHead
          eyebrow={VIDEO_EDITING.eyebrow}
          title={VIDEO_EDITING.title}
          lead={VIDEO_EDITING.lead}
          center
        />

        <div className="reveal panel mt-[var(--s5)] grid gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div>
            <p className="eyebrow text-coral">{VIDEO_EDITING.panelEyebrow}</p>
            <h3 className="mt-2 text-[length:var(--fs-h3)] leading-[1.05] tracking-[-0.02em] text-paper">
              {VIDEO_EDITING.panelTitle}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {VIDEO_EDITING.chips.map((chip) => (
                <span key={chip} className="panel-chip">
                  {chip}
                </span>
              ))}
            </div>
            <p className="mt-4 max-w-[56ch] text-[length:var(--fs-base)] leading-[1.6] text-[color:var(--paper-65)]">
              {VIDEO_EDITING.body}
            </p>
            <ExternalLink href={whatsappHref(EDITING_MESSAGE)} className="btn btn-primary mt-6">
              {VIDEO_EDITING.button} →
            </ExternalLink>
          </div>

          <div className="border-t-[1.5px] border-dashed border-[color:var(--paper-40)] pt-6 md:border-l-[1.5px] md:border-t-0 md:pl-8 md:pt-0">
            <h4 className="eyebrow text-[color:var(--paper-65)]">{VIDEO_EDITING.listTitle}</h4>
            <ul className="mt-4 flex flex-col gap-3.5 text-[length:var(--fs-sm)] font-medium leading-[1.4] text-paper">
              {VIDEO_EDITING.list.map((item) => (
                <li key={item} className="flex items-center gap-3.5">
                  <span className="pkg-check text-ink" aria-hidden="true">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
