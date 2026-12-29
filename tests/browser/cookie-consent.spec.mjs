import { expect, test } from "@playwright/test";

const optionalHosts = new Set(["www.youtube-nocookie.com", "open.spotify.com"]);
const youtubeFrame = 'iframe[src^="https://www.youtube-nocookie.com/embed/"]';
const spotifyFrame = 'iframe[src^="https://open.spotify.com/embed/"]';

test.beforeEach(async ({ page }) => {
  await page.route(/^https:\/\/(?:www\.youtube-nocookie\.com|open\.spotify\.com)\/embed\//, (route) =>
    route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>Test player</title>" })
  );
});

test("footer settings reopen after rejection and stay inside the viewport", async ({ page }) => {
  const optionalRequests = [];
  page.on("request", (request) => {
    if (optionalHosts.has(new URL(request.url()).hostname)) optionalRequests.push(request.url());
  });

  await page.goto("/teaching-videos");
  const dialog = page.getByRole("dialog", { name: "Cookie choices" });
  await expect(dialog).toBeVisible();
  await expect(page.locator(youtubeFrame)).toHaveCount(0);
  expect(optionalRequests).toEqual([]);

  await page.getByRole("button", { name: "Reject non-essential" }).click();
  await expect(dialog).toHaveCount(0);
  await page.getByRole("button", { name: "Cookie settings" }).click();
  await expect(dialog).toBeVisible();
  const box = await dialog.boundingBox();
  const viewport = page.viewportSize();
  expect(box).not.toBeNull();
  expect(box.y).toBeGreaterThanOrEqual(0);
  expect(box.y + box.height).toBeLessThanOrEqual(viewport.height + 1);
  await expect(page.getByRole("checkbox", { name: /Optional media embeds/ })).not.toBeChecked();
  await expect(dialog.getByRole("button", { name: "Accept all" })).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Save preferences" })).toBeVisible();
  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(dialog).toHaveCount(0);

  await page.reload();
  await expect(dialog).toHaveCount(0);
  await expect(page.locator(youtubeFrame)).toHaveCount(0);
  expect(optionalRequests).toEqual([]);
});

test("acceptance, withdrawal, and saved changes update optional video", async ({ page }) => {
  const optionalRequests = [];
  page.on("request", (request) => {
    if (optionalHosts.has(new URL(request.url()).hostname)) optionalRequests.push(request.url());
  });

  await page.goto("/teaching-videos");
  await page.getByRole("button", { name: "Accept all" }).click();
  await expect(page.locator(youtubeFrame)).toHaveCount(1);
  await expect.poll(() => optionalRequests.length).toBeGreaterThan(0);

  await page.getByRole("button", { name: "Cookie settings" }).click();
  await expect(page.getByRole("checkbox", { name: /Optional media embeds/ })).toBeChecked();
  await page.getByRole("button", { name: "Reject non-essential" }).click();
  await expect(page.locator(youtubeFrame)).toHaveCount(0);
  const requestsAfterWithdrawal = optionalRequests.length;
  await page.reload();
  await expect(page.locator(youtubeFrame)).toHaveCount(0);
  expect(optionalRequests).toHaveLength(requestsAfterWithdrawal);

  await page.getByRole("button", { name: "Cookie settings" }).click();
  await page.getByRole("checkbox", { name: /Optional media embeds/ }).check();
  await page.getByRole("button", { name: "Save preferences" }).click();
  await expect(page.locator(youtubeFrame)).toHaveCount(1);
  await page.reload();
  await expect(page.locator(youtubeFrame)).toHaveCount(1);
});

test("Spotify embed is gated and removed when consent is withdrawn", async ({ page }) => {
  const dialog = page.getByRole("dialog", { name: "Cookie choices" });
  const player = page.locator(spotifyFrame);
  await page.goto("/music-by-saul");
  // Resolve the first-visit banner before using controls underneath it on mobile.
  await expect(dialog).toBeVisible();
  await expect(player).toHaveCount(0);
  await dialog.getByRole("button", { name: "Reject non-essential" }).click();
  await expect(dialog).toHaveCount(0);
  await expect(player).toHaveCount(0);
  await page.getByRole("button", { name: "Allow embedded media" }).click();
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("checkbox", { name: /Optional media embeds/ })).not.toBeChecked();
  await expect(player).toHaveCount(0);
  await page.getByRole("button", { name: "Accept all" }).click();
  await expect(player).toHaveCount(1);
  await page.getByRole("button", { name: "Cookie settings" }).click();
  await page.getByRole("button", { name: "Reject non-essential" }).click();
  await expect(dialog).toHaveCount(0);
  await expect(player).toHaveCount(0);
  await page.reload();
  await page.getByRole("button", { name: "Cookie settings" }).click();
  await expect(dialog.getByRole("checkbox", { name: /Optional media embeds/ })).not.toBeChecked();
  await expect(player).toHaveCount(0);
});

for (const { path, settings, title, reject, close } of [
  { path: "/", settings: "Cookie settings", title: "Cookie choices", reject: "Reject non-essential", close: "Close" },
  { path: "/fr", settings: "Paramètres des cookies", title: "Choix des cookies", reject: "Refuser les cookies non essentiels", close: "Fermer" },
  { path: "/sv", settings: "Cookieinställningar", title: "Cookieval", reject: "Avvisa icke-nödvändiga", close: "Stäng" }
]) {
  test(`${settings} reopens localized preferences after rejection`, async ({ page }) => {
    await page.goto(path);
    await page.getByRole("button", { name: reject }).click();
    await page.getByRole("button", { name: settings }).click();
    const dialog = page.getByRole("dialog", { name: title });
    await expect(dialog).toBeVisible();
    await dialog.getByRole("button", { name: close }).click();
    await expect(dialog).toHaveCount(0);
  });
}
