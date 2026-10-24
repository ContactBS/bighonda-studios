# Newsletter Setup

The site has a free, email-only signup form and a server-side provider adapter. It is inactive in production until configured; no subscription is faked. The existing content fields `content/site.json` -> `newsletter` control the headline, description, and button label, with French and Swedish overlays in `content/locales/`.

## Activate Buttondown

1. Create a Buttondown account and choose its double-opt-in/confirmation settings. Add sender identity, unsubscribe details, and any required business information before mailing.
2. Create a private API key. In Vercel project environment variables, set `NEWSLETTER_PROVIDER=buttondown` and `NEWSLETTER_API_KEY=<secret>`. Set the same values in a private `.env.local` for local testing. Never prefix the key with `NEXT_PUBLIC_`, put it in JSON, or commit it.
3. Review the newsletter section of `content/legal.json` for your actual provider, transfer and retention practices. The current copy names Buttondown and says double opt-in; keep it accurate if the provider or settings change. Review the translated privacy sections too.
4. Redeploy after adding the environment variables. Test a new email address: the form should request confirmation, not claim an active subscription immediately. Verify the confirmation and unsubscribe links in a real message.

The browser sends only email and an unchecked-by-default consent checkbox to `/api/newsletter`. The server validates them, uses a honeypot and a seven-second provider timeout, and sends the key only from the server. Subscriber records live with the provider, not in this repository. The signup adds no marketing cookies. If no provider is configured, production hides the form and the API returns `503`; development shows a setup note.

For another provider, replace the implementation in `lib/newsletter/provider.ts` while preserving the API contract and consent behavior. Review privacy copy before activation. No paid newsletter, checkout, or deposit flow is part of this feature.

References: [Buttondown subscriber API](https://docs.buttondown.com/api-subscribers-create), [Buttondown double opt-in](https://docs.buttondown.com/subscribers#double-opt-in).
