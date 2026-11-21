import { saveSignup } from "@/lib/waitlist";

// Simple, permissive check: something@something.tld, no spaces.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Best-effort per-instance rate limit: 5 signups per IP per 10 minutes.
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

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Bad request." }, { status: 400 });
  }

  // Honeypot: real people never see or fill the "website" field.
  if (typeof body.website === "string" && body.website.trim()) {
    return Response.json({ ok: true });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!email || email.length > 200 || !EMAIL_RE.test(email)) {
    return Response.json({ ok: false, error: "Please enter a valid email." }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return Response.json({ ok: false, error: "Too many tries. Wait a few minutes." }, { status: 429 });
  }

  const form = body.form === "bottom" ? "bottom" : "top";
  const userAgent = (request.headers.get("user-agent") ?? "").slice(0, 200);

  const saved = await saveSignup({ email, form, userAgent });
  if (!saved) {
    return Response.json(
      { ok: false, error: "Couldn't save that just now. Please try again in a minute." },
      { status: 502 },
    );
  }
  return Response.json({ ok: true });
}
