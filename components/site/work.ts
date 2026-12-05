/**
 * The portfolio: the current site's 7 projects, now with case studies at /work/<id>.
 * Facts come from the old site copy and public/work/SOURCES.md. Anything the team still
 * has to supply (results) is a visible [...] placeholder. Never invent a number or a quote.
 */

export const WORK_FILTERS = [
  { slug: "brand-story-ads", name: "Brand Story Ads" },
  { slug: "product-ads", name: "Product Ads" },
  { slug: "social-ads", name: "Social Ads" },
  { slug: "walkthroughs", name: "Walkthroughs" },
  { slug: "photo-sets", name: "Photo Sets" },
  { slug: "websites", name: "Websites" },
  { slug: "client-work", name: "Client Work" },
] as const;

export type WorkFilter = (typeof WORK_FILTERS)[number]["slug"];

export type Project = {
  id: string;
  title: string;
  /** The one red word in the title. Missing = the last word. */
  red?: string;
  tags: WorkFilter[];
  /** Missing = made in-house. */
  client?: { name: string; logo: string };
  aspect: "16:9" | "9:16" | "1:1";
  runtime: string;
  tools: string;
  sound?: boolean;
  summary: string;
  brief: string;
  made: string[];
  /** Only real results. A string in [brackets] is a placeholder for the team. */
  result: string;
  behind: string[];
};

export const PROJECTS: Project[] = [
  {
    id: "applied-400",
    title: "Applied to 400",
    tags: ["client-work", "social-ads"],
    client: { name: "FlickHire", logo: "/logos/flickhire.png" },
    aspect: "9:16",
    runtime: "00:44",
    tools: "3D animation · voice · edit",
    sound: true,
    summary: "A character-led reel for FlickHire's job-search app, with an animated opener and their mascot.",
    brief: "A vertical reel for FlickHire's job-search app, led by a character, with the app's own mascot in it.",
    made: [
      "A 44-second vertical reel with an animated opener.",
      "A 3D character carries the story, with FlickHire's mascot.",
      "Voice, sound and edit, ready to post.",
    ],
    result: "[Result: views, saves or what FlickHire said. Leave out if there's none to share.]",
    behind: ["3D animated shots, a recorded voice and the final edit.", "Shared here with FlickHire's OK."],
  },
  {
    id: "story",
    title: "Second Chance",
    tags: ["brand-story-ads"],
    aspect: "9:16",
    runtime: "01:00",
    tools: "Seedance 2.0 · 15 shots",
    summary: "A short animated film with recurring characters across three time periods.",
    brief:
      "Our own test of the format we use for emotional brand stories: can the same characters stay recognisable across three time periods, inside one minute?",
    made: [
      "A one-minute animated short film in 15 shots.",
      "Recurring characters, carried across three time periods.",
      "Vertical, cut for feeds.",
    ],
    result: "[Result, if any: where it ran and how it did.]",
    behind: ["15 clips made with Seedance 2.0 on Higgsfield, 26 Nov 2026.", "Original characters, edited into one film."],
  },
  {
    id: "walkthrough",
    title: "Family home walkthrough",
    red: "walkthrough",
    tags: ["walkthroughs"],
    aspect: "16:9",
    runtime: "00:30",
    tools: "Kling 3.0 · from 7 listing photos",
    summary: "Street to garden in one continuous move, built only from the property's own photos.",
    brief: "Show a family home from the street to the garden in one continuous move, using only the property's own listing photos.",
    made: [
      "A 30-second wide tour, street to garden.",
      "Built from 7 listing photos. Nothing added, nothing redesigned.",
    ],
    result: "[Result, if any: enquiries, views or what the owner said.]",
    behind: ["6 clips made with Kling 3.0 on Higgsfield, 23 Nov 2026, then stitched into one move.", "Shown with permission."],
  },
  {
    id: "earth",
    title: "Through the Earth",
    tags: ["social-ads"],
    aspect: "1:1",
    runtime: "00:40",
    tools: "MAGI-2 · 10 shots",
    summary: "A 3D explainer with one consistent character falling through the planet.",
    brief: "Our own test: explain one idea in 40 seconds with a single 3D character who stays the same from the first shot to the last.",
    made: ["A 40-second square explainer in 10 shots.", "One character, kept consistent the whole way down."],
    result: "[Result, if any: where it ran and how it did.]",
    behind: ["10 clips made with MAGI-2 on Higgsfield, 26 Nov 2026.", "An original character."],
  },
  {
    id: "shop-gig",
    title: "Phone photo to studio ad",
    red: "studio",
    tags: ["product-ads"],
    aspect: "9:16",
    runtime: "00:28",
    tools: "Product shot · 5-sec ad",
    sound: true,
    summary: "One phone photo of a handmade product turned into a studio shot and a short spinning ad.",
    brief: "Start from a single phone photo of a handmade product and see how far it goes: a studio shot, then a short ad.",
    made: ["A clean studio product shot from the phone photo.", "A 5-second spinning product ad.", "A 28-second reel showing the before and after."],
    result: "[Result, if any: views and saves on @10x.with.ai.]",
    behind: ["Posted on our own page, @10x.with.ai."],
  },
  {
    id: "zero-offers",
    title: "Zero Offers",
    tags: ["client-work", "social-ads"],
    client: { name: "FlickHire", logo: "/logos/flickhire.png" },
    aspect: "9:16",
    runtime: "00:49",
    tools: "3D animation · voice · edit",
    sound: true,
    summary: "A story reel for FlickHire, posted on their page and on @10x.with.ai.",
    brief: "A story reel for FlickHire that works on their own page and on ours.",
    made: ["A 49-second vertical story reel.", "3D animation, voice and edit."],
    result: "[Result: views, saves or what FlickHire said. Leave out if there's none to share.]",
    behind: ["Posted on FlickHire's page and on @10x.with.ai.", "Shared here with FlickHire's OK."],
  },
  {
    id: "influencer",
    title: "AI creator for product promos",
    red: "creator",
    tags: ["social-ads", "product-ads"],
    aspect: "9:16",
    runtime: "00:10",
    tools: "Seedance 2.0 · original character",
    summary: "A fictional creator who steps out of a laptop screen.",
    brief: "Give a product a face without hiring one: a fictional creator who can present it in a short vertical clip.",
    made: ["A 10-second vertical clip.", "An original, fictional creator who steps out of a laptop screen."],
    result: "[Result, if any: where it ran and how it did.]",
    behind: ["2 clips made with Seedance 2.0 on Higgsfield, 24 Nov 2026.", "The character is fictional."],
  },
];

/** The featured client film at the top of /work. The team can change it. */
export const FEATURED_ID = "applied-400";

/** True when the text still holds a [placeholder] anywhere: such text is hidden, never shown. */
export const isPlaceholder = (s: string) => /\[[^\]]+\]/.test(s);

export const projectHref = (p: Project) => `/work/${p.id}`;

/** Filters that have at least one project, in the brief's order. */
export const activeFilters = () =>
  WORK_FILTERS.filter((f) => PROJECTS.some((p) => p.tags.includes(f.slug))).map((f) => ({
    ...f,
    count: PROJECTS.filter((p) => p.tags.includes(f.slug)).length,
  }));
