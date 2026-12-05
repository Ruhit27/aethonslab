/**
 * Content Factory: the course store at /content-factory (demo, 2026-12-05).
 * Separate from the Aethon studio site: its own header and footer, no links between them.
 *
 * Everything in [brackets] is placeholder copy for the creators to replace.
 * Prices are sample numbers. This repo has a GitHub remote: never paste paid pack content here,
 * only the sales copy that describes it.
 */

export type Lesson = { title: string; note?: string };

export type Course = {
  id: "pack" | "faceless";
  name: string;
  /** The one red word in the course name. */
  red: string;
  tagline: string;
  price: number;
  /** What's in the box, as short lines on the card. */
  includes: string[];
  lessons: Lesson[];
};

export type Creator = {
  slug: string;
  handle: string;
  name: string;
  /** The one red word in the creator's page title. */
  red: string;
  avatar: string;
  intro: string;
  pack: Course;
};

export const CURRENCY = "$";

/** The shared course: the same on every creator's page, sold under that creator's name. */
export const FACELESS: Course = {
  id: "faceless",
  name: "The Faceless Factory",
  red: "Faceless",
  tagline: "Start and grow a page without ever showing your face or using your own voice.",
  price: 97,
  includes: [
    "[8] video modules, about [3] hours",
    "Niche finder worksheet",
    "30-day posting plan",
    "Templates for scripts, captions and hooks",
    "Lifetime updates",
  ],
  lessons: [
    { title: "Pick a niche that pays", note: "How to find a topic with demand and room to stand out." },
    { title: "Formats that need no face", note: "Five reel formats that work with AI visuals and voices." },
    { title: "Scripts and hooks", note: "The first two seconds, and how to write the rest fast." },
    { title: "Make it with AI", note: "Images, clips and voice, step by step, from idea to finished reel." },
    { title: "Edit for retention", note: "Captions, pacing and sound that keep people watching." },
    { title: "Post and grow", note: "When to post, what to test and how to read your numbers." },
    { title: "Make money", note: "Brand deals, creator programs and your own products." },
    { title: "Your first 30 days", note: "The plan, day by day." },
  ],
};

/** Buying both on one page. */
export const BUNDLE = {
  price: 109,
  note: "The pack and The Faceless Factory together.",
};

export const CREATORS: Creator[] = [
  {
    slug: "10x-with-ai",
    handle: "@10x.with.ai",
    name: "10x with AI",
    red: "10x",
    avatar: "/pages/10x.with.ai.webp",
    intro: "[Short intro: who runs the page, what it posts and why people trust it.]",
    pack: {
      id: "pack",
      name: "The 10x Pack",
      red: "10x",
      tagline: "Drop one folder into Claude, type one idea, and get a ready-to-post reel.",
      price: 29,
      includes: [
        "The reel studio folder for Claude",
        "[Reel formats] ready to use",
        "Step-by-step setup guide",
        "Pay once, keep it forever",
      ],
      lessons: [
        { title: "Set up in five minutes", note: "[Install the folder and run your first idea.]" },
        { title: "From idea to script", note: "[How the pack writes the hook and the beats.]" },
        { title: "From script to reel", note: "[Visuals, captions and sound, built for you.]" },
        { title: "Make it yours", note: "[Change the look, the voice and the formats.]" },
      ],
    },
  },
  {
    slug: "ai-with-raiyan",
    handle: "@ai.with.raiyan",
    name: "AI with Raiyan",
    red: "Raiyan",
    avatar: "/pages/ai.with.raiyan.webp",
    intro: "[Short intro: who Raiyan is, what the page posts and why people trust it.]",
    pack: {
      id: "pack",
      name: "Raiyan's Pack",
      red: "Pack",
      tagline: "[One line on what Raiyan's pack does for the buyer.]",
      price: 29,
      includes: ["[What's in the pack, line 1]", "[Line 2]", "[Line 3]", "Pay once, keep it forever"],
      lessons: [
        { title: "[Lesson 1]", note: "[One line on this lesson.]" },
        { title: "[Lesson 2]", note: "[One line on this lesson.]" },
        { title: "[Lesson 3]", note: "[One line on this lesson.]" },
        { title: "[Lesson 4]", note: "[One line on this lesson.]" },
      ],
    },
  },
  {
    slug: "talk-to-claude",
    handle: "@talk.to.claude",
    name: "Talk to Claude",
    red: "Claude",
    avatar: "/pages/talk.to.claude.webp",
    intro: "[Short intro: what the page posts and why people trust it.]",
    pack: {
      id: "pack",
      name: "The Character Pack",
      red: "Character",
      tagline: "[The page's characters, ready for you to make your own reels with them.]",
      price: 29,
      includes: [
        "[Character sheets and reference images]",
        "[Prompts for each character]",
        "[Example reels to copy]",
        "Pay once, keep it forever",
      ],
      lessons: [
        { title: "Meet the cast", note: "[Who each character is and how they talk.]" },
        { title: "Keep them consistent", note: "[Same face and style in every clip.]" },
        { title: "Write a skit", note: "[A simple story shape that works every time.]" },
        { title: "Make the reel", note: "[From prompts to a finished post.]" },
      ],
    },
  },
];

export const creatorBySlug = (slug: string) => CREATORS.find((c) => c.slug === slug);

/** Placeholder student wins: replace with real ones, with permission. */
export const TESTIMONIALS = [
  { quote: "[What the buyer got out of it, in their own words.]", who: "[Name]", result: "[Result, e.g. first 1,000 followers]" },
  { quote: "[What the buyer got out of it, in their own words.]", who: "[Name]", result: "[Result]" },
  { quote: "[What the buyer got out of it, in their own words.]", who: "[Name]", result: "[Result]" },
];

export const FAQ = [
  {
    q: "Do I need to show my face?",
    a: "No. The Faceless Factory is built for people who never want to be on camera or use their own voice.",
  },
  {
    q: "What tools do I need?",
    a: "[List the tools and what they cost. Most have a free plan to start.]",
  },
  {
    q: "How do I get access?",
    a: "[Right after you pay, you get an email with your link. Everything is yours to keep.]",
  },
  {
    q: "Can I get a refund?",
    a: "[Refund policy goes here.]",
  },
  {
    q: "Is The Faceless Factory the same on every page?",
    a: "Yes. It's the same course whichever creator you buy it from. Buying it here supports this creator.",
  },
];
