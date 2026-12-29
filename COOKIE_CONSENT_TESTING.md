# Cookie Consent Regression Checks

Run from the repository root on a Mac with Node.js and npm:

```bash
npm ci --cache /private/tmp/bighonda-npm-cache
PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers npx playwright install chromium firefox webkit
npm run test:browser
```

`test:browser` builds the production site, starts it locally on port 3100, and tests Chromium, Firefox, WebKit, and mobile WebKit. It covers the footer settings button, translated labels, viewport placement, consent persistence, acceptance, rejection, withdrawal, YouTube/Spotify embed gating, and podcast audio gating. The audio test supplies a controlled playable response to verify user-triggered playback and withdrawal without depending on Transistor uptime. Browser binaries, traces, and test reports are Git-ignored.

The supplied Vercel Preview is protected by Vercel SSO and does not contain these local changes. A new Preview deployment is required to test the fix on Vercel; its URL may differ from the supplied URL. For a final Safari check, open that new Preview in Safari, reject optional media, then use the footer settings button to accept and withdraw consent. Confirm the player disappears after withdrawal and remains blocked after a refresh.

## Real network privacy check

Run these commands in Mac Terminal, outside Codex's restricted sandbox. Google Chrome is not required: Playwright installs its own WebKit browser. The command builds the site and starts a local production server on port 3101.

```bash
cd ~/Developer/bighonda-studios
npm ci --cache /private/tmp/bighonda-npm-cache
PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers npx playwright install webkit
npm run test:privacy
```

For all three browser engines, install their Playwright binaries and run:

```bash
PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers npx playwright install chromium firefox
npm run test:privacy -- --browsers=all
```

Read `NETWORK_PRIVACY_REPORT.md` after the run. This check makes real provider requests (no intercepts), uses a fresh browser context, and records hostnames and request categories, never full URLs, headers, cookies, or response bodies. It checks all six requested routes before consent, after rejection, after acceptance, and after withdrawal. On the episode route it checks that no audio element or Transistor request appears in blocked states and that the paused player appears after consent. It scrolls optional players into view after acceptance but does not press Play on podcast audio; playback is covered by the separate browser regression. A failed or unrun browser check must not be treated as a pass.

The report now has an overall PASS, FAIL, or INCOMPLETE result. A repeated static page may return HTTP 304; the runner accepts it only when the expected route, page-specific heading, and footer render. Page-load failures make the run FAIL and prevent its consent checks from being counted as passes. The report also separates browser failures, unexpected pre-consent requests, consented media requests, and provider-controlled tracking or diagnostics. The original WebKit report predates the privacy-enhanced YouTube embed change, so run the command again before drawing conclusions about DoubleClick traffic.
