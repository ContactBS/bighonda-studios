# GitHub Actions privacy tests

The **Network privacy** workflow runs on Ubuntu 24.04 with Node.js 22. It installs the project's locked dependencies with `npm ci`, then Playwright's Chromium, Firefox, WebKit, and their Linux dependencies. It runs `npm run lint`, `npm test`, `npm run test:privacy -- --browsers=all`, and the Playwright browser consent regressions. The privacy command builds and starts the production site locally; the workflow does not run a separate build.

No production login, Vercel credentials, newsletter signup, or payment service is needed. The job has read-only repository permission and cannot deploy or push. The report contains domains and consent states, not full URLs, cookies, headers, credentials, or request bodies.

## Start and inspect a run

1. Commit and push this workflow on `website-security-and-ux-audit`. That push starts a run automatically. A pull request targeting `main` also starts a run.
2. Open the repository on GitHub and select **Actions**. Choose **Network privacy** in the left sidebar, then select the latest run.
3. Open **Chromium, Firefox, and WebKit** to see which installation or test step passed or failed. The privacy step fails if any browser cannot launch, a required check is skipped, a page fails to load, or an unexpected external request occurs while optional media is off. Its report must say `Overall: PASS` for the job to pass.
4. On the run's **Summary** page, download **network-privacy-report** from **Artifacts**. Open `NETWORK_PRIVACY_REPORT.md` in the download to review browser-by-browser assertions, contacted domains, frame hosts, and tracking or diagnostic requests.
5. To retry a failed run, open that run and select **Re-run jobs**. The report uploads even when the privacy test step fails. If dependency installation fails before the report can be generated, the job also fails and no report can be uploaded.

The workflow declares `workflow_dispatch` for manual runs. GitHub only offers **Run workflow** after the workflow file is present on the repository's default branch. While this file exists only on the audit branch, use its automatic push run or a pull request run; do not merge merely to enable the manual button. Once it is on the default branch, open **Actions** > **Network privacy** > **Run workflow**, choose the branch, and start the run.

Browser binaries, `node_modules`, `.next`, and generated Playwright traces and reports are Git-ignored. A step sets `NETWORK_PRIVACY_REPORT_PATH` through `GITHUB_ENV` for every subsequent step. The uploaded report comes from that runner-temporary path, so an older local report in the repository cannot be mistaken for the current run's artifact. A missing report fails the job.
