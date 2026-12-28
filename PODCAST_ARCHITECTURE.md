# Podcast Architecture

## Source of truth

The Be Ye Transformed RSS feed is `https://feeds.transistor.fm/be-ye-transformed`. The site reads the feed directly; it does not scrape Transistor pages. `content/podcast.json` holds the editable English website description, short SEO description, and artwork. French and Swedish show descriptions live in their locale overlays. The RSS series description cannot overwrite this website copy. Episode data is parsed in `lib/podcast/feed.ts` with `fast-xml-parser`, converted to safe plain text with `htmlparser2`, and saved as a local fallback in `content/podcast-snapshot.json`. The snapshot contains 43 real episodes from the feed captured on 28 December 2026; it is not a second editorial source.

The parser reads GUID, title, publication time, enclosure URL, description/show notes, link, author, duration, season/episode number, explicit flag, categories/keywords, artwork, and podcast transcript metadata when present. Slugs combine a normalized title with eight characters of the GUID hash, so identical titles have distinct stable paths. Episode pages use `/podcast/<slug>`.

## Refresh and failure behavior

The homepage, podcast archive and episode pages, localized archive pages, and sitemap use one-hour ISR (`revalidate = 3600`). After an hour, the next request can trigger revalidation; no manual deployment is needed for new feed episodes. New episode URLs are generated on demand because `dynamicParams` is enabled. The RSS request has a seven-second timeout and a streamed 2 MB response limit. On failure, a warm server process uses its last successful feed; otherwise it falls back to the saved snapshot. `npm run build` sets a build-only flag and uses the saved snapshot without requesting Transistor; runtime requests still refresh the feed. A cold process may temporarily show the snapshot rather than newer live episodes; refreshing it after releases narrows that gap.

Refresh the emergency snapshot after reviewing the feed:

```bash
npm run update:podcast-snapshot
```

This command needs network access. It does not trigger a deployment. Commit the updated snapshot when appropriate.

## Transcripts and localization

The captured feed had no `<podcast:transcript>` elements on 28 December 2026. The site does not invent transcripts. For an episode, a verified UTF-8 file at `content/transcripts/<slug>.txt` takes priority; a transcript URL supplied by the RSS feed is fetched only from Transistor's HTTPS hosts or explicitly configured trusted hosts, with a seven-second timeout and a streamed 1 MB limit. Supported remote formats are text, VTT, SRT, and simple JSON arrays. If neither exists, the page says that the transcript is not yet available.

French and Swedish podcast archive interfaces use translated UI and series copy, but RSS episode titles and show notes remain in their original language. Individual episode pages exist only at the English-root URL; no false translated episode alternates are published.

## Operational checks

After an episode is published in Transistor, check the feed, `/podcast`, the new `/podcast/<slug>` page, and `/sitemap.xml`. Allow up to one hour plus the first request for ISR to refresh. For feed diagnostics in development, set `DEBUG_PODCAST_RSS=1`. Avoid adding network requests to `generateStaticParams`, which uses the saved snapshot for build reliability.

Reference: [Next.js ISR documentation](https://nextjs.org/docs/app/guides/incremental-static-regeneration).
