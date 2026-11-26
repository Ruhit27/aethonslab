/**
 * Studio briefs go to the "Studio leads" tab of the "Aethon Lab Leads" Google
 * Sheet (LEADS_SPREADSHEET_ID). The site reaches it through Composio's MCP
 * endpoint, authenticated with the account's consumer key
 * (COMPOSIO_CONSUMER_KEY).
 * Columns: Received at, Name, Email, Business, Website, Country, Package, Budget, Message, Browser.
 */

const COMPOSIO_MCP_URL = "https://connect.composio.dev/mcp";
const TAB = "Studio leads";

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

export type StudioLead = {
  name: string;
  email: string;
  business: string;
  website: string;
  country: string;
  pkg: string;
  budget: string;
  message: string;
  userAgent: string;
};

/** Appends one brief as a new row. Returns false if it couldn't be saved. */
export async function saveStudioLead(lead: StudioLead): Promise<boolean> {
  const cfg = config();
  if (!cfg) {
    console.error("Leads: set COMPOSIO_CONSUMER_KEY and LEADS_SPREADSHEET_ID");
    return false;
  }

  // "2026-11-26 19:30:00" in the sheet's time zone, which Sheets reads as a date.
  const receivedAt = new Intl.DateTimeFormat("sv-SE", {
    timeZone: process.env.LEADS_TIMEZONE || "Asia/Kuala_Lumpur",
    dateStyle: "short",
    timeStyle: "medium",
  }).format(new Date());

  // A leading apostrophe keeps text literal, so nobody can inject a formula.
  const asText = (value: string) => (value ? `'${value}` : "");

  const args = {
    spreadsheetId: cfg.spreadsheetId,
    range: `'${TAB}'!A:J`,
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    values: [
      [
        receivedAt,
        asText(lead.name),
        asText(lead.email),
        asText(lead.business),
        asText(lead.website),
        asText(lead.country),
        asText(lead.pkg),
        asText(lead.budget),
        asText(lead.message),
        asText(lead.userAgent),
      ],
    ],
  };

  // Google's per-minute quota sometimes refuses a request; try twice.
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const result = await runTool(cfg.consumerKey, "GOOGLESHEETS_SPREADSHEETS_VALUES_APPEND", args, {
        cache: "no-store",
      });
      if (result.successful) return true;
      console.error(`Leads: append failed (attempt ${attempt})`, result.error);
    } catch (err) {
      console.error(`Leads: append threw (attempt ${attempt})`, err);
    }
    if (attempt === 1) await new Promise((r) => setTimeout(r, 2000));
  }
  return false;
}
