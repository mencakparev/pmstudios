import { NextRequest, NextResponse } from "next/server";
import { validateContactForm } from "@/lib/validation";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const raw = (typeof body === "object" && body !== null ? body : {}) as Record<string, unknown>;

  // Honeypot: a hidden field real visitors never fill in. Report success
  // without doing anything further, rather than tipping off the bot.
  if (typeof raw.website === "string" && raw.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const result = validateContactForm(body);
  if (!result.valid) {
    return NextResponse.json({ ok: false, errors: result.errors }, { status: 400 });
  }

  // No email provider is configured in this environment, so submissions are
  // validated and logged rather than delivered. Wire a real provider (e.g.
  // Resend) in here before relying on this in production.
  console.log("Contact form submission:", result.data);

  return NextResponse.json({ ok: true });
}
