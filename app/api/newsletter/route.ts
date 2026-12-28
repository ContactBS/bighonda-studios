import { NextResponse } from "next/server";
import { isNewsletterConfigured, NewsletterRateLimitedError, subscribeToNewsletter } from "@/lib/newsletter/provider";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!isNewsletterConfigured()) return NextResponse.json({ error: "Newsletter signup is unavailable." }, { status: 503 });
  if (request.headers.get("origin") !== new URL(request.url).origin) return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  if (!request.headers.get("content-type")?.startsWith("application/json")) return NextResponse.json({ error: "Expected JSON." }, { status: 415 });
  if (Number(request.headers.get("content-length") || 0) > 2048) return NextResponse.json({ error: "Request too large." }, { status: 413 });

  let payload: { email?: unknown; consent?: unknown; website?: unknown };
  try {
    const reader = request.body?.getReader();
    if (!reader) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    const chunks: Uint8Array[] = [];
    let bytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 2048) {
        await reader.cancel();
        return NextResponse.json({ error: "Request too large." }, { status: 413 });
      }
      chunks.push(value);
    }
    const body = new TextDecoder("utf-8", { fatal: true }).decode(Buffer.concat(chunks));
    payload = JSON.parse(body);
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  if (payload.website) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  if (payload.consent !== true) return NextResponse.json({ error: "Please confirm email consent." }, { status: 400 });
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });

  try {
    await subscribeToNewsletter(email);
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof NewsletterRateLimitedError) {
      return NextResponse.json({ error: "Please try again later." }, { status: 429, headers: { "Retry-After": String(error.retryAfterSeconds) } });
    }
    if (process.env.NODE_ENV === "development") console.warn("Newsletter signup failed.", error);
    return NextResponse.json({ error: "We could not complete the signup. Please try again later." }, { status: 502 });
  }
}
