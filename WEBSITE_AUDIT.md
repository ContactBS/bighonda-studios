# Website Audit

Audit date: 28 December 2026. Branch: `website-security-and-ux-audit`. Scope: repository source, local production build/server, public content, dependencies, and a non-intrusive live-site header check. No production changes, push, merge, or deployment were made. This is a technical review, not a penetration test or legal certification.

## Findings

| Priority | Problem and impact | Affected files | Corrective action and status | Verification |
| --- | --- | --- | --- | --- |
| Critical | None confirmed in the inspected repository. | - | No action. | Source and dependency review; not a claim that none exist. |
| High | Six dependency advisories, including a high-severity HTML parser chain, could expose deployed code to known flaws. | `package.json`, `package-lock.json`, podcast parser | Removed `html-to-text`, updated Next and XML parser, patched transitive packages. Fixed. | `npm audit` and `npm audit --omit=dev`: 0 vulnerabilities. |
| High | RSS episode text could terminate a JSON-LD script element. | `components/JsonLd.tsx`, `lib/serialize-json-ld.mjs` | Escape `<` during JSON-LD serialization. Fixed. | Malicious `</script>` regression test passes. |
| High | An unfinished admin page loaded an unpinned CMS script despite having no configured authentication. | `public/admin/index.html`, `public/admin/config.yml` | Disabled the script; `/admin` returns 404 and `/admin/index.html` shows an inert noindex notice. Fixed for current scaffold. | Local HTTP/source review; admin activation still requires a separate authenticated implementation. |
| Medium | Local production lacked explicit browser security headers. | `next.config.mjs` | Added CSP, HSTS without subdomain/preload, nosniff, referrer, permission, and frame controls. Fixed locally. | `curl -I` on local production route; CSP assertions. Preview deployment still needs checking. |
| Medium | French and Swedish pages rendered `<html lang="en">` on the server, harming screen-reader pronunciation and language signals. | `app/(en)/layout.tsx`, `app/[locale]/layout.tsx`, `components/SiteDocument.tsx` | Split root layouts by locale. Fixed. | Built `/`, `/fr`, `/sv` HTML contains `en`, `fr`, `sv` respectively. |
| Medium | RSS/trancript response lengths relied partly on headers and post-download checks; a large response could consume excessive memory. | `lib/podcast/feed.ts`, `lib/podcast/read-limited-text.mjs`, snapshot script | Stream with byte caps, timeouts, redirects blocked; retain warm-process last good feed. Fixed. | Oversized-response regression test and 43-episode snapshot refresh. |
| Medium | An external direct MP4 could preload before media consent. | `components/ConsentEmbed.tsx`, teaching video pages | Gate external video through the consent control, while keeping local video immediate. Fixed in code. | Source/SSR inspection; browser network verification pending. |
| Medium | Newsletter route read the full request body before enforcing its limit. | `app/api/newsletter/route.ts` | Enforce 2 KB while streaming and validate JSON on server. Fixed. | Build/type check; abuse/load testing not performed. |
| Medium | Book artwork was cropped and large local covers/portrait bypassed responsive image optimization. | `components/BookCard.tsx`, book/about pages | Use `object-contain` for covers and Next image optimization for verified local files. Fixed. | File types checked; local optimized-image HTTP checks passed. Visual viewport review pending. |
| Low | Gallery filters used tab semantics without tab panels; lightbox focus and keyboard navigation were incomplete. | `components/PhotoGallery.tsx`, `lib/i18n-config.ts` | Use pressed buttons; add focus management, Escape, arrows, and Tab containment. Fixed in code. | Source review; assistive-technology testing pending. |
| Low | The site lacked a skip link and active-page navigation indication. | `components/SiteDocument.tsx`, `components/Header.tsx`, `app/globals.css` | Added skip link, `aria-current`, visible active state. Fixed. | Rendered HTML/source inspection; keyboard test pending. |
| Low | Contact form carried a Netlify marker despite only composing an email. | `components/ContactForm.tsx` | Removed marker and hidden form field. Fixed. | Source review; no server submission path exists. |
| Low | Podcast fallback had 33 episodes while the captured RSS feed contained 43; users could lose access to newer episodes during an outage. | `content/podcast-snapshot.json` | Refreshed from authentic RSS without editing episode copy. Fixed. | 43 episodes saved; all previous slugs retained. |
| Optional improvement | A first-party preview environment should validate responsive layouts, real browser consent requests, and assistive-technology behavior. | Entire UI | Not performed in this sandbox. | Safari access was denied; headless Chromium could not launch. |

## Route And Content Checks

- Local production HTTP checks: 48 core route/language combinations returned 200, with correct server-rendered language attributes. One current English episode route returned 200. Localized episode-detail pages are not implemented; language switching from an episode intentionally goes to the localized podcast archive rather than a 404.
- All 20 distinct local content image URLs checked over HTTP returned 200 with an `image/*` content type. The content validator checks file existence and rejects local Mac/iCloud paths.
- Homepage, podcast, and About now draw the English show description from `content/podcast.json`; French and Swedish use their locale overlays. The exact requested English text is covered by a test. Individual RSS show notes were not rewritten.
- The site retains its existing English, French, and Swedish public routes, books, photography, music, videos, legal pages, and sitemap. Payments and paid bookings remain off while registration is pending.

## Open Checks

- Vercel Preview should be reviewed at representative mobile/tablet/desktop sizes and in Chromium/WebKit/Firefox, with console and network panels open. No browser/device test is claimed here.
- Verify external retailer links, media playback, real consent network behavior, email composition, and any production-only environment variables in Preview. No live third-party service was subjected to intrusive testing.
- Legal and translation accuracy should receive qualified human review before treating the policies as final.
