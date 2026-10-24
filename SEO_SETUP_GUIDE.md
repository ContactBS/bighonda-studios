# Search Setup Guide

The canonical host is `https://www.bighondastudios.com`. The apex domain redirects there. Page metadata, podcast episode URLs, `robots.txt`, and `sitemap.xml` should all use the canonical host. The sitemap includes static English/French/Swedish pages, books, and feed-backed episode URLs; it refreshes hourly.

## Google Search Console

1. Add `bighondastudios.com` as a Domain property in Google Search Console. Verify ownership using the DNS TXT record Google provides. Alternatively, add the `https://www.bighondastudios.com` URL-prefix property and follow its verification instructions.
2. Submit `https://www.bighondastudios.com/sitemap.xml` under Sitemaps.
3. Use URL Inspection on `/`, `/about`, `/books`, `/podcast`, one episode page, and the French and Swedish archives. Confirm the rendered HTML, canonical URL, and indexing status. Request indexing after a substantial content change if appropriate.
4. Review Pages/Indexing and Search results reports over time. Fix genuine 404s, incorrect canonicals, blocked pages, or invalid structured data. A submitted sitemap does not guarantee indexing or ranking.

Bing Webmaster Tools is an optional second place to verify the domain and submit the same sitemap.

## AI-search access

`robots.txt` allows public pages to `OAI-SearchBot` and blocks `/admin`, `/api`, `/preview`, and `/auth`. The wildcard rule remains public, so this change did not create a separate new GPTBot training policy. Search access and model-training controls are distinct; review them deliberately before changing robots directives. Public pages contain server-rendered descriptions, real episode show notes, stable internal links, authorship, dates, canonical URLs, and accurate structured data. None of this guarantees appearance or recommendation in an AI answer.

References: [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots?rc=novicell), [Google Search Console help](https://support.google.com/webmasters/answer/9128668), [Bing Webmaster Tools](https://www.bing.com/webmasters/).
