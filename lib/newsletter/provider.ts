import "server-only";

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
  if (!response.ok) throw new Error(`Newsletter provider returned ${response.status}`);
}
