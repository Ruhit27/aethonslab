/*
 * All copy for the waitlist page. Every number here is real:
 * - Follower counts: read live from each Instagram profile on 2026-11-21.
 * - 2,936,864 views, 1,939 -> 17,684 followers, 3,378,360 views and 99% from
 *   non-followers: @10x.with.ai's Instagram Insights (Oct 30 - Nov 3, 2026),
 *   as shown on the previous version of this site.
 * Update FOLLOWERS when the counts move.
 */

export const PAGES = [
  { handle: "10x.with.ai", followers: 26_600 },
  { handle: "ai.with.raiyan", followers: 7_578 },
  { handle: "talk.to.claude", followers: 4_291 },
  { handle: "oneprompt.fix", followers: 206 },
] as const;

export const FOLLOWERS_CHECKED = "Nov 21, 2026";

export const igUrl = (handle: string) => `https://www.instagram.com/${handle}/`;
export const avatar = (handle: string) => `/pages/${handle}.webp`;

const totalFollowers = PAGES.reduce((sum, p) => sum + p.followers, 0);
// 38,675 -> 38.7
export const TOTAL_FOLLOWERS_K = Math.round(totalFollowers / 100) / 10;

export const TOP_REEL_URL = "https://www.instagram.com/reel/DfKvyiNSQXD/";

export const BRANDS = [
  { name: "FlickHire", logo: "/logos/flickhire.png" },
  { name: "Higgsfield", logo: "/logos/higgsfield.png" },
  { name: "Capshoel", logo: "/logos/capshoel.png" },
  { name: "vicecuts", logo: "/logos/vicecuts.svg" },
] as const;

export const NAV = [
  { label: "What's inside", href: "#inside" },
  { label: "Founding offer", href: "#offer" },
  { label: "FAQ", href: "#faq" },
];

export const HERO = {
  pillFallback: "Founding seats opening soon",
  title: "Grow a page that",
  titleAccent: "brands pay for",
  lede: `The exact system we use to run 4 pages with ${TOTAL_FOLLOWERS_K}K followers and a 2.9M-view reel. Now inside one community.`,
  micro: "Free to join · No card · Seats open soon",
  doneTitle: "You're on the list.",
  doneBody: "You'll hear first when the 30 founding seats open. Watch your inbox.",
};

export const COUNTERS = [
  { value: 4, decimals: 0, suffix: "", label: "pages we run" },
  { value: TOTAL_FOLLOWERS_K, decimals: 1, suffix: "K", label: "followers across them" },
  { value: 2.9, decimals: 1, suffix: "M", label: "views on our top reel" },
  { value: 15.7, decimals: 1, suffix: "K", prefix: "+", label: "followers in 3 days" },
];

export const COMPARE = {
  old: [
    "Posting daily, stuck under 1K followers",
    "3 hours to edit one reel",
    "No idea what brands pay or how to ask",
    "Random YouTube advice that contradicts itself",
  ],
  new: [
    "A content plan built from formats that already went viral",
    "An AI workflow that makes a reel in under 30 minutes",
    "Our real pitch messages, rates and deal process",
    "Founders who review your page every week",
  ],
};

export const OFFER_CHECKS = [
  "All 5 modules and every new lesson",
  "Weekly live call with the founders",
  "Our prompts, tools and templates",
  "Brand pitch messages and rate sheet",
  "Price locked for as long as you stay",
  "A vote on what we build next",
];

export const FAQ = [
  { q: "Do I need followers already?", a: "No. Module 2 starts from an empty page." },
  {
    q: "Do I have to show my face?",
    a: "No. Our pages run on animated characters, not our faces. We teach both styles.",
  },
  {
    q: "Where does the community live?",
    a: "On Skool. Lessons, the feed and live calls in one place, on desktop or the app.",
  },
  { q: "When does it open?", a: "Soon. The waitlist hears first, before anyone else." },
  {
    q: "Does the waitlist cost anything?",
    a: "No. You only pay if you take a founding seat when doors open.",
  },
];
