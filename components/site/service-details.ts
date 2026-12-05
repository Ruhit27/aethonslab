/**
 * What each service page says. Facts come from the previous site's packages and FAQ
 * (components/studio/content.ts). Anything the team hasn't decided yet is a visible
 * `[...]` or `$X` placeholder: never fill one with a guess.
 *
 * Proof links point at the 7 projects in components/studio/content.ts (WORK); their
 * case studies will live at /work/<id>.
 */

export type Spec = { label: string; value: string };
export type Step = { title: string; body: string };
export type QA = { q: string; a: string };

export type Demo = {
  kind: "ad" | "search" | "web" | "growth";
  before: string;
  after: string;
};

export type ServiceDetail = {
  /** Short line under the title on the overview page and the meta description. */
  specs: Spec[];
  included: string[];
  demo: Demo;
  /** Show the 3D reels instead of the before/after demo. */
  reels?: boolean;
  steps: [Step, Step, Step];
  /** Project ids from WORK, 0–3 of them. */
  proof: string[];
  faq: QA[];
  pairs: string[];
};

const AD_DEMO: Demo = {
  kind: "ad",
  before: "[Before: the client's own plain product photo]",
  after: "[After: the finished ad made from it]",
};

const AI_FAQ: QA = {
  q: "Is it made with AI?",
  a: "Yes. We generate the footage with AI video models, working from your real product photos, so there's no crew, location or reshoot fee. Every piece is scripted, checked and edited before you see it.",
};

const LOOKS_REAL: QA = {
  q: "Will it look like my actual products?",
  a: "We start from your own photos, packaging and logo, so the product on screen is yours. If something looks off, it's fixed in the revision round.",
};

const PAYMENT: QA = {
  q: "How do I pay?",
  a: "By card or PayPal. Half up front and half on delivery.",
};

const AD_STEPS: [Step, Step, Step] = [
  {
    title: "Free samples",
    body: "We study your website and Instagram, then make 7 images of what you actually sell. They're yours to keep.",
  },
  {
    title: "You pick the concept",
    body: "We pitch 5 concepts. You choose one and we write it shot by shot before anything is made.",
  },
  {
    title: "Your ad, delivered",
    body: "We make, cut and finish it, then send it in wide and vertical versions with one round of changes.",
  },
];

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  "ai-video-ads": {
    specs: [
      { label: "Concepts", value: "5 to choose from" },
      { label: "Length", value: "30–45 sec" },
      { label: "Formats", value: "16:9 and 9:16" },
      { label: "Turnaround", value: "3 working days after you pick" },
      { label: "Changes", value: "1 round" },
    ],
    included: ["A shot-by-shot script", "Your real products and packaging", "Music and captions", "Wide and vertical versions"],
    demo: AD_DEMO,
    steps: AD_STEPS,
    proof: ["shop-gig", "story", "applied-400"],
    faq: [
      AI_FAQ,
      LOOKS_REAL,
      {
        q: "What do you need from me?",
        a: "Your website or Instagram, a few product photos and your logo file.",
      },
      PAYMENT,
    ],
    pairs: ["social-ads", "product-photos", "brand-story-ads"],
  },

  "brand-story-ads": {
    specs: [
      { label: "Concepts", value: "5 to choose from" },
      { label: "Length", value: "30–60 sec" },
      { label: "Format", value: "16:9, plus [9:16 cut]" },
      { label: "Turnaround", value: "[X] working days" },
      { label: "Changes", value: "1 round" },
    ],
    included: ["Characters and a story built around your brand", "A shot-by-shot script", "Voice, music and captions [confirm]", "Your product and logo in the final scene"],
    demo: AD_DEMO,
    steps: AD_STEPS,
    proof: ["story", "applied-400", "zero-offers"],
    faq: [
      AI_FAQ,
      {
        q: "Who is this for?",
        a: "Bakeries, cafés and family businesses with a story worth telling: how you started, who you make it for, why it matters.",
      },
      {
        q: "Can the same characters come back?",
        a: "Yes. We keep characters consistent from shot to shot, so they can return in your next ad.",
      },
      PAYMENT,
    ],
    pairs: ["ai-video-ads", "social-ads", "social-media-growth"],
  },

  "3d-animated-ads": {
    specs: [
      { label: "Concepts", value: "3 stories to choose from" },
      { label: "Length", value: "25–40 sec" },
      { label: "Formats", value: "9:16 and 1:1" },
      { label: "Turnaround", value: "5 working days after you pick" },
      { label: "Changes", value: "1 round" },
    ],
    included: [
      "Original Pixar-style characters made for your brand",
      "A story with a hook, a twist and a payoff",
      "Voices, music and captions",
      "Vertical and square versions",
    ],
    demo: AD_DEMO,
    reels: true,
    steps: [
      {
        title: "Meet your cast",
        body: "We design the characters for your brand and send you their look before any scene is made.",
      },
      {
        title: "You pick the story",
        body: "We pitch 3 short stories. You choose one and we write it scene by scene.",
      },
      {
        title: "Your film, delivered",
        body: "We animate, voice and cut it, then send vertical and square versions with one round of changes.",
      },
    ],
    proof: [],
    faq: [
      AI_FAQ,
      {
        q: "Are these the same as the reels on this page?",
        a: "Yes. Every reel here is ours, made for our own pages @clutch.miles and @oneprompt.fix with the same process we use for you.",
      },
      {
        q: "Can the characters come back in my next ad?",
        a: "Yes. They're your characters. We keep their faces and style the same, so they can star in a series.",
      },
      PAYMENT,
    ],
    pairs: ["brand-story-ads", "social-ads", "social-media-growth"],
  },

  "product-ads": {
    specs: [
      { label: "Concepts", value: "5 to choose from" },
      { label: "Length", value: "30 sec" },
      { label: "Format", value: "16:9, plus [9:16 cut]" },
      { label: "Turnaround", value: "[X] working days" },
      { label: "Changes", value: "1 round" },
    ],
    included: ["A black set, hard light and slow camera moves", "Built from your own product photos", "Music and captions", "A product end card with your logo"],
    demo: AD_DEMO,
    steps: AD_STEPS,
    proof: ["shop-gig", "influencer"],
    faq: [
      LOOKS_REAL,
      {
        q: "What products work best?",
        a: "Things with a shape and a finish worth showing: equipment, bottles, candles, skincare.",
      },
      AI_FAQ,
      PAYMENT,
    ],
    pairs: ["product-photos", "social-ads", "ai-video-ads"],
  },

  "social-ads": {
    specs: [
      { label: "Clips", value: "[X] vertical shorts" },
      { label: "Length", value: "10 sec each" },
      { label: "Format", value: "9:16" },
      { label: "Turnaround", value: "[X] working days" },
      { label: "Changes", value: "1 round" },
    ],
    included: ["A strong hook up front", "Hook text on each short", "Your real products", "Ready for Reels and TikTok"],
    demo: AD_DEMO,
    steps: AD_STEPS,
    proof: ["zero-offers", "influencer", "applied-400"],
    faq: [
      {
        q: "Can these be cut from a longer ad?",
        a: "Yes. With an AI Video Ad, we can cut vertical shorts from the same footage so everything matches.",
      },
      AI_FAQ,
      LOOKS_REAL,
      PAYMENT,
    ],
    pairs: ["ai-video-ads", "social-media-growth", "product-ads"],
  },

  "walkthrough-videos": {
    specs: [
      { label: "Length", value: "45–90 sec" },
      { label: "Format", value: "16:9, plus [9:16 cut]" },
      { label: "Built from", value: "Your floor plan and room photos" },
      { label: "Turnaround", value: "[X] working days" },
      { label: "Changes", value: "1 round" },
    ],
    included: ["One continuous guided route through the space", "Nothing added or redesigned", "Music [confirm]", "For homes, holiday parks and venues"],
    demo: {
      kind: "ad",
      before: "[Before: the listing's own room photos]",
      after: "[After: the walkthrough made from them]",
    },
    steps: [
      { title: "Send the plan", body: "The floor plan and a photo of each room. That's all we need." },
      { title: "We plan the route", body: "We map one continuous move through the space, from the street to the garden." },
      { title: "Your tour, delivered", body: "The finished walkthrough, with one round of changes." },
    ],
    proof: ["walkthrough"],
    faq: [
      {
        q: "What do you need from me?",
        a: "The floor plan and a photo of each room.",
      },
      {
        q: "Will you change how the place looks?",
        a: "No. It's built only from the property's own photos. Nothing added, nothing redesigned.",
      },
      AI_FAQ,
      PAYMENT,
    ],
    pairs: ["product-photos", "website-design", "social-ads"],
  },

  "product-photos": {
    specs: [
      { label: "Images", value: "20 edited stills" },
      { label: "Crops", value: "Square, portrait and wide" },
      { label: "Built from", value: "Your real products and packaging" },
      { label: "Turnaround", value: "[X] working days" },
      { label: "Changes", value: "[X] round" },
    ],
    included: ["Product shots on clean sets", "Lifestyle and seasonal scenes", "Ready for your shop, menu and feed"],
    demo: {
      kind: "ad",
      before: "[Before: a phone photo of the product]",
      after: "[After: the finished studio and lifestyle shots]",
    },
    steps: [
      { title: "Free samples", body: "7 images of your real products, free to keep. A good way to judge the style." },
      { title: "Pick the looks", body: "Studio, lifestyle, seasonal: you choose the mix for the full set." },
      { title: "Your set, delivered", body: "20 edited images in square, portrait and wide crops." },
    ],
    proof: ["shop-gig"],
    faq: [
      LOOKS_REAL,
      {
        q: "What do you need from me?",
        a: "A few photos of each product, even phone photos, plus your packaging and logo.",
      },
      PAYMENT,
    ],
    pairs: ["product-ads", "ai-video-ads", "website-design"],
  },

  seo: {
    specs: [
      { label: "Scope", value: "[Pages / keywords covered]" },
      { label: "Reporting", value: "[How often]" },
      { label: "First results", value: "[Typical timeframe]" },
      { label: "Contract", value: "[One-off or monthly]" },
    ],
    included: ["A check of how your site shows up today", "Fixes to the pages that matter most", "Search terms your customers actually use", "[Confirm the rest of the scope]"],
    demo: {
      kind: "search",
      before: "[Before: where the client ranked]",
      after: "[After: where they rank now]",
    },
    steps: [
      { title: "Check", body: "We look at where you show up today, and where your competitors do." },
      { title: "Fix", body: "We fix the pages and words that keep you from being found." },
      { title: "Track", body: "We watch your rankings and report back to you." },
    ],
    proof: [],
    faq: [
      {
        q: "How long until I see results?",
        a: "[The team's honest answer goes here.]",
      },
      {
        q: "Do I need a new website?",
        a: "Not usually. We work with the site you have. If it's holding you back, we'll say so.",
      },
      PAYMENT,
    ],
    pairs: ["aeo", "website-design", "social-media-growth"],
  },

  aeo: {
    specs: [
      { label: "Scope", value: "[AI assistants and questions covered]" },
      { label: "Reporting", value: "[How often]" },
      { label: "First results", value: "[Typical timeframe]" },
      { label: "Contract", value: "[One-off or monthly]" },
    ],
    included: ["A check of what ChatGPT and AI search say about you today", "Clear, quotable answers about your business on your site", "[Confirm the rest of the scope]"],
    demo: {
      kind: "search",
      before: "[Before: an AI answer that didn't mention the client]",
      after: "[After: the AI answer that recommends them]",
    },
    steps: [
      { title: "Ask", body: "We ask ChatGPT and AI search the questions your customers ask, and note who gets recommended." },
      { title: "Fix", body: "We make your business easy for them to understand and quote." },
      { title: "Track", body: "We ask again and report what changed." },
    ],
    proof: [],
    faq: [
      {
        q: "What's the difference between SEO and AEO?",
        a: "SEO gets you ranked in Google's list of links. AEO gets you named in the answer when someone asks ChatGPT or an AI search tool what to buy.",
      },
      {
        q: "How long until I see results?",
        a: "[The team's honest answer goes here.]",
      },
      PAYMENT,
    ],
    pairs: ["seo", "website-design", "ai-video-ads"],
  },

  "website-design": {
    specs: [
      { label: "Pages", value: "[X] pages" },
      { label: "Turnaround", value: "[X] weeks" },
      { label: "Changes", value: "[X] rounds" },
      { label: "Hosting", value: "[Included or not]" },
    ],
    included: ["Design and build", "Works on phones first", "Your photos, films and products in it", "[Confirm the rest of the scope]"],
    demo: {
      kind: "web",
      before: "[A live preview of a site we built]",
      after: "",
    },
    steps: [
      { title: "Brief", body: "We learn what you sell, who buys it and what the site needs to do." },
      { title: "Design", body: "We design the pages and show you before anything is built." },
      { title: "Build and launch", body: "We build it, test it on phones and computers, and put it live." },
    ],
    proof: [],
    faq: [
      {
        q: "Can you use my existing domain?",
        a: "[The team's answer goes here.]",
      },
      {
        q: "Can I update it myself?",
        a: "[The team's answer goes here.]",
      },
      PAYMENT,
    ],
    pairs: ["seo", "aeo", "ai-video-ads"],
  },

  "social-media-growth": {
    specs: [
      { label: "Covers", value: "[Platforms]" },
      { label: "You get", value: "[Format of the plan]" },
      { label: "Turnaround", value: "[X] working days" },
      { label: "Follow-up", value: "[Check-ins included]" },
    ],
    included: ["A review of your page and your best posts", "What to post, how often and why", "Formats that work for your kind of business", "[Confirm the rest of the scope]"],
    demo: {
      kind: "growth",
      before: "[Before: the account's starting numbers]",
      after: "[After: the account's numbers now]",
    },
    steps: [
      { title: "Review", body: "We look at your page, your audience and what's already working." },
      { title: "Plan", body: "A clear plan: what to post, how often, and the formats that fit you." },
      { title: "Hand over", body: "We walk you through it so you can run it, or we make the content for you." },
    ],
    proof: [],
    faq: [
      {
        q: "Have you done this before?",
        a: "Yes, on our own pages first. We grew three Instagram channels from zero; the numbers are on our About page.",
      },
      {
        q: "Do you post for me?",
        a: "[The team's answer goes here.]",
      },
      PAYMENT,
    ],
    pairs: ["social-ads", "brand-story-ads", "ai-video-ads"],
  },
};

const hasPlaceholder = (s: string) => /\[[^\]]+\]/.test(s);

/**
 * The detail as the page shows it: anything still a [placeholder] is left out, so the live
 * site never shows brackets. Fill a placeholder in above and it appears on its own.
 * A spec like "16:9, plus [9:16 cut]" keeps its known part ("16:9").
 */
export function knownDetail(d: ServiceDetail): ServiceDetail {
  return {
    ...d,
    specs: d.specs
      .map((s) => ({ ...s, value: s.value.replace(/,?\s*plus\s*\[[^\]]+\]/g, "").trim() }))
      .filter((s) => !hasPlaceholder(s.value)),
    included: d.included.filter((x) => !hasPlaceholder(x)),
    faq: d.faq.filter((f) => !hasPlaceholder(f.q) && !hasPlaceholder(f.a)),
  };
}

/** The before/after demo only shows once both sides are real. */
export const demoIsReady = (demo: Demo) => !hasPlaceholder(demo.before) && !hasPlaceholder(demo.after);
