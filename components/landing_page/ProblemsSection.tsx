import { PROBLEMS } from "./content";
import { SectionHead } from "./kit";

const ink = "var(--ink)";
const sun = "var(--sun)";
const coral = "var(--coral)";
const paper = "var(--paper)";

/** Small hand-drawn icons in the page's ink, yellow and coral. */
const ICONS: Record<(typeof PROBLEMS.cards)[number]["icon"], React.ReactNode> = {
  calendar: (
    <>
      <rect x="11" y="13" width="42" height="40" rx="5" fill={ink} transform="translate(2 2)" />
      <rect x="11" y="13" width="42" height="40" rx="5" fill={paper} stroke={ink} strokeWidth="2.5" />
      <path d="M11 18a5 5 0 0 1 5-5h32a5 5 0 0 1 5 5v7H11z" fill={sun} stroke={ink} strokeWidth="2.5" />
      <path d="M21 8v10M43 8v10" stroke={ink} strokeWidth="3" strokeLinecap="round" />
      <path d="m21 33 6 6m0-6-6 6m16-6 6 6m0-6-6 6" stroke={coral} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  camera: (
    <>
      <circle cx="32" cy="32" r="24" fill={sun} stroke={ink} strokeWidth="2.5" />
      <rect x="15" y="23" width="25" height="19" rx="4" fill={paper} stroke={ink} strokeWidth="2.5" />
      <path d="m40 29 10-5v17l-10-5z" fill={paper} stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M13 49 51 15" stroke={coral} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  megaphone: (
    <>
      <path d="M11 27v11l7 1V26z" fill={ink} stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="m18 26 26-13v39L18 39z" fill={sun} stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="m22 40 3 13h7l-3-11" fill={paper} stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M51 25 57 22M52 33h7M51 41l6 3" stroke={coral} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  box: (
    <>
      <path d="m32 10 22 11v24L32 56 10 45V21z" fill={paper} stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="m10 21 22 11 22-11-22-11z" fill={sun} stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M32 32v24" stroke={ink} strokeWidth="2.5" />
      <path d="m18 36 7 3.5M18 43l7 3.5" stroke={coral} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  coins: (
    <>
      <ellipse cx="24" cy="46" rx="15" ry="7" fill={ink} stroke={ink} strokeWidth="2.5" />
      <ellipse cx="24" cy="41" rx="15" ry="7" fill={sun} stroke={ink} strokeWidth="2.5" />
      <path d="M9 27v14c0 3.9 6.7 7 15 7s15-3.100 15-7V27" fill={sun} stroke={ink} strokeWidth="2.5" />
      <ellipse cx="24" cy="27" rx="15" ry="7" fill={paper} stroke={ink} strokeWidth="2.5" />
      <path d="M50 46V14M43 21l7-7 7 7" stroke={coral} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  copies: (
    <>
      <rect x="23" y="9" width="28" height="36" rx="4" fill={ink} stroke={ink} strokeWidth="2.5" />
      <rect x="18" y="14" width="28" height="36" rx="4" fill={sun} stroke={ink} strokeWidth="2.5" />
      <rect x="13" y="19" width="28" height="36" rx="4" fill={paper} stroke={ink} strokeWidth="2.5" />
      <path d="M20 30h14M20 37h14M20 44h8" stroke={coral} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
};

export function ProblemsSection() {
  return (
    <section className="sec">
      <div className="shell">
        <SectionHead eyebrow={PROBLEMS.eyebrow} title={PROBLEMS.title} center />

        <div className="mt-[var(--s4)] grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {PROBLEMS.cards.map((card) => (
            <article key={card.title} className="reveal card card-hover flex flex-col gap-3 p-[var(--pad-card)]">
              <svg viewBox="0 0 64 64" width="64" height="64" fill="none" aria-hidden="true">
                {ICONS[card.icon]}
              </svg>
              <h3 className="card-title">{card.title}</h3>
              <p className="card-body">{card.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
