# Bighonda Studios Site Audit

Audit date: 24 October 2026. Scope: local Next.js source and public `www.bighondastudios.com` homepage, robots file, and Transistor RSS feed. This is a content and technical audit, not a legal opinion or a promise of search inclusion.

## Findings and changes

| Priority | Finding | Action |
| --- | --- | --- |
| High | Podcast pages showed only a few hand-written, non-feed episode placeholders. | Parsed the real RSS, generated a saved 33-episode fallback, added permanent episode pages and a crawlable archive with hourly ISR. |
| High | No transcript architecture or per-episode metadata existed. | Added transcript resolution, faithful show notes, canonical/OG metadata, PodcastEpisode and BreadcrumbList JSON-LD, publication dates, and links between episodes. No transcript is fabricated. |
| High | Homepage and several pages exposed editor/build instructions in visitor copy. | Replaced those with public-facing copy; clarified Saul's identity, books, teaching, podcast, music, photography, and enquiry routes. |
| Medium | Root metadata could give non-home pages a homepage canonical or OG URL. | Added route-level canonicals and per-episode social metadata; removed the global canonical and OG URL. |
| Medium | The podcast source had no path for new episodes to appear without redeploying. | Added one-hour ISR, on-demand episode routes, hourly sitemap refresh, feed timeout, and local snapshot fallback. |
| Medium | Newsletter was a mailto link with no managed consent flow. | Added a server-side Buttondown adapter, email-only consent form, privacy link, double-opt-in setup, and hidden production state until configured. |
| Medium | Generic platform links implied destinations that were not verified. | Retained only the confirmed Transistor and RSS links; real retailer links remain external to the site. |
| Low | Crawl policy did not explicitly state OAI-SearchBot access or private-route exclusions. | Added an explicit public OAI-SearchBot rule and excluded administrative/API paths. No new GPTBot-specific rule was introduced. |

## Feed facts

The feed returned 33 items on the audit date. The newest item was `How Do I Become A Christian?`, dated 19 October 2026 in the feed's local timezone. Items include authored descriptions/show notes and audio enclosures. The feed had no `<podcast:transcript>` tags; transcript text must therefore come from a verified local file or future feed metadata. The site does not scrape Transistor pages or invent episode descriptions.

## Preserved and pending

The English, French, and Swedish routes remain; RSS episode bodies are not machine-translated. Cookie consent still gates optional media embeds. Registration-pending and no-direct-payment safeguards remain, and external book purchases still occur at retailers. The newsletter needs Saul's provider account, private key, double-opt-in configuration, and a final privacy review before activation. Search Console and optional Bing verification require domain-owner action. Search/AI appearance cannot be guaranteed.

See `PODCAST_ARCHITECTURE.md`, `NEWSLETTER_SETUP_GUIDE.md`, `SEO_SETUP_GUIDE.md`, and `EDITING_GUIDE.md` for operations.

## Verification

- `npm run lint`: passed, including public-image and 33-episode snapshot validation.
- TypeScript check: passed.
- `npm audit --omit=dev`: 0 vulnerabilities after updating stable Next.js to 15.5.28 and the PostCSS override to 8.5.31.
- `npm run build`: passed; 87 static pages generated, plus the on-demand newsletter API.
- A local production server returned HTTP 200 for the homepage, primary English pages, French/Swedish examples, the podcast archive, an episode page, sitemap, robots file, and `llms.txt`. Fourteen sampled pages each had one H1 and the correct canonical. The sitemap contained 33 episode URLs; podcast pages exposed a titled RSS alternate link. The unconfigured newsletter endpoint returned 503 as intended.

Remaining operational work: configure and test the real email provider, verify domain ownership in search consoles, and supply verified transcripts if available. The current RSS feed had no transcript tags. Browser image resources loaded, but no full cross-device visual regression suite is configured.
