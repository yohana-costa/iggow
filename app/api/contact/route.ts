import { NextResponse } from "next/server";

/**
 * Contact form endpoint. Sends the inquiry by e-mail through Resend's REST API
 * (no SDK needed). Requires RESEND_API_KEY; CONTACT_TO / CONTACT_FROM are optional.
 * Without a key it answers 503 and the form shows the direct e-mail instead.
 */

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const clip = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  // Honeypot filled → pretend success, send nothing.
  if (clip(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clip(body.name, 120);
  const email = clip(body.email, 160);
  const company = clip(body.company, 160);
  const briefing = clip(body.briefing, 5000);
  const scopes = Array.isArray(body.scopes) ? body.scopes.filter((s): s is string => typeof s === "string").slice(0, 10) : [];
  const lang = body.lang === "pt" ? "pt" : "en";

  if (!name || !briefing || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "invalid_fields" }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Company / Project", company || "—"],
    ["Scope", scopes.join(", ") || "—"],
    ["Language", lang.toUpperCase()],
  ];
  const html = `
    <h2>New inquiry — iggow.com</h2>
    <table>${rows.map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escape(v)}</td></tr>`).join("")}</table>
    <p><strong>Briefing</strong></p>
    <p style="white-space:pre-wrap">${escape(briefing)}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "IGGOW Site <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO || "hello@iggow.com"],
      reply_to: email,
      subject: `New inquiry: ${name}${company ? ` (${company})` : ""}`,
      html,
    }),
  });

  if (!res.ok) {
    console.error("[contact] resend failed", res.status, await res.text());
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
