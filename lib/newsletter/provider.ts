import "server-only";

export class NewsletterRateLimitedError extends Error {
  constructor(public readonly retryAfterSeconds: number) {
    super("Newsletter provider rate limited the request");
  }
}

export function isNewsletterConfigured(): boolean {
  return process.env.NEWSLETTER_PROVIDER === "buttondown" && Boolean(process.env.NEWSLETTER_API_KEY);
}

export async function subscribeToNewsletter(email: string): Promise<void> {
  if (!isNewsletterConfigured()) throw new Error("Newsletter provider is not configured");

  const response = await fetch("https://api.buttondown.com/v1/subscribers", {
    method: "POST",
    headers: {
      Authorization: `Token ${process.env.NEWSLETTER_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email_address: email, type: "unactivated" }),
    cache: "no-store",
    signal: AbortSignal.timeout(7000)
  });
  if (response.status === 429) {
    const seconds = Number(response.headers.get("retry-after"));
    throw new NewsletterRateLimitedError(Number.isFinite(seconds) && seconds > 0 ? Math.min(Math.ceil(seconds), 3600) : 60);
  }
  if (!response.ok) throw new Error(`Newsletter provider returned ${response.status}`);
}
