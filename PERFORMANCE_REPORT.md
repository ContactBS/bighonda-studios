# Performance Report

Audit date: 28 December 2026. Measurements below are local build outputs and source/file inspections, not Lighthouse or real-user Core Web Vitals.

| Metric or observation | Measured result | Action/interpretation |
| --- | --- | --- |
| Production build | Completed; 97 static pages generated in the last measured build before final documentation changes. | Final build result is recorded in the handoff. |
| Shared first-load JavaScript | 103 kB reported by Next build. | No analytics or CMS JavaScript added. Route bundles vary by page. |
| Large source images | Saul portrait PNG 2.3 MB; Dear Son cover PNG 2.2 MB on disk. | Removed `unoptimized` on local portrait/covers; responsive Next image URLs now serve resized variants. Original media preserved. |
| Optimized image HTTP checks | At 384 px and default curl Accept headers: portrait 61,942 bytes, Dear Son cover 72,745 bytes; both returned HTTP 200 and `image/png`. | Confirms the local optimizer works for these source files; not a full-page transfer measurement. |
| Fonts | Georgia/system UI stacks, no Google font build fetch. | No third-party font request. |
| Podcast fetch | Seven-second timeout, streamed 2 MB RSS cap, hourly revalidation, snapshot fallback. | Avoids an indefinite RSS wait; cold-instance fallback may lag live feed. |
| Video/audio | Optional external embeds loaded after consent; podcast audio uses `preload="none"`. | Limits pre-consent third-party work. Local video may load metadata. |

No Lighthouse Performance/Accessibility/Best Practices/SEO score, LCP, INP, CLS, or multi-device screenshot was measured. Safari automation was not permitted and headless Chromium failed to launch in the sandbox. A Vercel Preview should be measured on a small phone, tablet, laptop, and large desktop, ideally with throttled mobile network, and checked for overflow, image cropping, console warnings, and consent network traffic. Do not compare the 103 kB build figure to a Lighthouse score.
