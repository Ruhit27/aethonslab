import { STEPS } from "./content";
import { SectionHead } from "./kit";

export function StepsSection() {
  return (
    <section id="how-it-starts" className="sec">
      <div className="shell">
        <SectionHead eyebrow={STEPS.eyebrow} title={STEPS.title} />
        <ol className="mt-6 grid gap-7 md:grid-cols-3">
          {STEPS.items.map((step, index) => (
            <li key={step.title} className="reveal flex flex-col gap-3">
              <span className="step-num">{index + 1}</span>
              <h3 className="card-title">{step.title}</h3>
              <p className="text-[length:var(--fs-sm)] leading-[1.6] text-ink-2">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
