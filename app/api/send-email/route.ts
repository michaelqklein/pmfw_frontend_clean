// app/api/send-email/route.ts
import crypto from "crypto";

export const runtime = "nodejs"; // important: use Node runtime (not edge) for stability

const MAILERSEND_API_KEY = process.env.MAILERSEND_API_KEY!;
const EMAIL_FROM = process.env.EMAIL_FROM!;
const MQK_EMAIL_TO = process.env.MQK_EMAIL_TO!;

// --- tiny in-memory rate limit (good enough for single VPS instance) ---
type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

function rateLimit(key: string, max: number, windowMs: number) {
  const now = Date.now();
  const b = buckets.get(key);
  if (!b || now > b.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true };
  }
  b.count += 1;
  if (b.count > max) return { ok: false };
  return { ok: true };
}

function isValidEmail(s: string) {
  if (!s) return false;
  if (s.length > 320) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

function cleanText(s: unknown, maxLen: number) {
  const t = String(s ?? "").replace(/\r\n/g, "\n").trim();
  return t.length > maxLen ? t.slice(0, maxLen) : t;
}

// Best-effort client IP from nginx forwarding
function getClientIp(req: Request) {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "unknown";
}

export async function POST(req: Request) {
  try {
    // Basic Content-Type check
    const ct = req.headers.get("content-type") || "";
    if (!ct.includes("application/json")) {
      return Response.json({ error: "Invalid content type" }, { status: 415 });
    }

    const ip = getClientIp(req);

    // Rate limit per IP (tune as you like)
    const rl = rateLimit(ip, 8, 15 * 60 * 1000);
    if (!rl.ok) {
      return Response.json({ error: "Too many requests" }, { status: 429 });
    }

    const body = await req.json();

    // Honeypot field (bots often fill it)
    if (body.website && String(body.website).trim() !== "") {
      return Response.json({ message: "ok" }, { status: 200 });
    }

    const name = cleanText(body.name, 120);
    const email = cleanText(body.email, 320);
    const message = cleanText(body.message, 5000);

    if (!message || message.length < 3) {
      return Response.json({ error: "Message is required." }, { status: 400 });
    }
    if (email && !isValidEmail(email)) {
      return Response.json({ error: "Invalid email." }, { status: 400 });
    }

    // Build message
    const subject = "Contact Form - michaelqklein.com";
    const text =
      `Name: ${name || "(not provided)"}\n` +
      `Email: ${email || "(not provided)"}\n` +
      `IP: ${ip}\n\n` +
      `Message:\n${message}\n`;

    // Send via MailerSend API
    const resp = await fetch("https://api.mailersend.com/v1/email", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${MAILERSEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: { email: EMAIL_FROM, name: "MichaelQKlein Contact Form" },
        to: [{ email: MQK_EMAIL_TO }],
        subject,
        text,
        reply_to: email ? { email, name } : undefined,
        tags: ["contact-form", "mqk"],
      }),
    });

    if (!resp.ok) {
      // don’t leak provider response to attacker
      console.error("MailerSend failed:", resp.status, await resp.text());
      return Response.json({ error: "Failed to send email" }, { status: 500 });
    }

    return Response.json({ message: "Email sent" }, { status: 200 });
  } catch (e: any) {
    console.error("send-email error:", e?.message || e);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}
