/**
 * Every word on the home page (/), in page order.
 * Rules: only true claims. No invented clients, results or people, and no prices for our work.
 * The demo screens use invented names and numbers, and say "Demo".
 */

export const meta = {
  title: "Aethon Lab | Web apps, mobile apps and AI automation",
  description:
    "Aethon Lab designs and builds web apps, mobile apps and AI automation for businesses. Try the working demo, then message us on WhatsApp.",
};

export const ui = {
  skip: "Skip to content",
  menu: "Menu",
  close: "Close",
  main: "Main",
  language: "Language",
  newTab: "opens in a new tab",
  home: "Aethon Lab, home",
  demo: "Demo",
};

export const nav = { services: "Services", how: "How it works", about: "About", cta: "WhatsApp us" };

/** Every call to action on the page opens this chat. Change the number here only: digits, with the country code. */
export const whatsapp = {
  number: "8801312827078",
  display: "+880 1312-827078",
  hello: "Hi Aethon Lab, I’d like to talk about a project.",
};

export const hero = {
  title: ["Web apps, mobile apps,", "and AI that does the busywork."],
  lead: "We design and build software for businesses. Here is all three at once: book a repair on the phone and follow it to the shop.",
  cta: "Message us on WhatsApp",
  more: "See what we build",
};

/** The hero demo: a made-up bike shop. The customer's phone, the automation, and the shop's web app. */
export const shop = {
  aria: "Demo with invented data: a repair booked on a phone is read by AI and approved in a web app",
  badge: "Demo with invented data",
  labels: { phone: "Mobile app", flow: "AI automation", web: "Web app" },
  name: "Demo Cycles",
  phone: {
    ask: "What’s wrong with the bike?",
    book: "Book a repair",
    sent: "Sent to the shop",
    again: "Book another",
    history: "Earlier repairs",
    past: [
      { job: "New chain", when: "12 January" },
      { job: "Full service", when: "3 October" },
    ],
    wait: { title: "Finding you a time", body: "This takes a moment." },
    check: { title: "The shop is checking", body: "You’ll get a reply here." },
    done: "You’re booked",
  },
  flow: {
    steps: ["Message arrives", "AI reads it", "Finds a free slot", "Writes the reply"],
    idle: "Waiting for a booking",
    arrived: "From the phone app",
    hold: "Waits for a yes",
    sent: "Approved and sent",
  },
  web: {
    title: "Workshop",
    day: "Thursday 4 March",
    stand: "Stand",
    empty: "New bookings wait here until someone at the shop says yes.",
    from: "Jo wrote",
    reply: "Drafted reply",
    unsure: "The AI isn’t sure, so it suggests a look first.",
    approve: "Approve and send",
    approved: "Approved. Jo has the reply.",
  },
  /** Already in the diary: stand (0 to 2), start and end hour. */
  diary: [
    { stand: 0, start: 9, end: 10.5, job: "Full service" },
    { stand: 0, start: 11, end: 12.25, job: "Gear tune" },
    { stand: 0, start: 13.5, end: 16, job: "Wheel build" },
    { stand: 1, start: 9, end: 10.25, job: "Puncture" },
    { stand: 1, start: 13, end: 14.5, job: "New chain" },
    { stand: 2, start: 9.5, end: 11.5, job: "Fork service" },
    { stand: 2, start: 13.5, end: 14.75, job: "Gear cable" },
  ],
  jobs: [
    {
      chip: "Squeaky brake",
      message: "My back brake squeals every time it rains.",
      read: "Rear brake pads, 1 hour",
      block: "Brakes",
      slot: "10:30, stand 2",
      time: "Thursday at 10:30",
      stand: 1,
      start: 10.5,
      end: 11.5,
      reply: "Hi Jo, bring it in on Thursday at 10:30. New rear pads take about an hour.",
      sure: true,
    },
    {
      chip: "Flat tyre",
      message: "Front tyre is flat again. Third time this month.",
      read: "Tube and rim check, 1 hour",
      block: "Tyre",
      slot: "12:00, stand 3",
      time: "Thursday at 12:00",
      stand: 2,
      start: 12,
      end: 13,
      reply: "Hi Jo, Thursday at 12:00 works. We’ll change the tube and check the rim, since it keeps happening.",
      sure: true,
    },
    {
      chip: "Odd noise",
      message: "It clicks when I pedal uphill. No idea why.",
      read: "Not sure. Look first",
      block: "Check",
      slot: "15:00, stand 3",
      time: "Thursday at 15:00",
      stand: 2,
      start: 15,
      end: 16,
      reply: "Hi Jo, we’d like to look at it before we quote. Could you come on Thursday at 15:00?",
      sure: false,
    },
  ],
};

export const services = {
  title: "Three things, built to work together",
  web: {
    title: "Web apps",
    body: "Software that opens in the browser, on any screen. Nothing to install, and everyone sees the same numbers.",
    examples: ["Customer portals and booking systems", "Dashboards and tools for your team", "Online shops and company websites"],
    try: "Drag the edge of the window, or pick a size.",
    sizes: ["Laptop", "Tablet", "Phone"],
    handle: "Window width",
    screen: {
      title: "Repairs",
      menu: ["Repairs", "Diary", "Customers", "Stock"],
      stats: [
        { label: "In the shop", value: "14" },
        { label: "Ready today", value: "5" },
        { label: "Waiting for parts", value: "2" },
      ],
      cols: ["Bike", "Job", "Due", "Status"],
      rows: [
        { bike: "Red city bike", job: "Full service", due: "Today", status: "Ready", tone: "ok" },
        { bike: "Cargo bike", job: "Brake pads", due: "Today", status: "On stand 2", tone: "" },
        { bike: "Blue road bike", job: "Wheel build", due: "Friday", status: "Needs parts", tone: "ask" },
        { bike: "Kids’ bike", job: "New chain", due: "Friday", status: "Booked", tone: "" },
      ],
    },
  },
  mobile: {
    title: "Mobile apps",
    body: "For work that happens away from a desk, and for customers who come back every week. On the home screen, with the camera, and with notifications.",
    examples: ["Apps for drivers, fitters and field teams", "Customer apps with orders and bookings", "Scanning, photos and signatures"],
    try: "Turn the signal off, tick some stops, then turn it back on.",
    signal: "Phone signal",
    on: "On",
    off: "Off",
    screen: {
      title: "Today’s stops",
      noSignal: "No signal",
      stops: [
        { name: "Station Road 4", note: "2 parcels" },
        { name: "Mill Lane 18", note: "Collect signature" },
        { name: "Harbour Street 7", note: "Leave with neighbour" },
        { name: "Park View 31", note: "1 parcel" },
      ],
      /** Follows a number: "2 saved on this phone" */
      saved: "saved on this phone",
      allSent: "Everything is sent",
      office: "What the office sees",
      of: "of",
      delivered: "delivered",
      behind: "Waiting for the phone to reconnect",
      live: "Up to date",
    },
  },
  ai: {
    title: "AI automation",
    body: "The reading, copying and chasing that fills a morning. AI prepares the work, and a person on your team approves it.",
    examples: ["Reading orders, invoices and forms", "Drafting quotes and replies", "Moving data between your tools"],
    try: "Pick something that arrived this morning.",
    result: "What the AI found",
    check: "Please check",
    foot: "One line needs a person. The rest is ready.",
    /** `text` alternates plain and marked pieces: odd ones are what the AI picked out. */
    inputs: [
      {
        tab: "Email",
        from: "Sample Stores",
        text: ["Hi, could you send ", "12 of the 28 inch tubes", " and ", "4 rear brake pads", " before ", "Friday", "? ", "Same address as last time", ". Thanks, Mara"],
        fields: [
          { label: "Order", value: "12 × Inner tube, 28 in" },
          { label: "Order", value: "4 × Rear brake pads" },
          { label: "Needed by", value: "Friday 5 March" },
          { label: "Address", value: "Two on file for this customer", ask: true },
        ],
      },
      {
        tab: "Invoice",
        from: "Placeholder Ltd",
        text: ["Invoice ", "88", ". Spare parts, February. Total due ", "EUR 412.00", " by ", "30 March", ". Your order number: ", "10?7", ". Thank you for your business."],
        fields: [
          { label: "Invoice", value: "88, Placeholder Ltd" },
          { label: "Total", value: "EUR 412.00" },
          { label: "Due", value: "30 March" },
          { label: "Order", value: "Smudged: 1017 or 1077?", ask: true },
        ],
      },
      {
        tab: "Voicemail",
        from: "Caller, 08:52",
        text: ["Hello, it’s about ", "the red bike", ". Is it done? I can ", "pick it up", " Tuesday, or no, ", "Wednesday after four", ". Could you ", "call me back", "?"],
        fields: [
          { label: "About", value: "Pick-up" },
          { label: "When", value: "Wednesday, after 16:00" },
          { label: "Reply", value: "Call back today" },
          { label: "Bike", value: "Two red bikes in the shop", ask: true },
        ],
      },
    ],
  },
};

export const tools = {
  title: "Connected to the tools you already use",
  body: "If a tool can share its data, we can connect to it. If it can’t, we tell you before you decide anything.",
  list: [
    { slug: "gmail", name: "Gmail", hex: "#EA4335" },
    { slug: "googlesheets", name: "Google Sheets", hex: "#34A853" },
    { slug: "googlecalendar", name: "Google Calendar", hex: "#4285F4" },
    { slug: "whatsapp", name: "WhatsApp", hex: "#25D366" },
    { slug: "slack", name: "Slack", hex: "#4A154B" },
    { slug: "shopify", name: "Shopify", hex: "#7AB55C" },
    { slug: "stripe", name: "Stripe", hex: "#635BFF" },
    { slug: "hubspot", name: "HubSpot", hex: "#FF7A59" },
    { slug: "notion", name: "Notion", hex: "#000000" },
  ],
};

export const how = {
  title: "From first call to finished app",
  get: "You get",
  steps: [
    { title: "We learn how you work", body: "You walk us through a normal day and show us real examples.", get: "A written plan in plain words" },
    { title: "You see it first", body: "We make screens you can click through, and correct them with you.", get: "A clickable version to approve" },
    { title: "We build in parts", body: "You use each part before we start the next one.", get: "Something working after each step" },
    { title: "We launch and stay", body: "We move your data, train your team and agree on support before work starts.", get: "A direct contact for fixes" },
  ],
};

export const promise = {
  title: "AI prepares. People decide.",
  lead: "AI makes mistakes, so we design for that from the first day.",
  points: [
    { title: "A person approves", body: "Quotes, orders and replies stay drafts until someone on your team says yes." },
    { title: "Doubt is shown", body: "Anything unclear is marked for a person. It isn’t guessed quietly." },
    { title: "Your data stays yours", body: "You can export it whenever you want." },
    { title: "Plain handover", body: "You get a short guide and a named person to ask." },
  ],
};

export const about = {
  title: "A small team, on purpose",
  big: "Aethon Lab is three people. You talk to the ones who build your software, not to a sales department.",
  body: "We work remotely with companies in the UK, the US, Australia and Europe.",
  name: "About the name: in Ovid’s telling, Aethon is one of the four horses that pull the sun across the sky.",
};

export const faq = {
  title: "Fair questions",
  items: [
    {
      q: "Do I need a web app or a mobile app?",
      a: "If people open it now and then, a web app is usually enough, and there is nothing to install. If they use it every day, need it without signal, or need the camera and notifications, a mobile app earns its place. We’ll tell you which one fits.",
    },
    { q: "iPhone, Android or both?", a: "Whichever your customers and your team carry. We agree on it before work starts, because it changes the plan and the quote." },
    { q: "What if the AI gets something wrong?", a: "Its work stays a draft until a person approves it, with the original beside it. Anything it isn’t sure about is marked." },
    { q: "Can we start small?", a: "Yes. Pick the one task that costs you the most time, and we start there." },
    { q: "What does it cost?", a: "It depends on what you need and what we connect to. After the first talk you get a written quote for your project." },
  ],
};

/** The last section. Each choice opens WhatsApp with its first line already written. */
export const contact = {
  title: "What do you want to build?",
  lead: "Pick one and WhatsApp opens with the first line written. A person reads it and replies within 2 working days.",
  choices: [
    { label: "A web app", message: "Hi Aethon Lab, I’d like to build a web app." },
    { label: "A mobile app", message: "Hi Aethon Lab, I’d like to build a mobile app." },
    { label: "AI automation", message: "Hi Aethon Lab, I’d like to automate some work with AI." },
    { label: "Not sure yet", message: "Hi Aethon Lab, I have an idea and I’m not sure what I need yet." },
  ],
  number: "Or save our number:",
};

export const footer = { line: "Web apps, mobile apps and AI automation.", contact: "WhatsApp" };

export const notFound = { title: "This page isn’t here", body: "The address may have changed. Everything starts on the home page.", back: "Back to the home page" };
