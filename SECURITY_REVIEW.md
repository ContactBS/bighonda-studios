# Security Review

Audit date: 28 December 2026. Authorized scope: local repository and isolated production build. The live site was only checked non-intrusively for availability/headers; no scanning or exploitation was performed.

## Dependencies

The initial full and production audits reported six advisories (three high, three moderate): the `html-to-text`/`htmlparser2`/`domutils` chain, `fast-xml-parser`, Next.js, and transitive `semver`. The code now uses a small `htmlparser2` streaming plain-text converter instead of `html-to-text`, Next is pinned to stable `15.5.29`, `fast-xml-parser` is patched, and the lockfile was regenerated without a force major upgrade. React remains 18.3.1 and TypeScript 5.8.3. Both audit commands now return zero vulnerabilities. `npm outdated` still lists newer major React/Next/TypeScript types; those upgrades were deliberately not mixed into this audit. Its exit code 1 means packages are outdated, not that the command failed.

## Implemented Controls

- RSS is fetched from a fixed HTTPS Transistor URL with a seven-second timeout, redirect rejection, a streamed 2 MB cap, XML parsing, and plain-text conversion. Transcript URLs are restricted to Transistor HTTPS hosts or explicitly configured trusted hosts, with a streamed 1 MB cap. Audio and artwork hosts are restricted to their Transistor CDN hosts. Last successful episodes are retained in a warm server process, with a checked-in snapshot for cold starts/outages.
- JSON-LD uses script-safe serialization. React renders RSS show notes as text, not HTML. Tests include hostile markup and a script-closing payload.
- Newsletter signup uses server-side origin, content-type, size, consent, honeypot, and email checks, with a seven-second Buttondown timeout. The API key remains server-side. The form is hidden when no provider is configured. The contact form opens the user's email client and does not claim delivery.
- The unused unpinned Decap script was removed. `/admin` has no editing or authentication function and is marked noindex. No public upload API or private data route was found. New CMS authentication must be reviewed before activation.
- CSP restricts scripts, frames, images, media, connections, base URI, objects, and framing. HSTS matches the observed live-site max age but deliberately omits `includeSubDomains` and `preload` to avoid affecting Namecheap email/webmail subdomains. Also set nosniff, strict referrers, restricted browser permissions, and `X-Frame-Options: DENY`.
- `.env.local` and `.env.*.local` are Git-ignored; the only tracked environment file is an example with empty secret fields. No live credentials were printed or changed. Business registration remains `pending`; `acceptsDirectPayments` remains false. No Stripe code or live payment configuration was found in this repository.

## Remaining Risks And Checks

- The CSP still permits inline scripts/styles for current Next.js hydration and styling. A nonce/hash-based policy is a worthwhile separate project, but removing inline support here would break the app. A new media host requires an exact CSP review; arbitrary CMS URLs are intentionally not granted wildcard access.
- In-memory last-good RSS content is per process, not durable across serverless cold starts. The checked-in snapshot remains the outage floor. The newsletter has a honeypot and limits but no durable, distributed rate limiter; review Vercel/provider controls before high-volume promotion.
- Local security headers and the build were verified. Header delivery, media functionality, consent request blocking, and error responses need Preview browser verification before deployment.
- This review does not certify complete security, GDPR compliance, or legal adequacy. No hosting, DNS, email, GitHub, Vercel, or production environment settings were changed.
