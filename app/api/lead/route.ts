import { saveStudioLead } from "@/lib/leads";

// Simple, permissive check: something@something.tld, no spaces.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Best-effort per-instance rate limit: 5 briefs per IP per 10 minutes.
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const recent = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > RATE_MAX;
}

const field = (body: Record<string, unknown>, key: string, max: number) =>
  typeof body[key] === "string" ? (body[key] as string).trim().slice(0, max) : "";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Bad request." }, { status: 400 });
  }

  // Honeypot: real people never see or fill the "company_site" field.
  if (field(body, "company_site", 200)) {
    return Response.json({ ok: true });
  }

  const lead = {
    name: field(body, "name", 120),
    email: field(body, "email", 200).toLowerCase(),
    business: field(body, "business", 160),
    website: field(body, "website", 300),
    country: field(body, "country", 40),
    pkg: field(body, "pkg", 60),
    budget: field(body, "budget", 60),
    message: field(body, "message", 2000),
    userAgent: (request.headers.get("user-agent") ?? "").slice(0, 300),
  };

  if (!lead.name) {
    return Response.json({ ok: false, error: "Please add your name." }, { status: 400 });
  }
  if (!lead.email || !EMAIL_RE.test(lead.email)) {
    return Response.json({ ok: false, error: "Please enter a valid email." }, { status: 400 });
  }
  if (!lead.business) {
    return Response.json({ ok: false, error: "Please add your business name." }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return Response.json({ ok: false, error: "Too many tries. Wait a few minutes." }, { status: 429 });
  }

  const saved = await saveStudioLead(lead);
  if (!saved) {
    return Response.json(
      { ok: false, error: "Your brief didn't send. Try again in a minute." },
      { status: 502 },
    );
  }
  return Response.json({ ok: true });
}
