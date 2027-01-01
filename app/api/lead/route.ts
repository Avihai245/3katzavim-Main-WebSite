import { NextResponse } from "next/server";

const WEBHOOK =
  process.env.LEAD_WEBHOOK_URL ||
  "https://services.leadconnectorhq.com/hooks/6grVfE1nNF67mpnYD5IE/webhook-trigger/DTbRxH8kgyi93yAKsWcB";

/**
 * A public form in front of the CRM. These limits stop one script from filling
 * it with junk. They live in memory, so each server instance counts for
 * itself: a brake, not a wall. A real flood needs a rule at the CDN.
 */
const WINDOW_MS = 10 * 60_000;
const MAX_PER_IP = 5;
const MAX_TOTAL = 40;
let recent: { ip: string; at: number }[] = [];

function tooMany(ip: string): boolean {
  const now = Date.now();
  recent = recent.filter((r) => now - r.at < WINDOW_MS);
  if (recent.length >= MAX_TOTAL || (ip && recent.filter((r) => r.ip === ip).length >= MAX_PER_IP)) return true;
  recent.push({ ip, at: now });
  return false;
}

/** The CDN's own header first: the start of X-Forwarded-For is whatever the sender typed. */
function clientIp(req: Request): string {
  const viewer = req.headers.get("cloudfront-viewer-address");
  if (viewer) return viewer.replace(/:\d+$/, "");
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
}

/** Israeli numbers, or an international one with its + prefix. */
function validPhone(raw: string): boolean {
  const p = raw
    .replace(/[^\d+]/g, "")
    .replace(/^00/, "+")
    .replace(/^\+?9720?/, "0");
  return /^0([23489]\d{7}|[57]\d{8})$/.test(p) || /^\+[1-9]\d{7,14}$/.test(p);
}

const clean = (v: unknown, max = 1000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  // A field people never see. Whoever fills it is a bot, and is told it worked.
  if (clean(b.hp_ref)) return NextResponse.json({ ok: true });
  const name = clean(b.name, 120);
  const phone = clean(b.phone, 30);
  if (!name || !validPhone(phone) || b.consent !== "yes") {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }
  if (tooMany(clientIp(req))) {
    return NextResponse.json({ ok: false, error: "busy" }, { status: 429 });
  }
  const [firstName, ...rest] = name.split(/\s+/);
  const payload = {
    source: "3katzavim.com",
    form: b.kind === "event" ? "אירועים" : "צור קשר",
    page: clean(b.page, 200),
    full_name: name,
    first_name: firstName,
    last_name: rest.join(" "),
    phone,
    email: clean(b.email, 160),
    event_type: clean(b.eventType, 60),
    guests: clean(b.guests, 10),
    event_date: clean(b.date, 20),
    message: clean(b.message, 2000),
    privacy_consent: true,
    submitted_at: new Date().toISOString(),
  };
  try {
    const r = await fetch(WEBHOOK, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!r.ok) return NextResponse.json({ ok: false }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
