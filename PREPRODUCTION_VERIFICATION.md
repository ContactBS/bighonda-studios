# Pre-Production Verification

28 December 2026, branch `website-security-and-ux-audit`. Local production build only. No merge, deployment, DNS, email, certificate, hosting, or production environment change was made.

## Verified

- `npm run lint`: passed. `npm test`: 8/8 passed. `npm audit` and `npm audit --omit=dev`: both found 0 vulnerabilities. `NEXT_TELEMETRY_DISABLED=1 npm run build`: passed, including type checking and 97 static pages. The build uses a checked-in podcast snapshot and makes no live Transistor request; runtime RSS refresh is unchanged.
- Production HTTP response returned the configured CSP, HSTS, nosniff, referrer, permissions, and framing headers. CSP now blocks inline script attributes and restricts style elements, form submissions, images, and fonts further without breaking tested routes or embedded players. Inline Next.js hydration scripts and image style attributes still require allowances.
- In the available browser, `/teaching-videos` had no iframe before consent. After choosing **Reject non-essential**, it still had no iframe; `/music-by-saul` likewise had no Spotify iframe or external script element. After enabling optional media, YouTube and Spotify iframes were created and both providers' player controls appeared. No console errors were observed; Spotify warned that DRM may be unavailable on the local HTTP origin.
- Browser checks at 390px found no horizontal overflow or broken loaded images on `/`, `/about`, `/books`, `/books/dear-son-welcome-to-life`, `/music-by-saul`, `/teaching-videos`, `/fr/podcast`, or `/sv/podcast`. A 1280px desktop check found no overflow. A cramped desktop language switcher was fixed and rechecked visually.
- The French and Swedish podcast pages show their localized descriptions and set the document language to `fr` and `sv` respectively. Existing episode text remains in its source language.
- `content/legal.json` still says registration `pending` and `acceptsDirectPayments: false`; no direct-payment implementation or active booking URL was found. Automated tests cover the payment gate and legal configuration.
- Reviewed 173 tracked files by filename and searched for common credential patterns and local-path leaks. The sole tracked environment file is `.env.local.example`, with empty secret fields. Matches in guides and validation code are explanatory placeholders or forbidden-path examples, not credentials. This is a targeted scan, not a guarantee against every possible secret format.

## Limitations And Decision

- **Consent network monitoring remains incomplete.** The browser inspection interface did not expose resource timing or a request log. No iframe or external script element before consent is strong evidence of gating, but it does not prove that *all* optional third-party requests are absent. Repeat with browser DevTools Network or equivalent instrumentation before merging.
- Lighthouse was unavailable locally. Performance, accessibility, SEO, and best-practices scores were not measured. Run Lighthouse on a local production server before merging; review its findings rather than treating scores alone as certification.
- The player UIs loaded after consent, but playback and provider behavior on the final HTTPS domain were not tested. Browser checks covered one available browser, 390px and 1280px widths, not a full device/browser matrix.
- Newsletter signup has origin, consent, honeypot, content-type and size checks, a provider timeout, explicit double opt-in, and surfaced provider `429` backoff. It has **no distributed application-level rate limiter**; the live provider-configured request flow was not exercised. Do not add a paid WAF/rate-limit service without approval.
- CSP still uses `script-src 'unsafe-inline'` for current statically rendered Next.js hydration and `style-src-attr 'unsafe-inline'` for image/layout attributes. Removing them safely would require a separately tested nonce/dynamic-rendering or framework-compatible migration.

**Recommendation: do not merge into `main` yet.** Complete consent request capture and Lighthouse/accessibility verification, then reassess the remaining newsletter and CSP tradeoffs. No security control was disabled to obtain a passing build.
