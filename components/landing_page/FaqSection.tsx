import { FAQ } from "./content";
import { SectionHead } from "./kit";

export function FaqSection({ faq = FAQ }: { faq?: typeof FAQ }) {
  const middle = Math.ceil(faq.items.length / 2);
  const columns = [faq.items.slice(0, middle), faq.items.slice(middle)];

  return (
    <section id="faq" className="sec">
      <div className="shell">
        <SectionHead eyebrow={faq.eyebrow} title={faq.title} />
        <div className="reveal mt-6 grid items-start gap-2.5 md:grid-cols-2">
          {columns.map((column, index) => (
            <div key={index} className="flex flex-col gap-2.5">
              {column.map((item) => (
                <details key={item.q} className="faq-item">
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
