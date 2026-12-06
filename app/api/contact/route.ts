import { siteConfig } from "@/lib/site";
import { MIN_FILL_MS, validateContact, type ContactInput } from "@/lib/contact";

/**
 * POST /api/contact
 *
 * Validates a contact-form submission and delivers it as an email through
 * Cloudflare Email Service (Email Sending REST API). Runs only on the server:
 * the Cloudflare API token is read from the environment and never sent to the browser.
 *
 * Environment variables (see .env.example and the README):
 *   CLOUDFLARE_ACCOUNT_ID         required, the Cloudflare account that owns quicktoolsworld.com
 *   CLOUDFLARE_EMAIL_API_TOKEN    required, API token with the "Email Sending: Edit" permission
 *   CONTACT_TO_EMAIL              required in practice: the inbox that receives messages. On the Workers
 *                                 Free plan it must be a verified Email Routing destination address.
 *   CONTACT_FROM_EMAIL            sender on the domain onboarded for Email Sending
 *                                 (default: siteConfig.contactEmail)
 *
 * Nothing is stored by this route, and message contents are never logged.
 */

const MAX_BODY_BYTES = 20_000;

// Basic abuse protection. These live in memory, so on serverless hosting each
// instance keeps its own counts: good against casual spam, not a hard guarantee.
const RATE_LIMIT = { max: 5, windowMs: 10 * 60 * 1000 };
const recentByIp = new Map<string, number[]>();
const recentIds = new Map<string, number>();

/** Setup hints for the server log, keyed by Cloudflare Email Sending error code. Never shown to visitors. */
const CLOUDFLARE_HINTS: Record<number, string> = {
  10000: "Authentication failed: check CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_EMAIL_API_TOKEN.",
  10101: "The API token is invalid or expired (CLOUDFLARE_EMAIL_API_TOKEN).",
  10102: "The API token lacks the Email Sending: Edit permission.",
  10204: "The sender's domain is not onboarded under Email Service › Email Sending.",
  10206: "Email Sending setup for the domain is still in progress; no email was sent.",
  10208:
    "On the Workers Free plan, CONTACT_TO_EMAIL must be a verified destination address (Email Routing › Destination addresses).",
  10004: "Cloudflare throttled the request (sending quota).",
};

function json(status: number, body: Record<string, unknown>) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function clientIp(request: Request): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

/**
 * Deletes every IP address and submission ID older than the rate-limit window.
 * This is what the Privacy Policy promises: IP addresses are held only in
 * memory and deleted after about ten minutes.
 */
function sweep(now: number) {
  for (const [ip, hits] of recentByIp) {
    const fresh = hits.filter((t) => now - t < RATE_LIMIT.windowMs);
    if (fresh.length === 0) recentByIp.delete(ip);
    else if (fresh.length !== hits.length) recentByIp.set(ip, fresh);
  }
  for (const [key, t] of recentIds) if (now - t >= RATE_LIMIT.windowMs) recentIds.delete(key);
}
// Sweep once a minute even when no one is using the form. unref() lets the process exit normally.
setInterval(() => sweep(Date.now()), 60_000).unref?.();

function rateLimited(ip: string, now: number): boolean {
  const hits = recentByIp.get(ip) ?? [];
  if (hits.length >= RATE_LIMIT.max) return true;
  hits.push(now);
  recentByIp.set(ip, hits);
  return false;
}

/** True when the request comes from a page on this site (blocks cross-site form posting). */
function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** Removes line breaks and control characters from single-line values. */
function oneLine(value: string): string {
  return value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim();
}

export async function POST(request: Request) {
  const fallback = `Please email us directly at ${siteConfig.contactEmail}.`;

  if (!sameOrigin(request)) return json(403, { ok: false, error: "This form can only be submitted from our website." });

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json(413, { ok: false, error: "Your message is too long." });

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: "The form data could not be read. Please try again." });
  }

  const str = (k: string) => (typeof body[k] === "string" ? (body[k] as string) : "");
  const input: ContactInput = {
    name: oneLine(str("name")),
    email: oneLine(str("email")),
    subject: str("subject"),
    message: str("message").trim(),
  };

  // Spam checks: a hidden "website" field that people never see (bots fill it in),
  // and a minimum time between opening the form and sending it. No email is sent.
  const honeypot = str("website");
  const elapsed = typeof body.elapsedMs === "number" ? body.elapsedMs : 0;
  if (honeypot || elapsed < MIN_FILL_MS) {
    return json(400, { ok: false, error: "Your message could not be sent. Please wait a moment and try again." });
  }

  const errors = validateContact(input);
  if (Object.keys(errors).length > 0) return json(422, { ok: false, error: "Please correct the highlighted fields.", errors });

  const now = Date.now();
  sweep(now);
  const id = str("submissionId").slice(0, 100);
  if (id && recentIds.has(id)) {
    // The same submission arrived twice (for example a double click or a retry after a slow response).
    return json(200, { ok: true, duplicate: true });
  }

  if (rateLimited(clientIp(request), now)) {
    return json(429, { ok: false, error: `You’ve sent several messages in a short time. Please try again later. ${fallback}` });
  }

  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const token = process.env.CLOUDFLARE_EMAIL_API_TOKEN;
  if (!accountId || !token) {
    console.error("[contact] CLOUDFLARE_ACCOUNT_ID or CLOUDFLARE_EMAIL_API_TOKEN is not set; the contact form cannot send email.");
    return json(503, { ok: false, error: `The contact form isn’t available right now. ${fallback}` });
  }

  const to = process.env.CONTACT_TO_EMAIL || siteConfig.contactEmail;
  const from = process.env.CONTACT_FROM_EMAIL || siteConfig.contactEmail;

  const text = [
    `Name: ${input.name}`,
    `Email: ${input.email}`,
    `Subject: ${input.subject}`,
    "",
    "Message:",
    input.message,
    "",
    "---",
    `Sent from the contact form at ${siteConfig.url}/contact. Reply to this email to answer the sender.`,
  ].join("\n");

  try {
    const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(accountId)}/email/sending/send`, {
      method: "POST",
      headers: { authorization: `Bearer ${token}`, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: input.email,
        subject: `[Contact] ${input.subject} from ${input.name}`.slice(0, 200),
        text,
      }),
      signal: AbortSignal.timeout(15_000),
    });

    const data = (await res.json().catch(() => null)) as {
      success?: boolean;
      errors?: { code?: number }[];
      result?: { permanent_bounces?: string[]; suppressed_recipients?: string[] };
    } | null;
    const failed = data?.result?.permanent_bounces?.length || data?.result?.suppressed_recipients?.length;

    if (!res.ok || !data?.success || failed) {
      // Log Cloudflare's error code only, never the visitor's details or the token.
      const code = data?.errors?.[0]?.code ?? 0;
      const hint = CLOUDFLARE_HINTS[code] ?? (failed ? "The recipient bounced or is suppressed." : "");
      console.error(`[contact] Cloudflare rejected the email: HTTP ${res.status} ${code || ""} ${hint}`.trim());
      const unavailable = res.status === 401 || res.status === 403 || res.status === 409;
      return json(unavailable ? 503 : 502, {
        ok: false,
        error: unavailable
          ? `The contact form isn’t available right now. ${fallback}`
          : `Your message could not be sent right now. ${fallback}`,
      });
    }

    if (id) recentIds.set(id, now);
    return json(200, { ok: true });
  } catch (e) {
    console.error(`[contact] Could not reach Cloudflare: ${e instanceof Error ? e.name : "unknown error"}`);
    return json(502, { ok: false, error: `Your message could not be sent right now. ${fallback}` });
  }
}
