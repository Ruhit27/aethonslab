
import { unstable_cache } from "next/cache";

/**
 * The waitlist lives in the "Waitlist" tab of the "Aethon Lab Leads" Google
 * Sheet (LEADS_SPREADSHEET_ID). The site reaches it through Composio's MCP
 * endpoint, authenticated with the account's consumer key
 * (COMPOSIO_CONSUMER_KEY). Columns: Joined at, Email, Form, Browser.
 */

const COMPOSIO_MCP_URL = "https://connect.composio.dev/mcp";
const TAB = "Waitlist";

// Below this many signups the page doesn't show a count.
export const SHOW_COUNT_FROM = 25;

type ToolResult = { successful: boolean; data: unknown; error: string | null };

function config() {
  const consumerKey = process.env.COMPOSIO_CONSUMER_KEY;
  const spreadsheetId = process.env.LEADS_SPREADSHEET_ID;
  if (!consumerKey || !spreadsheetId) return null;
  return { consumerKey, spreadsheetId };
}

async function runTool(
  consumerKey: string,
  slug: string,
  args: Record<string, unknown>,
  init: { cache?: RequestCache } = {},
): Promise<ToolResult> {
  const res = await fetch(COMPOSIO_MCP_URL, {
    method: "POST",
    ...init,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      "x-consumer-api-key": consumerKey,
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: {
        name: "COMPOSIO_MULTI_EXECUTE_TOOL",
        arguments: {
          sync_response_to_workbench: false,
          tools: [{ tool_slug: slug, arguments: args }],
        },
      },
    }),
    signal: AbortSignal.timeout(15_000),
  });

  // The endpoint answers as a server-sent event: "data: {json-rpc response}".
  const raw = await res.text();
  const payload = raw
    .split("\n")
    .find((line) => line.startsWith("data: "))
    ?.slice("data: ".length);
  const rpc = payload ? JSON.parse(payload) : null;
  const text: string | undefined = rpc?.result?.content?.[0]?.text;
  const outer = text ? JSON.parse(text) : null;
  const inner = outer?.data?.results?.[0]?.response;
  if (!res.ok || !outer?.successful || !inner?.successful) {
    return {
      successful: false,
      data: null,
      error: inner?.error ?? outer?.error ?? `HTTP ${res.status}`,
    };
  }
  return { successful: true, data: inner.data, error: null };
}

export type Signup = { email: string; form: string; userAgent: string };

/** Appends one signup as a new row. Returns false if it couldn't be saved. */
export async function saveSignup(signup: Signup): Promise<boolean> {
  const cfg = config();
  if (!cfg) {
    console.error("Waitlist: set COMPOSIO_CONSUMER_KEY and LEADS_SPREADSHEET_ID");
    return false;
  }

  // "2026-11-21 19:30:00" in the sheet's time zone, which Sheets reads as a date.
  const joinedAt = new Intl.DateTimeFormat("sv-SE", {
    timeZone: process.env.LEADS_TIMEZONE || "Asia/Kuala_Lumpur",
    dateStyle: "short",
    timeStyle: "medium",
  }).format(new Date());

  // A leading apostrophe keeps text literal, so nobody can inject a formula.
  const asText = (value: string) => (value ? `'${value}` : "");

  const args = {
    spreadsheetId: cfg.spreadsheetId,
    range: `${TAB}!A:D`,
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    values: [[joinedAt, asText(signup.email), asText(signup.form), asText(signup.userAgent)]],
  };

  // Google's per-minute quota sometimes refuses a request; try twice.
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const result = await runTool(cfg.consumerKey, "GOOGLESHEETS_SPREADSHEETS_VALUES_APPEND", args, {
        cache: "no-store",
      });
      if (result.successful) return true;
      console.error(`Waitlist: append failed (attempt ${attempt})`, result.error);
    } catch (err) {
      console.error(`Waitlist: append threw (attempt ${attempt})`, err);
    }
    if (attempt === 1) await new Promise((r) => setTimeout(r, 2000));
  }
  return false;
}

/** Number of signups (rows under the header), or null if the sheet can't be read. */
async function readSignupCount(): Promise<number | null> {
  const cfg = config();
  if (!cfg) return null;
  try {
    const result = await runTool(cfg.consumerKey, "GOOGLESHEETS_VALUES_GET", {
      spreadsheet_id: cfg.spreadsheetId,
      range: `${TAB}!B2:B`,
    });
    if (!result.successful) {
      console.error("Waitlist: count failed", result.error);
      return null;
    }
    const values = (result.data as { values?: string[][] })?.values ?? [];
    return values.filter((row) => row[0]?.trim()).length;
  } catch (err) {
    console.error("Waitlist: count threw", err);
    return null;
  }
}

/** The signup count, cached for 10 minutes so the page stays static. */
export const countSignups = unstable_cache(readSignupCount, ["waitlist-count"], {
  revalidate: 600,
});
