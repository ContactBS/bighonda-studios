# Cookie Consent Regression Checks

Run from the repository root on a Mac with Node.js and npm:

```bash
npm ci --cache /private/tmp/bighonda-npm-cache
PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers npx playwright install chromium firefox webkit
npm run test:browser
```

`test:browser` builds the production site, starts it locally on port 3100, and tests Chromium, Firefox, WebKit, and mobile WebKit. It covers the footer settings button, translated labels, viewport placement, consent persistence, acceptance, rejection, withdrawal, and YouTube/Spotify embed gating. The tests intercept the external player document requests, so they do not depend on either provider being online. Browser binaries, traces, and test reports are Git-ignored.

The supplied Vercel Preview is protected by Vercel SSO and does not contain these local changes. A new Preview deployment is required to test the fix on Vercel; its URL may differ from the supplied URL. For a final Safari check, open that new Preview in Safari, reject optional media, then use the footer settings button to accept and withdraw consent. Confirm the player disappears after withdrawal and remains blocked after a refresh.
