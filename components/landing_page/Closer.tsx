import Image from "next/image";
import { CLOSER, INSTAGRAM_HREF, whatsappHref } from "./content";
import { ExternalLink } from "./kit";

export function Closer({ content = CLOSER }: { content?: typeof CLOSER }) {
  return (
    <section className="closer sec">
      <div className="shell">
        <div className="relative pt-0 md:pt-10">
          <div className="reveal card relative p-[clamp(24px,4vw,56px)] shadow-[var(--sh-5)]">
            <div className="md:max-w-[56%]">
              <h2 className="h2 mt-0">{content.title}</h2>
              <p className="lead">{content.body}</p>
              <ExternalLink href={whatsappHref(content.message)} className="btn btn-primary mt-7">
                {content.button}
              </ExternalLink>
              <p className="mono-note mt-4">
                <ExternalLink href={INSTAGRAM_HREF} className="underline underline-offset-2">
                  {content.link}
                </ExternalLink>
              </p>
            </div>
            <Image
              src="/brand/mascot-crown.webp"
              alt="The crowned orange 3D mascot of @10x.with.ai"
              width={560}
              height={541}
              sizes="(max-width: 767px) 60vw, 460px"
              className="closer-mascot"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
