/**
 * Every piece of homepage copy and data, in page order. Edit text here, not in
 * the section components.
 *
 * Numbers come from Instagram Insights (through Windsor.ai). Update STATS_DATE
 * and the figures together, and never add a client's name or results here
 * without their permission.
 */

export const STATS_DATE = "Nov 3, 2026";
export const INSTAGRAM_HREF = "https://www.instagram.com/10x.with.ai/";
export const MEDIA_KIT_HREF = "/10x-media-kit.pdf";
export const WHATSAPP_DISPLAY = "+880 1743-001963";

const WHATSAPP_NUMBER = "8801743001963";

/** Opens a WhatsApp chat with the message already typed. */
export function whatsappHref(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const REELS_MESSAGE =
  "Hi Aethon Lab! I'd like 3D reels for my product. It's called: ";
export const BRAND_DEAL_MESSAGE =
  "Hi! I'd like to know your rates for a brand deal on @10x.with.ai. My product is: ";
export const EDITING_MESSAGE =
  "Hi Aethon Lab! I'd like a quote for video editing. I have this much footage: ";

/* ---------- Header ---------- */

export const NAV_LINKS = [
  { label: "Reels", href: "/#reels" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Brand deals", href: "/brand-deals" },
  { label: "FAQ", href: "/#faq" },
];

export const ANNOUNCEMENT = "No filming, no actors, no shoot days";

/* ---------- Hero ---------- */

export const HERO = {
  eyebrow: "From the makers of @10x.with.ai ✦ 2.9M views on our top reel",
  before: "Short video for product brands: ",
  accent: "we write, animate & deliver",
  after: " 3D reels, every month.",
  sub: "No filming, no actors, no shoot days. 3D skits built around your product, delivered ready to post on Instagram, TikTok and YouTube Shorts.",
};

export type FanCard = { image: string; title: string; note: string };

/** Only reels that are public on @10x.with.ai. Older reels show no number. */
export const FAN_CARDS: FanCard[] = [
  { image: "grad-day", title: "Graduated today. Zero offers.", note: "2.9M views · 130K saves" },
  { image: "agency-of-one", title: "4 free repos. 30 seconds.", note: "On @10x.with.ai" },
  { image: "hidden-jobs", title: "Forty jobs I've never seen", note: "373K views · 19.8K saves" },
  { image: "said-no", title: "I just said no. 73 times.", note: "8.7K views" },
  { image: "referrals", title: "Fifty applications. One reply.", note: "106K views · 3.4K saves" },
  { image: "claude-in-chrome", title: "I didn't click once.", note: "On @10x.with.ai" },
  { image: "app-ideas", title: "I had no answer.", note: "12K views · 192 saves" },
];

/* ---------- Results ---------- */

export const RESULTS = {
  eyebrow: "Real results",
  title: "The numbers, straight from Instagram.",
  lead: `These all come from our own page, @10x.with.ai, as shown in Instagram Insights on ${STATS_DATE}. Reach changes from topic to topic, so treat them as proof of what we can make, not a promise of your views.`,
};

export type ResultCard = {
  href: string;
  linkLabel: string;
  accent: string;
  rest: string;
  accentFirst: boolean;
  image: string;
  name: string;
  detail: string;
  stats: { label: string; value: string }[];
  chip: string;
};

export const RESULT_CARDS: ResultCard[] = [
  {
    href: "https://www.instagram.com/reel/DfKvyiNSQXD/",
    linkLabel: "Watch it",
    accent: "2,936,864 views",
    rest: " on one reel.",
    accentFirst: true,
    image: "/covers/grad-day.webp",
    name: "Graduated today. Zero offers.",
    detail: "Posted Oct 31, 2026",
    stats: [
      { label: "Accounts reached", value: "2,418,681" },
      { label: "Shares", value: "69,339" },
      { label: "Comments", value: "17,796" },
      { label: "Average watch", value: "18.5 s of 45 s" },
    ],
    chip: "130,525 saves",
  },
  {
    href: "https://www.instagram.com/reel/DfIchJfTiR9/",
    linkLabel: "Watch it",
    accent: "372,957 views",
    rest: " the day before that.",
    accentFirst: true,
    image: "/covers/hidden-jobs.webp",
    name: "Forty jobs I've never seen",
    detail: "Posted Oct 30, 2026",
    stats: [
      { label: "Accounts reached", value: "311,270" },
      { label: "Shares", value: "10,074" },
      { label: "Comments", value: "4,830" },
      { label: "Average watch", value: "15.1 s of 45 s" },
    ],
    chip: "19,825 saves",
  },
  {
    href: INSTAGRAM_HREF,
    linkLabel: "See the page",
    accent: "1,939 to 17,684 followers",
    rest: " in three days.",
    accentFirst: true,
    image: "/brand/mascot-crown.webp",
    name: "@10x.with.ai",
    detail: "Oct 31 to Nov 3, 2026",
    stats: [
      { label: "Views, Oct 30 to Nov 2", value: "3,378,360" },
      { label: "From non-followers", value: "99%" },
    ],
    chip: "+15,745 followers",
  },
];

/* ---------- Problems ---------- */

export const PROBLEMS = {
  eyebrow: "Sound familiar?",
  title: "Great product. Nobody's watching.",
  cards: [
    {
      icon: "calendar",
      title: "No time to film",
      body: "Short video means a script, a shoot and an edit, every single week. That's a lot to ask of a small team.",
    },
    {
      icon: "camera",
      title: "Nobody wants to be on camera",
      body: "Founder videos only work if someone is happy to show up on camera, week after week.",
    },
    {
      icon: "megaphone",
      title: "Your ads look like ads",
      body: "People scroll past anything that feels like a sales pitch. A good story gets watched first.",
    },
    {
      icon: "box",
      title: "Your product is hard to show",
      body: "An app screen or a small box doesn't make exciting footage. In 3D, your product can do anything.",
    },
    {
      icon: "coins",
      title: "Filming gets expensive",
      body: "Crews, actors and locations add up fast, especially when you need new videos every month.",
    },
    {
      icon: "copies",
      title: "Everything looks the same",
      body: "Stock clips and templates look like everyone else's. Viewers forget them, and they forget you.",
    },
  ],
} as const;

/* ---------- Tabbed panels ---------- */

export type PanelTab = {
  label: string;
  eyebrow: string;
  title: string;
  chips: string[];
  body: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  link: { label: string; href: string };
};

export const SERVICES_HERO = {
  eyebrow: "Services · 3D reels and video editing",
  title: "3D reels, made for you from start to finish.",
  body: "We write the script, animate it in 3D, add the voices and music, and hand you a finished video. There's nothing to film, and the only part that needs you is approving the script.",
  note: "2.9M views on our top reel",
  image: "/stills/bio-link.webp",
  imageAlt: "A smiling 3D character at a desk at night, with a small orange mascot beside them",
  imagePosition: "50% 86%",
};

export const VIDEO_EDITING = {
  eyebrow: "Already have footage?",
  title: "You film it. We edit it.",
  lead: "Send us your raw footage and we'll turn it into short vertical videos for Instagram, TikTok and YouTube Shorts.",
  panelEyebrow: "Priced by quote",
  panelTitle: "Video editing",
  chips: ["Your footage", "Vertical cuts", "Captions"],
  body: "This is separate from our 3D packages. Tell us how much footage you have and what you need, and we'll send you a quote.",
  button: "Get a quote",
  listTitle: "What you get",
  list: [
    "Cuts and pacing for short video",
    "On-screen captions",
    "Music and sound effects",
    "A vertical video file, ready to post",
  ],
};

export const SERVICES_FAQ = {
  eyebrow: "FAQ",
  title: "Questions about our services",
  items: [
    {
      q: "Can you edit footage we've already filmed?",
      a: "Yes. Video editing is separate from our 3D packages. Tell us how much footage you have and what you need, and we'll send you a quote.",
    },
    {
      q: "Do I need to film anything or appear on camera?",
      a: "Not for our 3D reels. You tell us about your product and approve the script, and we do the rest.",
    },
    {
      q: "My product is physical, not an app. Does this still work?",
      a: "Yes. Send us clear photos and tell us how it's used, and we'll build it into the story.",
    },
    {
      q: "What do you need from me?",
      a: "The facts about your product, your logo and brand colours, and a way to try it if that's possible. After that, we only need your approval on each script.",
    },
    {
      q: "How long does a reel take?",
      a: "Usually 5–7 days once we've tried the product and agreed the script.",
    },
    {
      q: "Who posts the reels?",
      a: "You do. Our packages deliver the finished video file, ready to post on your own accounts.",
    },
    {
      q: "Do you guarantee views or sales?",
      a: "No. Reach changes a lot from topic to topic, and your reels go on your own account. We promise finished reels, not view counts.",
    },
  ],
};

export const SERVICES = {
  eyebrow: "What you get",
  title: "Everything a reel needs, from one team.",
  lead: "Every reel goes through the same four stages. The only part that needs you is approving the script.",
  tabs: [
    {
      label: "Script",
      eyebrow: "We write it",
      title: "Hooks and scripts",
      chips: ["A 2-second hook", "A real story", "Your approval"],
      body: "We learn your product, try it where we can, and write a short skit around a real use of it. Nothing gets animated until you approve the script.",
      image: "/stills/script.webp",
      imageAlt: "A 3D character on a night train below an on-screen chart comparing interview odds",
      imagePosition: "50% 32%",
      link: { label: "See how it starts", href: "#how-it-starts" },
    },
    {
      label: "3D animation",
      eyebrow: "We build it",
      title: "3D animation",
      chips: ["Your brand colours", "Custom character", "Your product"],
      body: "We build the world and the characters in your brand's colours, with your product in the story. No filming, no actors, no studio.",
      image: "/stills/animation.webp",
      imageAlt: "A 3D character at a desk at night, with a city and sticky notes behind them",
      imagePosition: "50% 45%",
      link: { label: "Watch the reels", href: "#reels" },
    },
    {
      label: "Voices & music",
      eyebrow: "We bring it to life",
      title: "Voices, music and sound",
      chips: ["Character voices", "Music", "On-screen captions"],
      body: "Character voices, music, sound effects and captions on screen, so the reel works with the sound on or off.",
      image: "/stills/voices.webp",
      imageAlt: "A close-up of a 3D graduate talking, with a caption reading Zero offers",
      imagePosition: "50% 20%",
      link: { label: "Listen to a reel", href: "#reels" },
    },
    {
      label: "Ready to post",
      eyebrow: "You get the file",
      title: "Ready to post",
      chips: ["Vertical 1080×1920", "Up to 45 seconds", "2 revision rounds"],
      body: "You get a finished vertical video, ready for Instagram, TikTok and YouTube Shorts. Two rounds of revisions are included on every reel.",
      image: "/stills/no-shoot.webp",
      imageAlt: "A 3D orange mascot asleep on a desk, below a caption reading Now go to bed",
      imagePosition: "50% 35%",
      link: { label: "See the packages", href: "/pricing" },
    },
  ] satisfies PanelTab[],
};

/* ---------- Reels ---------- */

export const REELS = {
  eyebrow: "Our reels",
  title: "Don't take our word for it. Press play.",
  lead: `All four are public on @10x.with.ai. The counts come from Instagram Insights on ${STATS_DATE}, and the newest reel was less than a day old.`,
  all: { label: "See them all on Instagram", href: INSTAGRAM_HREF },
  items: [
    { slug: "grad-day", title: "Graduated today. Zero offers.", caption: "2.9M views · Posted Oct 31" },
    { slug: "hidden-jobs", title: "Forty jobs I've never seen", caption: "373K views · Posted Oct 30" },
    { slug: "referrals", title: "Fifty applications. One reply.", caption: "106K views · Posted Nov 1" },
    { slug: "app-ideas", title: "I had no answer.", caption: "12K views · Posted Nov 2" },
  ],
};

/* ---------- Why us ---------- */

export const WHY = {
  eyebrow: "Why us",
  before: "Most video teams need you on set. ",
  highlight: "We just need your product.",
  after: " One team writes, animates, voices and edits, start to finish.",
  cards: [
    {
      image: "/stills/own-page.webp",
      imageAlt: "A small orange 3D character winking on a desk",
      imagePosition: "50% 72%",
      title: "We grew our own page first.",
      body: "These 3D skits took @10x.with.ai from 1,939 to 17,684 followers in three days. You get the same style and the same care.",
    },
    {
      image: "/stills/no-shoot.webp",
      imageAlt: "The small orange 3D character asleep on a desk",
      imagePosition: "50% 60%",
      title: "No shoot day, ever.",
      body: "No filming, no actors, no locations, no gear. If you can tell us about your product, we can build the reel.",
    },
    {
      image: "/stills/honest.webp",
      imageAlt: "The small orange 3D character smiling at the end of a reel",
      imagePosition: "50% 55%",
      title: "Honest about results.",
      body: "We'll never promise you a view count, because nobody can. We promise a finished reel you're proud to post.",
    },
  ],
};

export const NO_CAMERA = {
  eyebrow: "No camera needed",
  title: "You build the product. We make the reels.",
  paragraphs: [
    "Nothing about your day changes. There's nothing to film, and nobody has to learn lines or stand in front of a camera.",
    "Tell us about your product and approve each script from your phone. A finished reel usually takes 5–7 days after that.",
    "Launching something new or running a sale? Tell us, and we'll build it into the next script.",
  ],
  image: "/stills/no-camera.webp",
  imageAlt: "A 3D graduate in a gown beside a small orange character sitting on a stack of books",
  caption: "A scene from one of our reels. Every script goes to you for approval before we animate it.",
};

/* ---------- Steps ---------- */

export const STEPS = {
  eyebrow: "How it starts",
  title: "Three steps to your first reel.",
  items: [
    {
      title: "Message us on WhatsApp",
      body: "Tell us about your product. We'll tell you honestly whether 3D reels are a good fit, and what we'd make first.",
    },
    {
      title: "Approve the script",
      body: "We try the product where we can and write the skit. Nothing gets animated until you say yes.",
    },
    {
      title: "Get your reels",
      body: "Each reel usually takes 5–7 days once the script is agreed, with two rounds of revisions. Then post it wherever you like.",
    },
  ],
};

/* ---------- Pricing: the homepage card and the /pricing page ---------- */

export type Teaser = {
  eyebrow: string;
  title: string;
  body: string;
  chips: string[];
  button: string;
  href: string;
};

export const SERVICES_TEASER: Teaser = {
  eyebrow: "What you get",
  title: "Everything a reel needs, from one team.",
  body: "Script, 3D animation, voices and edit. Already have footage? We can edit that too.",
  chips: ["3D reels", "Voices & music", "Video editing"],
  button: "See our services",
  href: "/services",
};

export const PRICING_TEASER: Teaser = {
  eyebrow: "Pricing",
  title: "Monthly packages, from $1,250.",
  body: "Prices are public up to 20 reels a month, so you can decide before you message us.",
  chips: ["10 reels", "20 reels", "30+ reels"],
  button: "See pricing",
  href: "/pricing",
};

export const BRAND_DEALS_TEASER: Teaser = {
  eyebrow: "Brand deals",
  title: "Or put your product on our page.",
  body: "Sponsor a spot on @10x.with.ai. We test your product first and only promote it if it's genuinely useful.",
  chips: ["Bio link", "Story", "Collab reel"],
  button: "See brand deals",
  href: "/brand-deals",
};

export const PRICING_HERO = {
  eyebrow: "Packages and pricing",
  title: "How much do 3D reels cost?",
  body: "Our packages start at $1,250 a month for 10 reels. For 30 or more, we'll agree a price with you directly. Each one covers the script, 3D animation, voices, music and edit. The only thing that changes the price is how many reels you get.",
  note: "2.9M views on our top reel",
  image: "/stills/animation.webp",
  imageAlt: "A 3D character at a desk at night, with a city and sticky notes behind them",
  imagePosition: "50% 38%",
};

export const PRICING_DETAILS = {
  eyebrow: "Every package",
  title: "What's included in every package",
  lead: "Every reel goes through the same four stages, whichever package you pick.",
};

export const PRICING_EDITING = {
  eyebrow: "Not a package",
  title: "Already have footage?",
  body: "Video editing is priced separately. Tell us how much footage you have and what you need, and we'll send you a quote.",
  chips: ["Your footage", "Vertical cuts", "Captions"],
  button: "Get a quote",
  href: whatsappHref(EDITING_MESSAGE),
};

export const PRICING_SPONSOR = {
  eyebrow: "Not a package",
  title: "Want a spot on @10x.with.ai instead?",
  body: "Brand deals put your product on our page rather than yours. Rates depend on the spot and what you want to achieve.",
  chips: ["Bio link", "Story", "Collab reel"],
  button: "See brand deals",
  href: "/brand-deals",
};

export const PRICING_FAQ = {
  eyebrow: "FAQ",
  title: "Pricing questions",
  items: [
    {
      q: "What changes the price?",
      a: "Only the number of reels. Every reel gets the same script, 3D animation, voices, music and edit, and can run up to 45 seconds.",
    },
    {
      q: "Do you guarantee views or sales?",
      a: "No. Reach changes a lot from topic to topic, and your reels go on your own account. We promise finished reels, not view counts.",
    },
    {
      q: "Who posts the reels?",
      a: "You do. Our packages deliver the finished video file, ready to post on your own accounts.",
    },
    {
      q: "Is there a contract?",
      a: "No. Plans run month to month, and you can stop before your next payment.",
    },
    {
      q: "When do I pay?",
      a: "The full month upfront, before we start.",
    },
    {
      q: "How many changes can I ask for?",
      a: "Two rounds of revisions are included on every reel.",
    },
    {
      q: "How long does a reel take?",
      a: "Usually 5–7 days once we've tried the product and agreed the script.",
    },
    {
      q: "Do I need a call to get started?",
      a: "No. Message us on WhatsApp and tell us about your product.",
    },
  ],
};

export const PACKAGES = {
  eyebrow: "Packages",
  title: "Choose how many reels you need.",
  note: "Prices in US dollars, per month",
  terms: "Paid upfront each month. No contract: stop before your next payment.",
  plans: [
    {
      name: "Starter",
      price: "$1,250",
      unit: "/month",
      badge: null,
      cadence: "A new reel every three days or so.",
      perks: ["10 reels a month", "$125 per reel", "Up to 45 seconds each"],
      who: "For brands that want to post a few times a week",
      button: "Start with Starter",
      message: "Hi Aethon Lab! I'm interested in the Starter package ($1,250/month). My product is: ",
    },
    {
      name: "Growth",
      price: "$2,000",
      unit: "/month",
      badge: "Our pick",
      cadence: "A new reel for almost every weekday.",
      perks: ["20 reels a month", "$100 per reel", "Up to 45 seconds each"],
      who: "For brands that want to post every weekday",
      button: "Start with Growth",
      message: "Hi Aethon Lab! I'm interested in the Growth package ($2,000/month). My product is: ",
    },
    {
      name: "Scale",
      price: "Let's talk",
      unit: null,
      badge: null,
      cadence: "A new reel every day, or more.",
      perks: ["30+ reels a month", "Price agreed with you directly", "Up to 45 seconds each"],
      who: "For brands that want to post daily, or run several products",
      button: "Talk to us",
      message: "Hi Aethon Lab! I'd like 30+ reels a month. My product is: ",
    },
  ],
  includedTitle: "Included in every plan.",
  includedSub: "Whichever package you pick.",
  included: [
    "A script written for you",
    "3D scenes in your brand colours",
    "A custom character",
    "Character voices",
    "Music and sound effects",
    "Captions on screen",
    "A vertical 1080×1920 file",
    "2 rounds of revisions per reel",
  ],
};

/* ---------- Brand deals ---------- */

export const BRAND_DEALS_HERO = {
  eyebrow: "Brand deals · @10x.with.ai",
  title: "Put your product in front of our audience.",
  body: "Sponsor a spot on @10x.with.ai, a page of short 3D skits about real AI use cases. We test your product first and only promote it if it's genuinely useful.",
  note: `17,684 followers on ${STATS_DATE}`,
  image: "/stills/own-page.webp",
  imageAlt: "A small orange 3D character winking on a desk",
  imagePosition: "50% 66%",
};

export const BRAND_DEALS_FAQ = {
  eyebrow: "FAQ",
  title: "Brand deal questions",
  items: [
    {
      q: "How much does a brand deal cost?",
      a: "Rates depend on the spot and what you want to achieve. Message us on WhatsApp and we'll send them.",
    },
    {
      q: "Will you promote any product that pays?",
      a: "No. We test your product first and only promote it if it's genuinely useful.",
    },
    {
      q: "Do you guarantee views or signups?",
      a: "No. Reach changes a lot from topic to topic, and earlier reels on other subjects reached far fewer people. We don't promise view counts, or promise viewers jobs, income or results.",
    },
    {
      q: "Are paid posts labelled?",
      a: "Yes. Every paid post carries Instagram's paid partnership label.",
    },
    {
      q: "Who writes the reel?",
      a: "We do, in the page's own voice. Every claim has to match your product's current docs.",
    },
    {
      q: "Is @10x.with.ai connected to Anthropic?",
      a: "No. @10x.with.ai is a fan-made page and isn't affiliated with Anthropic.",
    },
  ],
};

export const BRAND_DEALS = {
  eyebrow: "Ways to work together",
  title: "Three ways to get on our page.",
  lead: "Pick the spot that fits what you want to achieve.",
  tabs: [
    {
      label: "Bio link",
      eyebrow: "On our profile",
      title: "Bio link",
      chips: ["Agreed period", "Marked as sponsored"],
      body: "Your link on our profile, clearly marked as sponsored, for an agreed period.",
      image: "/stills/bio-link.webp",
      imageAlt: "A 3D character at a desk at night, below an on-screen app panel",
      imagePosition: "50% 38%",
      link: { label: "Ask for rates", href: whatsappHref(BRAND_DEAL_MESSAGE) },
    },
    {
      label: "Story",
      eyebrow: "In our stories",
      title: "Story",
      chips: ["Tags your account", "Paid partnership label"],
      body: "A story that shows your product and tags your account, with Instagram's paid partnership label.",
      image: "/stills/story.webp",
      imageAlt: "A 3D character reading a phone notification that appears above them",
      imagePosition: "50% 30%",
      link: { label: "Ask for rates", href: whatsappHref(BRAND_DEAL_MESSAGE) },
    },
    {
      label: "Collab reel",
      eyebrow: "On both our pages",
      title: "Collab reel",
      chips: ["Custom 3D skit", "Posted on both accounts", "Paid partnership label"],
      body: "A 3D skit built around a real use of your product, posted on both our accounts with the label.",
      image: "/stills/no-camera.webp",
      imageAlt: "A 3D graduate and a small orange mascot on a stack of books, below a caption reading Claude, I graduated today",
      imagePosition: "50% 35%",
      link: { label: "Ask for rates", href: whatsappHref(BRAND_DEAL_MESSAGE) },
    },
  ] satisfies PanelTab[],
  stats: [
    { value: "17,684", label: `Followers on ${STATS_DATE}` },
    { value: "2.9M", label: "Views on our top reel" },
    { value: "130K", label: "Saves on that reel" },
    { value: "99%", label: "Of recent views from non-followers" },
  ],
  audienceTitle: "Who's watching",
  audience: [
    { label: "Age", rows: [["18–24", 50], ["25–34", 42], ["35–44", 5]] },
    { label: "Country", rows: [["India", 70], ["US", 5], ["Pakistan", 3], ["Bangladesh", 2]] },
    { label: "Gender", rows: [["Men", 71], ["Women", 12], ["Not stated", 17]] },
  ] as { label: string; rows: [string, number][] }[],
  audienceNote:
    "Instagram's follower breakdown covered only about 770 followers on Nov 2, 2026, so treat this as an early picture. Most recent views came from people who don't follow us yet, and Instagram doesn't break those viewers down.",
  howTitle: "How we work",
  how: [
    "We test your product first, and only promote it if it's genuinely useful.",
    "We write in the page's own voice, and every claim has to match your product's current docs.",
    "Every paid post carries Instagram's paid partnership label.",
    "We don't promise view counts, and we don't promise viewers jobs, income or results.",
  ],
  ratesNote: "Rates depend on the spot and what you want to achieve.",
};

/* ---------- FAQ ---------- */

export const FAQ = {
  eyebrow: "FAQ",
  title: "Frequently asked questions",
  items: [
    {
      q: "Do you guarantee views or sales?",
      a: "No. The numbers on this page come from our own page, and reach changes a lot from topic to topic. Your reels go on your account, so your results will differ. We promise finished reels, not view counts.",
    },
    {
      q: "Do I need to film anything or appear on camera?",
      a: "Not for our 3D reels. You tell us about your product and approve the script, and we do the rest.",
    },
    {
      q: "My product is physical, not an app. Does this still work?",
      a: "Yes. Send us clear photos and tell us how it's used, and we'll build it into the story.",
    },
    {
      q: "Can you edit footage we've already filmed?",
      a: "Yes. Video editing is separate from our 3D packages. Tell us how much footage you have and what you need, and we'll send you a quote.",
    },
    {
      q: "What do you need from me?",
      a: "The facts about your product, your logo and brand colours, and a way to try it if that's possible. After that, we only need your approval on each script.",
    },
    {
      q: "How long does a reel take?",
      a: "Usually 5–7 days once we've tried the product and agreed the script.",
    },
    {
      q: "Who posts the reels?",
      a: "You do. Our packages deliver the finished video file, ready to post on your own accounts.",
    },
    {
      q: "How many changes can I ask for?",
      a: "Two rounds of revisions are included on every reel.",
    },
    {
      q: "Can my product appear on @10x.with.ai instead?",
      a: "Yes, that's a brand deal: a bio link, a story or a collab reel. Every paid post carries Instagram's paid partnership label.",
    },
    {
      q: "How much does a brand deal cost?",
      a: "Rates depend on the spot and what you want to achieve. Message us on WhatsApp and we'll send them.",
    },
    {
      q: "Is @10x.with.ai connected to Anthropic?",
      a: "No. @10x.with.ai is a fan-made page and isn't affiliated with Anthropic.",
    },
  ],
};

/* ---------- Closer and footer ---------- */

export const CLOSER = {
  title: "Your first reel starts with a message.",
  body: "Tell us what you sell and we'll tell you what we'd make first. There's no call to book, and our prices are public.",
  button: "Chat on WhatsApp",
  message: REELS_MESSAGE,
  link: "Or message @10x.with.ai on Instagram",
};

export const BRAND_DEALS_CLOSER: typeof CLOSER = {
  title: "Want a spot on our page?",
  body: "Tell us about your product and what you want to achieve, and we'll send you our rates. We'd want to try it first, so have a trial ready if you can.",
  button: "Ask for rates",
  message: BRAND_DEAL_MESSAGE,
  link: "Or message @10x.with.ai on Instagram",
};

export const FOOTER = {
  tagline: "3D reels for product brands. Script + animation + voices.",
  columns: [
    {
      title: "Services",
      links: [
        { label: "Our services", href: "/services" },
        { label: "Video editing", href: "/services#video-editing" },
        { label: "Pricing", href: "/pricing" },
        { label: "Brand deals", href: "/brand-deals" },
      ],
    },
    {
      title: "Proof",
      links: [
        { label: "Results", href: "/#results" },
        { label: "Reels", href: "/#reels" },
        { label: "How it starts", href: "/#how-it-starts" },
        { label: "FAQ", href: "/#faq" },
      ],
    },
  ],
  disclaimer: "@10x.with.ai is a fan-made page. Not affiliated with Anthropic.",
};
