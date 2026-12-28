# Website Maintenance Guide

## Routine checks

Monthly:

1. In a separate branch, run `npm ci`, `npm run lint`, `npm test`, `npm audit`, `npm audit --omit=dev`, `npm outdated`, and `npm run build`. Review advisories before changing versions; avoid `npm audit fix --force` and unnecessary major upgrades. Commit the lockfile with any approved update.
2. Check `/`, `/podcast`, a new and an old episode URL, `/sitemap.xml`, `/robots.txt`, all three language homepages, and the legal pages in a Vercel Preview. Confirm RSS ordering, audio, artwork, and image links. Refresh the authentic snapshot with `npm run update:podcast-snapshot` after new releases and review its diff before committing.
3. Use a fresh browser profile to inspect Network and Storage before and after Accept all, Reject non-essential, Manage preferences, and withdrawal from the footer. Confirm no optional media requests before consent; test English, French, Swedish, desktop, and phone widths.
4. Search the code and browser network log for new scripts, analytics, pixels, fonts, embeds, localStorage keys, and outbound tracking parameters. Update policies and consent categories before activating any new tracker. Check Vercel/provider dashboard settings separately.
5. Review largest images and mobile load times. Measure Lighthouse and Web Vitals in Preview; preserve source media while serving responsive variants.

Quarterly:

1. Review dependency support dates, Node/Next compatibility, security headers, CSP hosts, environment-variable access, GitHub permissions, and Vercel Preview/production differences.
2. Review privacy/cookie policy language, provider list, email/newsletter retention, legal translations, and the pending-registration/payment safeguards with qualified reviewers where needed.
3. Test recovery from an RSS outage, a rejected media-consent choice, and a newsletter-provider failure. Verify backups and a rollback path.

## Editing and publishing

- Website-level English podcast copy lives in `content/podcast.json` (`description` and `seoDescription`); French and Swedish versions live in `content/locales/fr/content.json` and `content/locales/sv/content.json`. RSS updates cannot overwrite this copy. Episode titles, notes, audio, and transcript metadata come from Transistor. To update the description on Transistor or listening platforms, edit Transistor show settings separately and wait for platform syndication.
- Put images under `public/images/...` and use `/images/...` in JSON. Do not use Mac/iCloud file paths. Review new external media hosts against CSP and privacy policy.
- The `/admin` CMS is disabled; update local JSON until a secure authenticated publishing workflow is commissioned. The newsletter stays hidden until Buttondown is configured server-side.
- While `content/legal.json` says registration is pending, keep direct payments, deposits, and paid booking links disabled. Do not enter unconfirmed registration or tax details.

## Rollback

Keep the last known-good Git commit and Vercel deployment ID. If a Preview fails, do not merge. If a later production release fails, use Vercel's normal rollback/redeploy of the previous deployment, then revert only the faulty commits in a new branch and rerun checks. Do not reset the working tree or overwrite uncommitted content. Do not change Namecheap DNS/MX records as a first response to an application regression.

## Preview gate

Before approving deployment, verify `npm run lint`, `npm test`, both audits, and a normal `npm run build`; inspect the Preview on mobile/desktop with browser console and network open; check route/language metadata and public image responses; test consent before/after/withdrawal; and confirm contact, newsletter, external players, and legal notices behave as described. No automatic push, merge, DNS edit, or production deploy is part of this audit branch.
