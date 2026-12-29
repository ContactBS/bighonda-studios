import { spawn } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { chromium, firefox, webkit } from "@playwright/test";
import { isVerifiedPageLoad } from "../lib/network-privacy.mjs";

const require = createRequire(import.meta.url);
const root = resolve(import.meta.dirname ?? new URL("..", import.meta.url).pathname, "..");
const reportPath = resolve(process.env.NETWORK_PRIVACY_REPORT_PATH || resolve(root, "NETWORK_PRIVACY_REPORT.md"));
const baseUrl = "http://127.0.0.1:3101";
const consentKey = "bighonda-cookie-consent";
const site = JSON.parse(readFileSync(resolve(root, "content/site.json"), "utf8"));
const podcast = JSON.parse(readFileSync(resolve(root, "content/podcast.json"), "utf8"));
const music = JSON.parse(readFileSync(resolve(root, "content/music.json"), "utf8"));
const episode = JSON.parse(readFileSync(resolve(root, "content/podcast-snapshot.json"), "utf8")).find((item) => item.slug);
const routes = [
  ["Homepage", "/", site.brandName],
  ["Podcast", "/podcast", podcast.name],
  ["Podcast episode", `/podcast/${episode.slug}`, episode.title],
  ["Teaching Videos", "/teaching-videos", "Teaching, sermons, lessons, and reflections."],
  ["Music by Saul", "/music-by-saul", music.pageTitle],
  ["Photography", "/photography", "Fine-art, editorial, and commissioned images."]
];
const browserTypes = { webkit, chromium, firefox };
const failures = [];
const passed = [];
const skipped = [];
const browserFailures = [];
const loadingFailures = [];
const requests = [];
const completed = new Set();
let server;

function category(host) {
  if (["127.0.0.1", "localhost"].includes(host)) return "Necessary local site";
  const families = [
    ["YouTube", ["youtube.com", "youtube-nocookie.com", "ytimg.com", "googlevideo.com"]],
    ["Spotify", ["spotify.com", "spotifycdn.com", "scdn.co"]],
    ["Apple Music", ["music.apple.com", "itunes.apple.com", "mzstatic.com"]],
    ["Vimeo", ["vimeo.com", "vimeocdn.com"]],
    ["Transistor", ["transistor.fm", "transistorcdn.com"]],
    ["Cloudinary", ["cloudinary.com"]],
    ["Sentry diagnostics", ["sentry.io"]],
    ["Google Analytics", ["google-analytics.com", "googletagmanager.com", "analytics.google.com"]],
    ["DoubleClick", ["doubleclick.net", "googleadservices.com"]]
  ];
  return families.find(([, domains]) => domains.some((domain) => host === domain || host.endsWith(`.${domain}`)))?.[0] ?? "Other external";
}

function purpose(item) {
  if (item.category === "Necessary local site") return "Necessary website resource";
  if (["Google Analytics", "DoubleClick", "Sentry diagnostics"].includes(item.category)) return "Tracking or diagnostics; review";
  if (["Before consent", "After rejection", "After withdrawal"].includes(item.phase)) return "Unexpected optional request";
  if (["YouTube", "Spotify", "Apple Music", "Vimeo", "Transistor", "Cloudinary"].includes(item.category)) return item.frame === "embedded" ? "Consented embed dependency" : "External media; review";
  return "Unknown external; review";
}

function record(browser, phase, route, request) {
  let url;
  try { url = new URL(request.url()); } catch { return; }
  if (!(["http:", "https:"].includes(url.protocol))) return;
  let frame = "unknown";
  let initiator = "unknown";
  try {
    const source = request.frame();
    frame = source === source.page().mainFrame() ? "main" : "embedded";
    initiator = new URL(source.url()).hostname || "unknown";
  } catch { /* Navigation requests may not have a frame URL yet. */ }
  requests.push({ browser, phase, route, host: url.hostname.toLowerCase(), category: category(url.hostname.toLowerCase()), frame, initiator, type: request.resourceType() });
}

function check(condition, message) {
  (condition ? passed : failures).push(message);
}

async function choice(page) {
  return page.evaluate((key) => {
    try {
      const value = window.localStorage.getItem(key);
      return value ? Boolean(JSON.parse(value).categories?.embeddedMedia) : null;
    } catch { return null; }
  }, consentKey);
}

async function visit(page, route, expected, browser, phase) {
  let response;
  try { response = await page.goto(`${baseUrl}${route[1]}`, { waitUntil: "domcontentloaded", timeout: 30000 }); }
  catch { loadingFailures.push(`${browser}: ${phase}: ${route[0]} navigation failed`); check(false, `${browser}: ${phase}: ${route[0]} page loaded (navigation failed)`); return; }
  const heading = await page.getByRole("main").getByRole("heading", { level: 1, name: route[2], exact: true }).waitFor({ timeout: 15000 }).then(() => true).catch(() => false);
  const footer = await page.locator("footer button").filter({ hasText: "Cookie settings" }).waitFor({ timeout: 5000 }).then(() => true).catch(() => false);
  const status = response?.status() ?? "none";
  const path = new URL(page.url()).pathname === route[1];
  const loaded = isVerifiedPageLoad({ status, pathMatches: path, hasHeading: heading, hasFooter: footer });
  check(loaded, `${browser}: ${phase}: ${route[0]} page loaded (HTTP ${status}; path ${path ? "correct" : "incorrect"}; heading ${heading ? "present" : "missing"}; footer ${footer ? "present" : "missing"})`);
  if (!loaded) {
    loadingFailures.push(`${browser}: ${phase}: ${route[0]} (HTTP ${status}; path ${path ? "correct" : "incorrect"}; heading ${heading ? "present" : "missing"})`);
    skipped.push(`${browser}: ${phase}: ${route[0]} consent and embed checks; page not verified`);
    return;
  }
  await delay(800);
  check((await choice(page)) === expected, `${browser}: ${phase}: ${route[0]} consent persisted`);
  if (route[0] === "Podcast episode") {
    const audio = page.locator('audio[src^="https://media.transistor.fm/"]');
    const audioCount = await audio.count();
    if (expected === true) {
      check(audioCount === 1, `${browser}: ${phase}: podcast audio source attached after media consent`);
      if (audioCount === 1) check(await audio.evaluate((element) => element.paused && !element.autoplay), `${browser}: ${phase}: podcast audio does not autoplay`);
    } else {
      check(audioCount === 0 && await page.locator("audio").count() === 0, `${browser}: ${phase}: podcast audio element and source absent`);
      check(await page.getByRole("button", { name: "Enable embedded media" }).isVisible(), `${browser}: ${phase}: podcast consent placeholder visible`);
    }
    check(await page.getByRole("heading", { name: "About this episode" }).isVisible(), `${browser}: ${phase}: podcast notes remain readable`);
  }
  const count = await page.locator('iframe[src^="https://www.youtube.com/"], iframe[src^="https://www.youtube-nocookie.com/"], iframe[src^="https://open.spotify.com/"]').count();
  if (expected !== true) check(count === 0, `${browser}: ${phase}: ${route[0]} optional embeds absent`);
  if (expected === true && ["Teaching Videos", "Music by Saul"].includes(route[0])) {
    check(count > 0, `${browser}: ${phase}: ${route[0]} optional embed rendered`);
    for (const frame of await page.locator('iframe[src^="https://www.youtube.com/"], iframe[src^="https://www.youtube-nocookie.com/"], iframe[src^="https://open.spotify.com/"]').all()) {
      await frame.scrollIntoViewIfNeeded();
    }
    await delay(1500);
  }
}

async function sweep(page, browser, phase, expected, state) {
  for (const route of routes) {
    state.route = route[0];
    await visit(page, route, expected, browser, phase);
  }
}

async function runBrowser(name, type) {
  let browser;
  const state = { phase: "Starting", route: "Homepage" };
  try { browser = await type.launch({ headless: true }); }
  catch { browserFailures.push(`${name}: browser could not launch (install browser binaries or run outside the restricted sandbox)`); skipped.push(`${name}: all network scenarios`); return; }
  try {
    const context = await browser.newContext();
    const page = await context.newPage();
    state.phase = "Before consent";
    context.on("request", (request) => record(name, state.phase, state.route, request));

    await sweep(page, name, state.phase, null, state);
    state.route = "Homepage";
    await page.goto(baseUrl);
    await page.getByRole("button", { name: "Reject non-essential" }).click();
    state.phase = "After rejection";
    await page.reload();
    await sweep(page, name, state.phase, false, state);

    state.route = "Homepage";
    await page.goto(baseUrl);
    await page.getByRole("button", { name: "Cookie settings" }).click();
    state.phase = "Accepted media";
    await page.getByRole("button", { name: "Accept all" }).click();
    await page.reload();
    await sweep(page, name, state.phase, true, state);

    state.route = "Music by Saul";
    await page.goto(`${baseUrl}/music-by-saul`);
    await page.getByRole("button", { name: "Cookie settings" }).click();
    await page.getByRole("button", { name: "Reject non-essential" }).click();
    state.phase = "After withdrawal";
    check(await page.locator('iframe[src^="https://open.spotify.com/"]').count() === 0, `${name}: active Spotify embed removed on withdrawal`);
    await page.reload();
    await sweep(page, name, state.phase, false, state);
    await context.close();
    completed.add(name);
  } catch {
    browserFailures.push(`${name}: browser run interrupted during ${state.phase} on ${state.route}; inspect local server and Playwright installation`);
    skipped.push(`${name}: remaining network scenarios after interruption`);
  } finally { await browser.close(); }
}

function writeReport() {
  const blocked = new Set(["Before consent", "After rejection", "After withdrawal"]);
  const unexpected = requests.filter((request) => blocked.has(request.phase) && request.category !== "Necessary local site");
  if (unexpected.length) failures.push(`${unexpected.length} external browser request(s) occurred while optional media was disabled`);
  for (const browser of completed) {
    for (const phase of blocked) {
      check(!requests.some((item) => item.browser === browser && item.phase === phase && item.host === "media.transistor.fm"), `${browser}: ${phase}: no Transistor audio requests`);
    }
    for (const [provider, route] of [["YouTube", "Teaching Videos"], ["Spotify", "Music by Saul"]]) {
      check(requests.some((item) => item.browser === browser && item.phase === "Accepted media" && item.route === route && item.category === provider && item.type === "document" && item.frame === "embedded"), `${browser}: ${provider} received an embed document request on ${route} after consent`);
    }
  }
  const overall = failures.length ? "FAIL" : browserFailures.length || skipped.length || !completed.size ? "INCOMPLETE" : "PASS";
  const grouped = new Map();
  for (const item of requests) {
    const key = [item.browser, item.phase, item.route, item.host, item.category, purpose(item), item.frame, item.initiator, item.type].join("|");
    grouped.set(key, (grouped.get(key) ?? 0) + 1);
  }
  const rows = [...grouped].map(([key, count]) => `| ${key.split("|").join(" | ")} | ${count} |`);
  const expectedMedia = [...new Set(requests.filter((item) => item.phase === "Accepted media" && ["YouTube", "Spotify", "Vimeo", "Apple Music", "Transistor", "Cloudinary"].includes(item.category)).map((item) => `- ${item.browser}: ${item.route}: ${item.host} (frame: ${item.initiator})`))];
  const providerTracking = [...new Set(requests.filter((item) => ["Google Analytics", "DoubleClick", "Sentry diagnostics"].includes(item.category)).map((item) => `- ${item.browser}: ${item.phase}: ${item.host} (frame: ${item.initiator})`))];
  const lines = [
    "# Network Privacy Report", "", `**Overall: ${overall}**`, "",
    "Local production build; fresh isolated Playwright browser contexts. Requests include subframes. Only hostnames, resource types, page labels, and consent states are retained; URLs, headers, cookies, payloads, and response bodies are never written.", "",
    "## Tests passed", ...(passed.length ? passed.map((item) => `- ${item}`) : ["- None verified."]), "",
    "## Failed assertions", ...(failures.length ? failures.map((item) => `- ${item}`) : ["- None."]), "",
    "## Browser launch and run failures", ...(browserFailures.length ? browserFailures.map((item) => `- ${item}`) : ["- None."]), "",
    "## Website loading failures", ...(loadingFailures.length ? loadingFailures.map((item) => `- ${item}`) : ["- None."]), "",
    "## Tests not run", ...(skipped.length ? skipped.map((item) => `- ${item}`) : ["- None."]), "",
    "## Domains contacted and consent state during each request", "",
    "| Browser | Consent state | Page | Domain | Provider | Purpose | Frame | Frame host | Resource | Count |",
    "| --- | --- | --- | --- | --- | --- | --- | --- | --- | ---: |",
    ...(rows.length ? rows : ["| None recorded | - | - | - | - | - | - | - | - | 0 |"]), "",
    "## Unexpected requests", ...(unexpected.length ? [...new Set(unexpected.map((item) => `- ${item.browser}: ${item.phase}: ${item.route}: ${item.host} (${item.category})`))] : [completed.size && !loadingFailures.length ? "- None observed across verified pages." : "- No privacy clearance: some pages or browser runs were not verified."]), "",
    "## Expected media requests", ...(expectedMedia.length ? expectedMedia : ["- None observed."]), "",
    "## Third-party tracking and diagnostics requiring review", ...(providerTracking.length ? providerTracking : ["- None observed."]), "",
    "## Recommended fixes", ...(unexpected.length ? ["- Investigate and consent-gate the listed external resources before deployment."] : ["- Review provider-controlled tracking and diagnostic requests after media consent; retest in every browser before merging."]), "",
    "## Remaining limitations", "- A failed or skipped browser run is not evidence that privacy controls passed.", "- Browser request events cannot observe server-side fetches, including Next image proxying or server RSS reads.", "- Playback is not clicked; the test activates lazy iframes by scrolling them into view. User-initiated podcast audio playback is outside this check.", "- Provider subresources may be blocked by local connectivity or browser policies; missing expected embed requests fail the run.", "- Requests already in flight at the moment of withdrawal may complete; the blocked-state sweep checks for subsequent requests.", ""
  ];
  writeFileSync(reportPath, lines.join("\n"));
}

async function command(args, env = process.env) {
  return new Promise((resolveExit) => {
    const child = spawn(process.execPath, args, { cwd: root, env, stdio: "inherit" });
    child.on("error", () => resolveExit(1));
    child.on("exit", (code) => resolveExit(code ?? 1));
  });
}

async function main() {
  try {
    if (await command([resolve(root, "scripts/build.mjs")]) !== 0) {
      browserFailures.push("Local production build failed; browser tests were not run");
      return;
    }
    passed.push("Local production build completed");
    try { await fetch(baseUrl, { signal: AbortSignal.timeout(1000) }); browserFailures.push("Port 3101 is already occupied; browser tests were not run"); return; } catch { /* Port is available. */ }
    server = spawn(process.execPath, [require.resolve("next/dist/bin/next"), "start", "--hostname", "127.0.0.1", "--port", "3101"], { cwd: root, env: process.env, stdio: "ignore" });
    server.on("error", () => { browserFailures.push("Local production server could not launch"); });
    let ready = false;
    for (let attempt = 0; attempt < 120; attempt++) {
      if (server.exitCode !== null) break;
      try { const response = await fetch(baseUrl); if (response.ok) { ready = true; break; } } catch { /* Starting. */ }
      await delay(250);
    }
    if (!ready) { browserFailures.push("Local production server did not start; browser tests were not run"); return; }
    const all = process.argv.includes("--browsers=all");
    for (const [name, type] of Object.entries(browserTypes)) {
      if (name !== "webkit" && !all) continue;
      if (!existsSync(type.executablePath())) {
        skipped.push(`${name}: browser binary not installed`);
        if (name === "webkit") browserFailures.push("webkit: required browser binary not installed");
        continue;
      }
      await runBrowser(name, type);
    }
  } catch {
    browserFailures.push("Verification interrupted; browser results are incomplete");
  } finally {
    if (server && server.exitCode === null) {
      server.kill("SIGTERM");
      await Promise.race([new Promise((resolveExit) => server.once("exit", resolveExit)), delay(3000)]);
    }
    writeReport();
    console.log(`Network privacy report: ${reportPath}`);
    process.exitCode = failures.length || browserFailures.length || skipped.length || !completed.size ? 1 : 0;
  }
}

await main();
