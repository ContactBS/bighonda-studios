# Network Privacy Report

**Overall: INCOMPLETE**

Local production build; fresh isolated Playwright browser contexts. Requests include subframes. Only hostnames, resource types, page labels, and consent states are retained; URLs, headers, cookies, payloads, and response bodies are never written.

## Tests passed
- Local production build completed
- webkit: Before consent: Homepage page loaded (HTTP 200; path correct; heading present; footer present)
- webkit: Before consent: Homepage consent persisted
- webkit: Before consent: Homepage optional embeds absent
- webkit: Before consent: Podcast page loaded (HTTP 200; path correct; heading present; footer present)
- webkit: Before consent: Podcast consent persisted
- webkit: Before consent: Podcast optional embeds absent
- webkit: Before consent: Podcast episode page loaded (HTTP 200; path correct; heading present; footer present)
- webkit: Before consent: Podcast episode consent persisted
- webkit: Before consent: Podcast episode optional embeds absent
- webkit: Before consent: Teaching Videos page loaded (HTTP 200; path correct; heading present; footer present)
- webkit: Before consent: Teaching Videos consent persisted
- webkit: Before consent: Teaching Videos optional embeds absent
- webkit: Before consent: Music by Saul page loaded (HTTP 200; path correct; heading present; footer present)
- webkit: Before consent: Music by Saul consent persisted
- webkit: Before consent: Music by Saul optional embeds absent
- webkit: Before consent: Photography page loaded (HTTP 200; path correct; heading present; footer present)
- webkit: Before consent: Photography consent persisted
- webkit: Before consent: Photography optional embeds absent
- webkit: After rejection: Homepage page loaded (HTTP 200; path correct; heading present; footer present)
- webkit: After rejection: Homepage consent persisted
- webkit: After rejection: Homepage optional embeds absent
- webkit: After rejection: Podcast page loaded (HTTP 200; path correct; heading present; footer present)
- webkit: After rejection: Podcast consent persisted
- webkit: After rejection: Podcast optional embeds absent
- webkit: After rejection: Podcast episode page loaded (HTTP 200; path correct; heading present; footer present)
- webkit: After rejection: Podcast episode consent persisted
- webkit: After rejection: Podcast episode optional embeds absent
- webkit: After rejection: Teaching Videos page loaded (HTTP 304; path correct; heading present; footer present)
- webkit: After rejection: Teaching Videos consent persisted
- webkit: After rejection: Teaching Videos optional embeds absent
- webkit: After rejection: Music by Saul page loaded (HTTP 304; path correct; heading present; footer present)
- webkit: After rejection: Music by Saul consent persisted
- webkit: After rejection: Music by Saul optional embeds absent
- webkit: After rejection: Photography page loaded (HTTP 304; path correct; heading present; footer present)
- webkit: After rejection: Photography consent persisted
- webkit: After rejection: Photography optional embeds absent
- webkit: Accepted media: Homepage page loaded (HTTP 200; path correct; heading present; footer present)
- webkit: Accepted media: Homepage consent persisted
- webkit: Accepted media: Podcast page loaded (HTTP 200; path correct; heading present; footer present)
- webkit: Accepted media: Podcast consent persisted
- webkit: Accepted media: Podcast episode page loaded (HTTP 200; path correct; heading present; footer present)
- webkit: Accepted media: Podcast episode consent persisted
- webkit: Accepted media: Teaching Videos page loaded (HTTP 304; path correct; heading present; footer present)
- webkit: Accepted media: Teaching Videos consent persisted
- webkit: Accepted media: Teaching Videos optional embed rendered
- webkit: Accepted media: Music by Saul page loaded (HTTP 304; path correct; heading present; footer present)
- webkit: Accepted media: Music by Saul consent persisted
- webkit: Accepted media: Music by Saul optional embed rendered
- webkit: Accepted media: Photography page loaded (HTTP 304; path correct; heading present; footer present)
- webkit: Accepted media: Photography consent persisted
- webkit: active Spotify embed removed on withdrawal
- webkit: After withdrawal: Homepage page loaded (HTTP 200; path correct; heading present; footer present)
- webkit: After withdrawal: Homepage consent persisted
- webkit: After withdrawal: Homepage optional embeds absent
- webkit: After withdrawal: Podcast page loaded (HTTP 200; path correct; heading present; footer present)
- webkit: After withdrawal: Podcast consent persisted
- webkit: After withdrawal: Podcast optional embeds absent
- webkit: After withdrawal: Podcast episode page loaded (HTTP 200; path correct; heading present; footer present)
- webkit: After withdrawal: Podcast episode consent persisted
- webkit: After withdrawal: Podcast episode optional embeds absent
- webkit: After withdrawal: Teaching Videos page loaded (HTTP 304; path correct; heading present; footer present)
- webkit: After withdrawal: Teaching Videos consent persisted
- webkit: After withdrawal: Teaching Videos optional embeds absent
- webkit: After withdrawal: Music by Saul page loaded (HTTP 304; path correct; heading present; footer present)
- webkit: After withdrawal: Music by Saul consent persisted
- webkit: After withdrawal: Music by Saul optional embeds absent
- webkit: After withdrawal: Photography page loaded (HTTP 304; path correct; heading present; footer present)
- webkit: After withdrawal: Photography consent persisted
- webkit: After withdrawal: Photography optional embeds absent
- chromium: Before consent: Homepage page loaded (HTTP 200; path correct; heading present; footer present)
- chromium: Before consent: Homepage consent persisted
- chromium: Before consent: Homepage optional embeds absent
- chromium: Before consent: Podcast page loaded (HTTP 200; path correct; heading present; footer present)
- chromium: Before consent: Podcast consent persisted
- chromium: Before consent: Podcast optional embeds absent
- chromium: Before consent: Podcast episode page loaded (HTTP 200; path correct; heading present; footer present)
- chromium: Before consent: Podcast episode consent persisted
- chromium: Before consent: Podcast episode optional embeds absent
- chromium: Before consent: Teaching Videos page loaded (HTTP 200; path correct; heading present; footer present)
- chromium: Before consent: Teaching Videos consent persisted
- chromium: Before consent: Teaching Videos optional embeds absent
- chromium: Before consent: Music by Saul page loaded (HTTP 200; path correct; heading present; footer present)
- chromium: Before consent: Music by Saul consent persisted
- chromium: Before consent: Music by Saul optional embeds absent
- chromium: Before consent: Photography page loaded (HTTP 200; path correct; heading present; footer present)
- chromium: Before consent: Photography consent persisted
- chromium: Before consent: Photography optional embeds absent
- chromium: After rejection: Homepage page loaded (HTTP 200; path correct; heading present; footer present)
- chromium: After rejection: Homepage consent persisted
- chromium: After rejection: Homepage optional embeds absent
- chromium: After rejection: Podcast page loaded (HTTP 200; path correct; heading present; footer present)
- chromium: After rejection: Podcast consent persisted
- chromium: After rejection: Podcast optional embeds absent
- chromium: After rejection: Podcast episode page loaded (HTTP 200; path correct; heading present; footer present)
- chromium: After rejection: Podcast episode consent persisted
- chromium: After rejection: Podcast episode optional embeds absent
- chromium: After rejection: Teaching Videos page loaded (HTTP 200; path correct; heading present; footer present)
- chromium: After rejection: Teaching Videos consent persisted
- chromium: After rejection: Teaching Videos optional embeds absent
- chromium: After rejection: Music by Saul page loaded (HTTP 200; path correct; heading present; footer present)
- chromium: After rejection: Music by Saul consent persisted
- chromium: After rejection: Music by Saul optional embeds absent
- chromium: After rejection: Photography page loaded (HTTP 200; path correct; heading present; footer present)
- chromium: After rejection: Photography consent persisted
- chromium: After rejection: Photography optional embeds absent
- chromium: Accepted media: Homepage page loaded (HTTP 200; path correct; heading present; footer present)
- chromium: Accepted media: Homepage consent persisted
- chromium: Accepted media: Podcast page loaded (HTTP 200; path correct; heading present; footer present)
- chromium: Accepted media: Podcast consent persisted
- chromium: Accepted media: Podcast episode page loaded (HTTP 200; path correct; heading present; footer present)
- chromium: Accepted media: Podcast episode consent persisted
- chromium: Accepted media: Teaching Videos page loaded (HTTP 200; path correct; heading present; footer present)
- chromium: Accepted media: Teaching Videos consent persisted
- chromium: Accepted media: Teaching Videos optional embed rendered
- chromium: Accepted media: Music by Saul page loaded (HTTP 200; path correct; heading present; footer present)
- chromium: Accepted media: Music by Saul consent persisted
- chromium: Accepted media: Music by Saul optional embed rendered
- chromium: Accepted media: Photography page loaded (HTTP 200; path correct; heading present; footer present)
- chromium: Accepted media: Photography consent persisted
- chromium: active Spotify embed removed on withdrawal
- chromium: After withdrawal: Homepage page loaded (HTTP 200; path correct; heading present; footer present)
- chromium: After withdrawal: Homepage consent persisted
- chromium: After withdrawal: Homepage optional embeds absent
- chromium: After withdrawal: Podcast page loaded (HTTP 200; path correct; heading present; footer present)
- chromium: After withdrawal: Podcast consent persisted
- chromium: After withdrawal: Podcast optional embeds absent
- chromium: After withdrawal: Podcast episode page loaded (HTTP 200; path correct; heading present; footer present)
- chromium: After withdrawal: Podcast episode consent persisted
- chromium: After withdrawal: Podcast episode optional embeds absent
- chromium: After withdrawal: Teaching Videos page loaded (HTTP 200; path correct; heading present; footer present)
- chromium: After withdrawal: Teaching Videos consent persisted
- chromium: After withdrawal: Teaching Videos optional embeds absent
- chromium: After withdrawal: Music by Saul page loaded (HTTP 200; path correct; heading present; footer present)
- chromium: After withdrawal: Music by Saul consent persisted
- chromium: After withdrawal: Music by Saul optional embeds absent
- chromium: After withdrawal: Photography page loaded (HTTP 200; path correct; heading present; footer present)
- chromium: After withdrawal: Photography consent persisted
- chromium: After withdrawal: Photography optional embeds absent
- webkit: YouTube received an embed document request on Teaching Videos after consent
- webkit: Spotify received an embed document request on Music by Saul after consent
- chromium: YouTube received an embed document request on Teaching Videos after consent
- chromium: Spotify received an embed document request on Music by Saul after consent

## Failed assertions
- None.

## Browser launch and run failures
- firefox: browser could not launch (install browser binaries or run outside the restricted sandbox)

## Website loading failures
- None.

## Tests not run
- firefox: all network scenarios

## Domains contacted and consent state during each request

| Browser | Consent state | Page | Domain | Provider | Purpose | Frame | Frame host | Resource | Count |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | ---: |
| webkit | Before consent | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | unknown | document | 1 |
| webkit | Before consent | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 7 |
| webkit | Before consent | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 2 |
| webkit | Before consent | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 40 |
| webkit | Before consent | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 20 |
| webkit | Before consent | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| webkit | Before consent | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 1 |
| webkit | Before consent | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| webkit | Before consent | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 20 |
| webkit | Before consent | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| webkit | Before consent | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| webkit | Before consent | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| webkit | Before consent | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 22 |
| webkit | Before consent | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 1 |
| webkit | Before consent | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 11 |
| webkit | Before consent | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| webkit | Before consent | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| webkit | Before consent | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 21 |
| webkit | Before consent | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| webkit | Before consent | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| webkit | Before consent | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| webkit | Before consent | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 21 |
| webkit | Before consent | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| webkit | Before consent | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| webkit | Before consent | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| webkit | Before consent | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 21 |
| webkit | Before consent | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 6 |
| webkit | Before consent | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| webkit | Before consent | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| webkit | After rejection | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 3 |
| webkit | After rejection | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 15 |
| webkit | After rejection | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 3 |
| webkit | After rejection | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 51 |
| webkit | After rejection | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 25 |
| webkit | After rejection | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| webkit | After rejection | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 1 |
| webkit | After rejection | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| webkit | After rejection | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 20 |
| webkit | After rejection | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| webkit | After rejection | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| webkit | After rejection | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| webkit | After rejection | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 22 |
| webkit | After rejection | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 1 |
| webkit | After rejection | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 11 |
| webkit | After rejection | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| webkit | After rejection | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| webkit | After rejection | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 21 |
| webkit | After rejection | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| webkit | After rejection | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| webkit | After rejection | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| webkit | After rejection | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 21 |
| webkit | After rejection | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| webkit | After rejection | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| webkit | After rejection | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| webkit | After rejection | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 21 |
| webkit | After rejection | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 6 |
| webkit | After rejection | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| webkit | Accepted media | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 34 |
| webkit | Accepted media | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 11 |
| webkit | Accepted media | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 2 |
| webkit | Accepted media | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 10 |
| webkit | Accepted media | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 2 |
| webkit | Accepted media | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| webkit | Accepted media | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 1 |
| webkit | Accepted media | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| webkit | Accepted media | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 20 |
| webkit | Accepted media | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| webkit | Accepted media | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| webkit | Accepted media | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| webkit | Accepted media | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 22 |
| webkit | Accepted media | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 1 |
| webkit | Accepted media | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 11 |
| webkit | Accepted media | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| webkit | Accepted media | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| webkit | Accepted media | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 21 |
| webkit | Accepted media | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| webkit | Accepted media | Teaching Videos | www.youtube-nocookie.com | YouTube | Consented embed dependency | embedded | unknown | document | 1 |
| webkit | Accepted media | Teaching Videos | www.youtube-nocookie.com | YouTube | Consented embed dependency | embedded | www.youtube-nocookie.com | stylesheet | 2 |
| webkit | Accepted media | Teaching Videos | www.youtube-nocookie.com | YouTube | Consented embed dependency | embedded | www.youtube-nocookie.com | script | 3 |
| webkit | Accepted media | Teaching Videos | fonts.gstatic.com | Other external | Unknown external; review | embedded | www.youtube-nocookie.com | font | 1 |
| webkit | Accepted media | Teaching Videos | www.google.com | Other external | Unknown external; review | embedded | www.youtube-nocookie.com | script | 1 |
| webkit | Accepted media | Teaching Videos | i.ytimg.com | YouTube | Consented embed dependency | embedded | www.youtube-nocookie.com | image | 1 |
| webkit | Accepted media | Teaching Videos | yt3.ggpht.com | Other external | Unknown external; review | embedded | www.youtube-nocookie.com | image | 1 |
| webkit | Accepted media | Teaching Videos | www.gstatic.com | Other external | Unknown external; review | embedded | www.youtube-nocookie.com | fetch | 1 |
| webkit | Accepted media | Teaching Videos | www.youtube-nocookie.com | YouTube | Consented embed dependency | embedded | www.youtube-nocookie.com | image | 1 |
| webkit | Accepted media | Teaching Videos | jnn-pa.googleapis.com | Other external | Unknown external; review | embedded | www.youtube-nocookie.com | xhr | 1 |
| webkit | Accepted media | Music by Saul | www.youtube-nocookie.com | YouTube | Consented embed dependency | embedded | www.youtube-nocookie.com | xhr | 3 |
| webkit | Accepted media | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 2 |
| webkit | Accepted media | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 2 |
| webkit | Accepted media | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 45 |
| webkit | Accepted media | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 26 |
| webkit | Accepted media | Music by Saul | open.spotify.com | Spotify | Consented embed dependency | embedded | unknown | document | 2 |
| webkit | Accepted media | Music by Saul | embed-cdn.spotifycdn.com | Spotify | Consented embed dependency | embedded | open.spotify.com | stylesheet | 3 |
| webkit | Accepted media | Music by Saul | embed-cdn.spotifycdn.com | Spotify | Consented embed dependency | embedded | open.spotify.com | script | 17 |
| webkit | Accepted media | Music by Saul | image-cdn-ak.spotifycdn.com | Spotify | Consented embed dependency | embedded | open.spotify.com | image | 1 |
| webkit | Accepted media | Music by Saul | encore.scdn.co | Spotify | Consented embed dependency | embedded | open.spotify.com | font | 2 |
| webkit | Accepted media | Music by Saul | o22381.ingest.us.sentry.io | Sentry diagnostics | Tracking or diagnostics; review | embedded | open.spotify.com | fetch | 3 |
| webkit | Accepted media | Music by Saul | apresolve.spotify.com | Spotify | Consented embed dependency | embedded | open.spotify.com | xhr | 1 |
| webkit | Accepted media | Music by Saul | gew4-spclient.spotify.com | Spotify | Consented embed dependency | embedded | open.spotify.com | fetch | 2 |
| webkit | Accepted media | Music by Saul | spclient.wg.spotify.com | Spotify | Consented embed dependency | embedded | open.spotify.com | fetch | 1 |
| webkit | Accepted media | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 5 |
| webkit | Accepted media | Photography | gew4-spclient.spotify.com | Spotify | Consented embed dependency | embedded | open.spotify.com | xhr | 2 |
| webkit | Accepted media | Photography | gew4-spclient.spotify.com | Spotify | Consented embed dependency | embedded | open.spotify.com | beacon | 1 |
| webkit | Accepted media | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| webkit | Accepted media | Photography | o22381.ingest.us.sentry.io | Sentry diagnostics | Tracking or diagnostics; review | embedded | open.spotify.com | fetch | 1 |
| webkit | Accepted media | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| webkit | Accepted media | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 21 |
| webkit | Accepted media | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 6 |
| webkit | Accepted media | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| webkit | After withdrawal | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 2 |
| webkit | After withdrawal | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 2 |
| webkit | After withdrawal | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 32 |
| webkit | After withdrawal | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 6 |
| webkit | After withdrawal | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| webkit | After withdrawal | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 5 |
| webkit | After withdrawal | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| webkit | After withdrawal | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 20 |
| webkit | After withdrawal | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| webkit | After withdrawal | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| webkit | After withdrawal | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 1 |
| webkit | After withdrawal | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| webkit | After withdrawal | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 20 |
| webkit | After withdrawal | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| webkit | After withdrawal | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| webkit | After withdrawal | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| webkit | After withdrawal | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 22 |
| webkit | After withdrawal | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 1 |
| webkit | After withdrawal | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 11 |
| webkit | After withdrawal | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| webkit | After withdrawal | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| webkit | After withdrawal | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 21 |
| webkit | After withdrawal | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| webkit | After withdrawal | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| webkit | After withdrawal | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| webkit | After withdrawal | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| webkit | After withdrawal | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 21 |
| webkit | After withdrawal | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 6 |
| webkit | After withdrawal | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| chromium | Before consent | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | unknown | document | 1 |
| chromium | Before consent | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 10 |
| chromium | Before consent | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 2 |
| chromium | Before consent | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 40 |
| chromium | Before consent | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 20 |
| chromium | Before consent | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| chromium | Before consent | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 1 |
| chromium | Before consent | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| chromium | Before consent | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 20 |
| chromium | Before consent | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| chromium | Before consent | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| chromium | Before consent | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| chromium | Before consent | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 22 |
| chromium | Before consent | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 1 |
| chromium | Before consent | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 11 |
| chromium | Before consent | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| chromium | Before consent | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| chromium | Before consent | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 21 |
| chromium | Before consent | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| chromium | Before consent | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| chromium | Before consent | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| chromium | Before consent | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 20 |
| chromium | Before consent | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 5 |
| chromium | Before consent | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| chromium | Before consent | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| chromium | Before consent | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| chromium | Before consent | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 20 |
| chromium | Before consent | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 9 |
| chromium | Before consent | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| chromium | Before consent | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| chromium | Before consent | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | other | 3 |
| chromium | After rejection | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 3 |
| chromium | After rejection | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 18 |
| chromium | After rejection | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 3 |
| chromium | After rejection | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 49 |
| chromium | After rejection | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 20 |
| chromium | After rejection | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | other | 6 |
| chromium | After rejection | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| chromium | After rejection | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 1 |
| chromium | After rejection | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| chromium | After rejection | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 19 |
| chromium | After rejection | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| chromium | After rejection | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | other | 3 |
| chromium | After rejection | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| chromium | After rejection | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| chromium | After rejection | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 20 |
| chromium | After rejection | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 1 |
| chromium | After rejection | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 11 |
| chromium | After rejection | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | other | 4 |
| chromium | After rejection | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| chromium | After rejection | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| chromium | After rejection | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 19 |
| chromium | After rejection | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| chromium | After rejection | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | other | 4 |
| chromium | After rejection | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| chromium | After rejection | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| chromium | After rejection | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 19 |
| chromium | After rejection | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 5 |
| chromium | After rejection | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| chromium | After rejection | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | other | 4 |
| chromium | After rejection | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| chromium | After rejection | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| chromium | After rejection | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 19 |
| chromium | After rejection | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 9 |
| chromium | After rejection | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| chromium | After rejection | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | other | 4 |
| chromium | Accepted media | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 16 |
| chromium | Accepted media | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 34 |
| chromium | Accepted media | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 2 |
| chromium | Accepted media | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 12 |
| chromium | Accepted media | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 2 |
| chromium | Accepted media | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | other | 3 |
| chromium | Accepted media | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| chromium | Accepted media | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 1 |
| chromium | Accepted media | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| chromium | Accepted media | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 19 |
| chromium | Accepted media | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| chromium | Accepted media | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | other | 3 |
| chromium | Accepted media | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| chromium | Accepted media | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| chromium | Accepted media | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 20 |
| chromium | Accepted media | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 1 |
| chromium | Accepted media | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 11 |
| chromium | Accepted media | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | other | 4 |
| chromium | Accepted media | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| chromium | Accepted media | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| chromium | Accepted media | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 19 |
| chromium | Accepted media | Teaching Videos | www.youtube-nocookie.com | YouTube | Consented embed dependency | embedded | unknown | document | 1 |
| chromium | Accepted media | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| chromium | Accepted media | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | other | 4 |
| chromium | Accepted media | Teaching Videos | www.youtube-nocookie.com | YouTube | Consented embed dependency | embedded | www.youtube-nocookie.com | stylesheet | 2 |
| chromium | Accepted media | Teaching Videos | fonts.gstatic.com | Other external | Unknown external; review | embedded | www.youtube-nocookie.com | font | 1 |
| chromium | Accepted media | Teaching Videos | www.youtube-nocookie.com | YouTube | Consented embed dependency | embedded | www.youtube-nocookie.com | script | 3 |
| chromium | Accepted media | Teaching Videos | www.google.com | Other external | Unknown external; review | embedded | www.youtube-nocookie.com | script | 1 |
| chromium | Accepted media | Teaching Videos | i.ytimg.com | YouTube | Consented embed dependency | embedded | www.youtube-nocookie.com | image | 1 |
| chromium | Accepted media | Teaching Videos | yt3.ggpht.com | Other external | Unknown external; review | embedded | www.youtube-nocookie.com | image | 1 |
| chromium | Accepted media | Teaching Videos | www.gstatic.com | Other external | Unknown external; review | embedded | www.youtube-nocookie.com | fetch | 1 |
| chromium | Accepted media | Teaching Videos | www.youtube-nocookie.com | YouTube | Consented embed dependency | embedded | www.youtube-nocookie.com | image | 1 |
| chromium | Accepted media | Teaching Videos | jnn-pa.googleapis.com | Other external | Unknown external; review | embedded | www.youtube-nocookie.com | xhr | 1 |
| chromium | Accepted media | Teaching Videos | www.youtube-nocookie.com | YouTube | Consented embed dependency | embedded | www.youtube-nocookie.com | fetch | 1 |
| chromium | Accepted media | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 2 |
| chromium | Accepted media | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 2 |
| chromium | Accepted media | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 40 |
| chromium | Accepted media | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 10 |
| chromium | Accepted media | Music by Saul | open.spotify.com | Spotify | Consented embed dependency | embedded | unknown | document | 2 |
| chromium | Accepted media | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 26 |
| chromium | Accepted media | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | other | 8 |
| chromium | Accepted media | Music by Saul | embed-cdn.spotifycdn.com | Spotify | Consented embed dependency | embedded | open.spotify.com | stylesheet | 3 |
| chromium | Accepted media | Music by Saul | embed-cdn.spotifycdn.com | Spotify | Consented embed dependency | embedded | open.spotify.com | script | 17 |
| chromium | Accepted media | Music by Saul | image-cdn-fa.spotifycdn.com | Spotify | Consented embed dependency | embedded | open.spotify.com | image | 1 |
| chromium | Accepted media | Music by Saul | encore.scdn.co | Spotify | Consented embed dependency | embedded | open.spotify.com | font | 2 |
| chromium | Accepted media | Music by Saul | o22381.ingest.us.sentry.io | Sentry diagnostics | Tracking or diagnostics; review | embedded | open.spotify.com | fetch | 3 |
| chromium | Accepted media | Music by Saul | apresolve.spotify.com | Spotify | Consented embed dependency | embedded | open.spotify.com | xhr | 1 |
| chromium | Accepted media | Music by Saul | apresolve.spotify.com | Spotify | Consented embed dependency | embedded | open.spotify.com | fetch | 1 |
| chromium | Accepted media | Music by Saul | gew4-spclient.spotify.com | Spotify | Consented embed dependency | embedded | open.spotify.com | fetch | 3 |
| chromium | Accepted media | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| chromium | Accepted media | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| chromium | Accepted media | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 20 |
| chromium | Accepted media | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 9 |
| chromium | Accepted media | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| chromium | Accepted media | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | other | 4 |
| chromium | After withdrawal | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 2 |
| chromium | After withdrawal | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 2 |
| chromium | After withdrawal | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 31 |
| chromium | After withdrawal | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 10 |
| chromium | After withdrawal | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| chromium | After withdrawal | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 6 |
| chromium | After withdrawal | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| chromium | After withdrawal | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 19 |
| chromium | After withdrawal | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| chromium | After withdrawal | Homepage | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | other | 3 |
| chromium | After withdrawal | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| chromium | After withdrawal | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 1 |
| chromium | After withdrawal | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| chromium | After withdrawal | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 19 |
| chromium | After withdrawal | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| chromium | After withdrawal | Podcast | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | other | 3 |
| chromium | After withdrawal | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| chromium | After withdrawal | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| chromium | After withdrawal | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 20 |
| chromium | After withdrawal | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 1 |
| chromium | After withdrawal | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 11 |
| chromium | After withdrawal | Podcast episode | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | other | 4 |
| chromium | After withdrawal | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| chromium | After withdrawal | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| chromium | After withdrawal | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 19 |
| chromium | After withdrawal | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| chromium | After withdrawal | Teaching Videos | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | other | 4 |
| chromium | After withdrawal | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| chromium | After withdrawal | Music by Saul | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | other | 4 |
| chromium | After withdrawal | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | document | 1 |
| chromium | After withdrawal | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | stylesheet | 1 |
| chromium | After withdrawal | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | script | 19 |
| chromium | After withdrawal | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | image | 9 |
| chromium | After withdrawal | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | fetch | 10 |
| chromium | After withdrawal | Photography | 127.0.0.1 | Necessary local site | Necessary website resource | main | 127.0.0.1 | other | 4 |

## Unexpected requests
- None observed across verified pages.

## Expected media requests
- webkit: Teaching Videos: www.youtube-nocookie.com (frame: unknown)
- webkit: Teaching Videos: www.youtube-nocookie.com (frame: www.youtube-nocookie.com)
- webkit: Teaching Videos: i.ytimg.com (frame: www.youtube-nocookie.com)
- webkit: Music by Saul: www.youtube-nocookie.com (frame: www.youtube-nocookie.com)
- webkit: Music by Saul: open.spotify.com (frame: unknown)
- webkit: Music by Saul: embed-cdn.spotifycdn.com (frame: open.spotify.com)
- webkit: Music by Saul: image-cdn-ak.spotifycdn.com (frame: open.spotify.com)
- webkit: Music by Saul: encore.scdn.co (frame: open.spotify.com)
- webkit: Music by Saul: apresolve.spotify.com (frame: open.spotify.com)
- webkit: Music by Saul: gew4-spclient.spotify.com (frame: open.spotify.com)
- webkit: Music by Saul: spclient.wg.spotify.com (frame: open.spotify.com)
- webkit: Photography: gew4-spclient.spotify.com (frame: open.spotify.com)
- chromium: Teaching Videos: www.youtube-nocookie.com (frame: unknown)
- chromium: Teaching Videos: www.youtube-nocookie.com (frame: www.youtube-nocookie.com)
- chromium: Teaching Videos: i.ytimg.com (frame: www.youtube-nocookie.com)
- chromium: Music by Saul: open.spotify.com (frame: unknown)
- chromium: Music by Saul: embed-cdn.spotifycdn.com (frame: open.spotify.com)
- chromium: Music by Saul: image-cdn-fa.spotifycdn.com (frame: open.spotify.com)
- chromium: Music by Saul: encore.scdn.co (frame: open.spotify.com)
- chromium: Music by Saul: apresolve.spotify.com (frame: open.spotify.com)
- chromium: Music by Saul: gew4-spclient.spotify.com (frame: open.spotify.com)

## Third-party tracking and diagnostics requiring review
- webkit: Accepted media: o22381.ingest.us.sentry.io (frame: open.spotify.com)
- chromium: Accepted media: o22381.ingest.us.sentry.io (frame: open.spotify.com)

## Recommended fixes
- Review provider-controlled tracking and diagnostic requests after media consent; retest in every browser before merging.

## Remaining limitations
- A failed or skipped browser run is not evidence that privacy controls passed.
- Browser request events cannot observe server-side fetches, including Next image proxying or server RSS reads.
- Playback is not clicked; the test activates lazy iframes by scrolling them into view. User-initiated podcast audio playback is outside this check.
- Provider subresources may be blocked by local connectivity or browser policies; missing expected embed requests fail the run.
- Requests already in flight at the moment of withdrawal may complete; the blocked-state sweep checks for subsequent requests.
