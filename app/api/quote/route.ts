import { NextResponse } from "next/server";

/**
 * Receives every inquiry form on the site (homepage RFP, About consultation,
 * Services bid inquiry) and emails it to the estimating inbox via Resend.
 *
 * Env: RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL
 *
 * Attachments are capped at 4 MB total because Vercel rejects request bodies
 * over 4.5 MB; larger plan sets should be emailed or shared via link.
 */

const MAX_TOTAL_BYTES = 4 * 1024 * 1024;
const MAX_FILES = 5;
const MIN_FILL_MS = 3000;
const ALLOWED_EXT = /\.(pdf|png|jpe?g|zip|dwg|dxf|docx?|xlsx?|csv|txt)$/i;

const FIELD_LABELS: Record<string, string> = {
  source: "Submitted From",
  name: "Full Name",
  company: "Company / Organization",
  email: "Email",
  phone: "Phone",
  contact: "Phone or Email",
  scope: "Project Scope",
  location: "Project Location",
  load: "Scope / Estimated Load",
  bid_due: "Bid Due Date",
  message: "Project Details",
};

const INTERNAL_FIELDS = new Set(["website", "started_at", "attachments", "consent"]);

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
  }

  // Spam guards: hidden honeypot must be empty and the form can't be submitted
  // faster than a person could fill it. Bots get a fake success.
  const honeypot = String(form.get("website") ?? "");
  const startedAt = Number(form.get("started_at") ?? 0);
  if (honeypot || !startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return NextResponse.json({ ok: true });
  }

  const fields: [string, string][] = [];
  for (const [key, value] of form.entries()) {
    if (INTERNAL_FIELDS.has(key) || typeof value !== "string") continue;
    const trimmed = value.trim().slice(0, 5000);
    if (trimmed) fields.push([key, trimmed]);
  }
  const get = (k: string) => fields.find(([key]) => key === k)?.[1] ?? "";

  const replyTo = [get("email"), get("contact")].find(isEmail);
  if (!replyTo && !get("phone") && !get("contact")) {
    return NextResponse.json({ error: "Please include an email address or phone number." }, { status: 400 });
  }

  const files = form.getAll("attachments").filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length > MAX_FILES) {
    return NextResponse.json({ error: `Please attach no more than ${MAX_FILES} files.` }, { status: 400 });
  }
  const totalBytes = files.reduce((n, f) => n + f.size, 0);
  if (totalBytes > MAX_TOTAL_BYTES) {
    return NextResponse.json(
      { error: "Attachments exceed 4 MB. Please email larger plan sets or include a download link." },
      { status: 413 },
    );
  }
  const badFile = files.find((f) => !ALLOWED_EXT.test(f.name));
  if (badFile) {
    return NextResponse.json({ error: `Unsupported file type: ${badFile.name}` }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error("[quote] Missing RESEND_API_KEY / CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL");
    return NextResponse.json({ error: "Submissions are temporarily unavailable. Please call or email us." }, { status: 500 });
  }

  const source = get("source") || "Website";
  const who = get("company") || get("name") || replyTo || "Website visitor";
  const text = [
    ...fields.map(([k, v]) => `${FIELD_LABELS[k] ?? k}: ${v}`),
    files.length ? `Attachments: ${files.map((f) => f.name).join(", ")}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");

  const attachments = await Promise.all(
    files.map(async (f) => ({
      filename: f.name,
      content: Buffer.from(await f.arrayBuffer()).toString("base64"),
    })),
  );

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      ...(replyTo ? { reply_to: replyTo } : {}),
      subject: `[${source}] New inquiry — ${who}`,
      text,
      ...(attachments.length ? { attachments } : {}),
    }),
  });

  if (!res.ok) {
    console.error("[quote] Resend error", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: "We couldn't send your request. Please call or email us." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
