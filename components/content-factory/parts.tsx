import { Title } from "@/components/site/Title";
import { PaintStroke } from "@/components/site/PaintStroke";
import { BuyButton } from "./BuyButton";
import { CURRENCY, FAQ, TESTIMONIALS, type Course } from "./data";

const pad = (n: number) => String(n).padStart(2, "0");
export const money = (n: number) => `${CURRENCY}${n}`;

/** A red rubber stamp, the Content Factory's own (the Aethon one says Aethon). Decorative. */
export function CFStamp({ className }: { className?: string }) {
  return (
    <div className={`stamp${className ? ` ${className}` : ""}`} aria-hidden="true">
      <span>Content Factory</span>
      <b>Pay once</b>
      <span>Keep it forever</span>
    </div>
  );
}

/** One course on sale: name, what's in it, price and a Buy button. */
export function CourseCard({ course, index, creatorName }: { course: Course; index: number; creatorName: string }) {
  return (
    <article className="cf-card" aria-labelledby={`card-${course.id}`}>
      <p className="label cf-card-kicker">
        Course {pad(index)} · {course.id === "pack" ? `${creatorName}'s own` : "The full system"}
      </p>
      <h3 id={`card-${course.id}`} className="cf-card-title">
        <Title text={course.name} red={course.red} />
      </h3>
      <p className="cf-card-tag">{course.tagline}</p>
      <ul className="cf-card-list">
        {course.includes.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <div className="cf-card-foot">
        <p className="cf-price">
          {money(course.price)}
          <span className="label">one payment</span>
        </p>
        <BuyButton label={`Buy ${course.name}`} red={course.id === "faceless"} />
      </div>
    </article>
  );
}

/** The lesson list for one course. */
export function Curriculum({ course }: { course: Course }) {
  return (
    <div className="cf-curr">
      <h3 className="cf-curr-title">
        {course.name}
        <span className="label">{course.lessons.length} lessons</span>
      </h3>
      <ol className="cf-curr-list">
        {course.lessons.map((l, i) => (
          <li key={l.title}>
            <span className="cf-curr-n">{pad(i + 1)}</span>
            <div>
              <p className="cf-curr-name">{l.title}</p>
              {l.note && <p className="cf-curr-note">{l.note}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="sec cf-wins" aria-labelledby="wins-title">
      <PaintStroke shape="arc" className="cf-wins-stroke" scroll />
      <div className="wrap">
        <div className="sec-head">
          <p className="kicker">Results</p>
          <h2 id="wins-title" className="sec-title">
            <Title text="Student wins" red="wins" />
          </h2>
        </div>
        <ul className="cf-wins-grid">
          {TESTIMONIALS.map((t, i) => (
            <li key={i} className="cf-win">
              <p className="cf-win-result">{t.result}</p>
              <blockquote>“{t.quote}”</blockquote>
              <p className="label">{t.who}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="sec cf-faq" aria-labelledby="faq-title">
      <PaintStroke shape="drag" className="cf-faq-stroke" scroll />
      <div className="wrap cf-faq-grid">
        <div className="sec-head">
          <p className="kicker">FAQ</p>
          <h2 id="faq-title" className="sec-title">
            <Title text="Questions, answered" red="answered" />
          </h2>
        </div>
        <div className="cf-faq-list">
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CFFooter() {
  return (
    <footer className="cf-footer">
      <div className="wrap cf-footer-row">
        <p className="cf-brand-name">Content Factory</p>
        <p className="label">© {new Date().getFullYear()} Content Factory. Courses by creators who grew their own pages.</p>
      </div>
    </footer>
  );
}
