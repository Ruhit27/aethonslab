/**
 * Every word on the English home page and the 404, in page order.
 * The layout follows a reference site the owner chose; the words, screens and pictures are ours.
 * Rules: only true claims. No invented clients, reviews, results or prices.
 * App screens show invented data, and the page says so.
 */

export const meta = {
  title: "Aethons Lab | Web apps, mobile apps and AI automation",
  description: "Aethons Lab designs and builds web apps, mobile apps and AI automation for businesses. Message us on WhatsApp.",
};

export const ui = {
  skip: "Skip to content",
  main: "Main",
  quick: "Quick links",
  home: "Aethons Lab, home",
  menu: "Open the menu",
  close: "Close the menu",
  newTab: "opens in a new tab",
  greek: "Ελληνικά",
  slide: "Slide",
};

export const nav = {
  services: "Services",
  examples: "Examples",
  how: "How it works",
  tools: "Tools",
  faq: "Questions",
  about: "About",
  cta: "Message us",
};

/** The one place for the number. `number` is digits only, with the country code. */
export const whatsapp = { number: "8801312827078", display: "+880 1312-827078" };

/** First lines of the WhatsApp chats the page opens. */
export const chat = {
  hello: "Hi Aethons Lab, I’d like to talk about a project.",
  about: (what: string) => `Hi Aethons Lab, I’d like to talk about ${what}.`,
};

export const hero = {
  team: "A team of three",
  teamNote: "You talk to the people who build it",
  title: ["Web Apps, Mobile Apps & AI", "Built Around Your Work"],
  lead: ["Booking systems, field apps and AI", " that takes over the copying and typing. Tell us what slows your team down, and we’ll show you what we’d build."],
  pick: "What do you need?",
  picks: [
    { label: "Web app", text: "a web app" },
    { label: "Mobile app", text: "a mobile app" },
    { label: "AI automation", text: "AI automation" },
  ],
  cta: "Message on WhatsApp",
  number: "WhatsApp:",
  more: "See examples",
};

export const promises = {
  title: "How we agree",
  more: "How it works",
  list: [
    { text: "You get the plan and the quote in writing before we build.", by: "Before the start" },
    { text: "You click through the screens and correct them first.", by: "While we design" },
    { text: "AI writes the draft. Your team says yes or no.", by: "Once it runs" },
  ],
  tools: "Connects to the tools you already use",
};

export const services = {
  tag: "What we build",
  title: "Three Things, One Small Team.",
  lead: "Most projects need more than one of them. We build them to work together.",
  list: [
    {
      art: "web",
      title: "Web Apps",
      hint: "Runs in any browser",
      body: "Bookings, dashboards, customer portals and online shops. Nothing to install, on any screen.",
      tags: ["Bookings", "Dashboards", "Portals", "Online shops"],
      more: "Talk about a web app",
      text: "a web app",
    },
    {
      art: "mobile",
      title: "Mobile Apps",
      hint: "Lives on the phone",
      body: "For teams on the road and customers who come back. They can keep working without signal.",
      tags: ["iPhone", "Android", "Works offline", "Notifications"],
      more: "Talk about a mobile app",
      text: "a mobile app",
    },
    {
      art: "ai",
      title: "AI Automation",
      hint: "Does the busywork",
      body: "AI reads the orders, invoices and messages, then prepares the next step for your team to approve.",
      tags: ["Email", "Invoices", "Voicemail", "Replies"],
      more: "Talk about AI automation",
      text: "AI automation",
    },
  ],
  unsure: "Not sure which one?",
  unsureNote: "Tell us the problem instead",
  tools: "Tools",
  toolsNote: "We connect to what you use now",
  allTools: "All tools",
};

export const problems = {
  tag: "Sound familiar?",
  title: ["The work gets done.", "It just takes too long."],
  lead: "Five problems we’d like to take off your desk.",
  list: [
    { kind: "sheet", title: "One Sheet Runs Everything", body: "Somebody sorts a column, and Friday’s orders are gone. Only one person knows how it works." },
    { kind: "bill", title: "You Pay Per Person, Forever", body: "Each new colleague adds a seat, and half the buttons are for someone else’s business." },
    { kind: "avoid", title: "Your Team Works Around It", body: "They keep notes on paper because the system asks for too much." },
    { kind: "half", title: "The App That Never Launched", body: "You paid for a start. What you have now is a login page and an old email thread." },
    { kind: "bot", title: "AI That Only Talks", body: "A chat window is easy to add. Taking an order off someone’s desk is the useful part." },
  ],
};

export const examples = {
  tag: "Example builds",
  title: "What We Could Build for You.",
  cta: "Ask for Yours",
  note: "These are ideas with invented data, not client work.",
  list: [
    { screen: "diary", scene: "violet", who: "Workshops and salons", title: "A diary that fills itself", body: "Customers book on their phone, and the job lands on the right stand." },
    { screen: "stops", phone: true, scene: "sand", who: "Delivery teams", title: "Stops that work offline", body: "Drivers tick each stop. The office sees it when the signal is back." },
    { screen: "inbox", scene: "red", who: "Offices with busy inboxes", title: "Orders read by AI", body: "Emails become ready orders. Anything unclear is marked for a person." },
    { screen: "stock", scene: "stone", who: "Suppliers", title: "Stock without the count", body: "Low items come up on their own, with the reorder ready to send." },
    { screen: "home", phone: true, scene: "indigo", who: "Gyms and clubs", title: "Members book in two taps", body: "Classes, payments and reminders in one app with your name on it." },
    { screen: "routes", scene: "blue", who: "Field service", title: "Every route on one map", body: "Plan the day in the office, and change it while people are driving." },
  ],
  more: "Talk about this",
};

export const numbers = {
  tag: "In numbers",
  title: "Small on Purpose",
  lead: "Fewer people between your problem and the person who fixes it.",
  cta: "Message on WhatsApp",
  list: [
    { art: "people", big: "3", text: "People in the team, and you talk to all of us" },
    { art: "steps", big: "4", text: "Steps from first call to launch" },
    { art: "quote", big: "1", text: "Written quote before we build" },
    { art: "globe", big: "4", text: "Places we work with: the UK, the US, Australia and Europe" },
  ],
};

export const promise = {
  tag: "What to expect",
  title: ["No Surprises.", "No Middlemen."],
  lead: "How it feels to build something with us.",
  list: [
    { art: "chat", title: "You talk to the builders.", body: "Your questions go to the person writing the software." },
    { art: "blocks", title: "Built around your day.", body: "We learn how you work first, then draw the screens." },
    { art: "one", title: "Start with one job.", body: "Pick the task that costs you the most time. The rest can wait." },
    { art: "sheet", title: "A plan in plain words.", body: "You can read it, change it and show it to your team." },
    { art: "yes", title: "People have the last word.", body: "AI prepares the work. Nothing leaves without a yes." },
    { art: "ring", title: "We stay after launch.", body: "We train your team, and you get a direct contact for fixes." },
  ],
};

export const versus = {
  tag: "Rent or build",
  title: ["Rented Software Fits Everyone.", "Yours Should Fit You."],
  lead: "Ready-made tools are fine for ordinary jobs. This is where building your own makes sense.",
  them: "Ready-made software",
  us: "Built by Aethons Lab",
  rows: [
    { label: "How you pay", them: "Per person, every month", us: "One quote for your project" },
    { label: "The screens", them: "The same for every company", us: "Drawn around your work" },
    { label: "New features", them: "When they get to it", us: "You ask the people who built it" },
    { label: "Your other tools", them: "Only the ones they support", us: "Connected to what you use" },
    { label: "AI", them: "A chat window on the side", us: "Does one real job, then asks" },
    { label: "Getting help", them: "A ticket and a queue", us: "A direct WhatsApp chat" },
  ],
  cta: "Message on WhatsApp",
};

export const screens = {
  title: "Screens People Understand",
  lead: "Every screen here is a demo we designed, with invented data. Yours would show your products, your words and your colours.",
  cta: "Ask for Yours",
};

export const openers = {
  tag: "First message",
  title: "Not Sure What to Write?",
  lead: "Tap one to start. You can change it before you send it.",
  columns: [
    [
      "Our orders come in by email and someone types them in by hand. Can AI do that?",
      "I have an idea for an app. Can we talk about what it would take?",
      "We run the whole business on one spreadsheet and it’s getting scary.",
      "Do I need a web app or a mobile app?",
    ],
    [
      "My drivers lose signal all day. Can an app still work?",
      "We pay for three tools that don’t talk to each other. Can you connect them?",
      "Someone started an app for us and never finished it. Can you look at it?",
      "How would you start with a small budget?",
    ],
    [
      "I want customers to book online without calling us.",
      "Can AI sort our invoices and flag the odd ones?",
      "We need a dashboard that shows today’s numbers, not last month’s.",
      "Can you show me what the screens would look like first?",
    ],
  ],
};

export const how = {
  tag: "How it works",
  title: "From First Call to Launch.",
  lead: "Four steps. You see something real at each one.",
  list: [
    { art: "s1", title: "We Learn How You Work", body: "We ask about your day, your tools and what goes wrong. You get a written plan in plain words." },
    { art: "s2", title: "You See It First", body: "You click through the screens before we build them, and tell us what’s off." },
    { art: "s3", title: "We Build in Parts", body: "You use each part with your own work before we start the next." },
    { art: "s4", title: "We Launch and Stay", body: "We train your team, and you get a direct contact for fixes." },
  ],
};

export const start = {
  tag: "Ways to start",
  title: "Pick a First Step.",
  lead: "Each one starts with a WhatsApp message. You get a quote before any work begins.",
  list: [
    { art: "loop", label: "One task", title: "Automate one task.", body: "Name the job your team repeats every day. We hand it to AI, with a person checking.", more: "Name the task", text: "automating one task" },
    { art: "window", label: "New web app", title: "Replace the spreadsheet.", body: "Keep the logic you trust and give it proper screens, logins and history.", more: "Plan my web app", text: "replacing a spreadsheet with a web app" },
    { art: "phone", label: "New mobile app", title: "Put it on their phones.", body: "An app for your team or your customers, on iPhone and Android.", more: "Plan my app", text: "a new mobile app" },
    { art: "compass", label: "Not sure yet", title: "Ask us what fits.", body: "Tell us the problem. If a ready-made tool would do, we’ll say so.", more: "Describe my problem", text: "a problem, and I’m not sure what fits" },
  ],
};

export const firsts = {
  tag: "Good first projects",
  title: "Where Would We Begin?",
  lead: "Three small projects that are easy to start with. Each one is shaped around your business.",
  list: [
    { screen: "sales", tint: "violet", who: "For owners", title: "One Honest Dashboard", body: "Today’s orders, payments and problems on a single page.", more: "Start with this", text: "a dashboard for my business" },
    { screen: "inbox", tint: "mint", who: "For the office", title: "An Inbox That Sorts Itself", body: "AI reads each message, picks out the details and drafts a reply.", more: "Start with this", text: "AI that sorts our inbox" },
    { screen: "shop", tint: "peach", who: "For shops", title: "A Shop of Your Own", body: "Your products, your look, and stock that stays right.", more: "Start with this", text: "an online shop" },
  ],
  note: "Demo screens with invented data.",
};

type Tool = { name: string; slug?: string; color?: string; dir?: "blue" };

/** `color` is each brand's own. Claude is always written as a word, without a logo. */
export const stack: { tag: string; title: string; note: string; list: { title: string; body: string; tools: Tool[] }[] } = {
  tag: "Tools",
  title: "Well-Known Tools, Nothing Exotic.",
  note: "We choose tools other developers know too, so your software is never a puzzle only we can solve.",
  list: [
    { title: "Web", body: "What you see in the browser", tools: [
      { name: "React", slug: "react", color: "#0c9cc4", dir: "blue" }, { name: "Next.js", slug: "nextdotjs", color: "#000" }, { name: "TypeScript", slug: "typescript", color: "#3178c6", dir: "blue" }, { name: "Tailwind CSS", slug: "tailwindcss", color: "#06a3c4", dir: "blue" },
    ] },
    { title: "Mobile", body: "One app for both phones", tools: [
      { name: "React Native", slug: "react", color: "#0c9cc4", dir: "blue" }, { name: "Expo", slug: "expo", color: "#000020", dir: "blue" },
    ] },
    { title: "Data", body: "Where your records live", tools: [
      { name: "Node.js", slug: "nodedotjs", color: "#4a9a3a", dir: "blue" }, { name: "PostgreSQL", slug: "postgresql", color: "#4169e1" }, { name: "Supabase", slug: "supabase", color: "#2fae7a" }, { name: "Vercel", slug: "vercel", color: "#000" },
    ] },
    { title: "AI", body: "What reads and writes", tools: [{ name: "Claude" }, { name: "OpenAI", slug: "openai", color: "#000" }] },
    { title: "Automation", body: "What moves things along", tools: [
      { name: "n8n", slug: "n8n", color: "#ea4b71" }, { name: "Zapier", slug: "zapier", color: "#ff4f00" }, { name: "Make", slug: "make", color: "#6d00cc" },
    ] },
    { title: "Your tools", body: "What we connect to", tools: [
      { name: "Gmail", slug: "gmail", color: "#ea4335" }, { name: "WhatsApp", slug: "whatsapp", color: "#1fb457" }, { name: "Shopify", slug: "shopify", color: "#6d9c3a" }, { name: "Stripe", slug: "stripe", color: "#635bff" }, { name: "Notion", slug: "notion", color: "#000" }, { name: "Google Sheets", slug: "googlesheets", color: "#34a853" },
    ] },
  ],
};

/** The moving row of tools under the hero. */
export const connects: Tool[] = [
  { name: "Gmail", slug: "gmail", color: "#ea4335" },
  { name: "Google Sheets", slug: "googlesheets", color: "#34a853" },
  { name: "WhatsApp", slug: "whatsapp", color: "#1fb457" },
  { name: "Slack", slug: "slack", color: "#4a154b" },
  { name: "Shopify", slug: "shopify", color: "#6d9c3a" },
  { name: "Stripe", slug: "stripe", color: "#635bff" },
  { name: "HubSpot", slug: "hubspot", color: "#ff5c35" },
  { name: "Notion", slug: "notion", color: "#000" },
  { name: "Google Calendar", slug: "googlecalendar", color: "#4285f4" },
];

export const faq = {
  tag: "Questions",
  title: "Plain Answers.",
  list: [
    { q: "What does it cost?", a: "It depends on what you need. After the first talk you get a written quote for your project." },
    { q: "Do I need a web app or a mobile app?", a: "If people open it now and then, a web app is usually enough. If they use it every day, or need it without signal, a mobile app earns its place. We’ll tell you which one fits." },
    { q: "Can we start small?", a: "Yes. Pick the one task that costs you the most time, and we start there." },
    { q: "What if the AI gets something wrong?", a: "Its work stays a draft until a person approves it, with the original beside it." },
    { q: "Can you work with the tools we have?", a: "Usually, yes. We look at them in the first step and tell you what can be connected and what can’t." },
    { q: "Who will I talk to?", a: "The people who build it. We’re a team of three, and there’s no sales team in between." },
    { q: "Where are you based?", a: "We work remotely with companies in the UK, the US, Australia and Europe." },
    { q: "Why the name Aethons?", a: "It comes from Aethon. In Ovid’s telling, he is one of the four horses that pull the sun across the sky." },
  ],
};

export const gather = {
  title: ["Still Copying Things", "From One App", "to Another?"],
  cards: { web: "Web app", mobile: "Mobile app", ai: "AI reader", connect: "Your tools", auto: "Automation" },
  ask: "Read this invoice",
  answer: "Total EUR 412.00, due 30 March",
};

export const footer = {
  title: ["Tell Us What", "Slows You Down"],
  lead: "One WhatsApp message is enough to start. We’ll ask a few questions and tell you honestly what we’d build.",
  cta: "Message on WhatsApp",
  columns: { services: "Services", page: "On this page", contact: "Contact", languages: "Languages" },
  english: "English",
  place: "We work remotely with companies in the UK, the US, Australia and Europe.",
};

export const notFound = { title: ["This Page", "Isn’t Here"], body: "The address may have changed. Everything starts on the home page.", back: "Back to the home page" };
