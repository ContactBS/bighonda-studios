import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const episode = JSON.parse(readFileSync(new URL("../../content/podcast-snapshot.json", import.meta.url))).find((item) => item.audioUrl);

function silentWav() {
  const sampleRate = 8000;
  const samples = sampleRate * 10;
  const bytes = Buffer.alloc(44 + samples * 2);
  bytes.write("RIFF", 0);
  bytes.writeUInt32LE(bytes.length - 8, 4);
  bytes.write("WAVEfmt ", 8);
  bytes.writeUInt32LE(16, 16);
  bytes.writeUInt16LE(1, 20);
  bytes.writeUInt16LE(1, 22);
  bytes.writeUInt32LE(sampleRate, 24);
  bytes.writeUInt32LE(sampleRate * 2, 28);
  bytes.writeUInt16LE(2, 32);
  bytes.writeUInt16LE(16, 34);
  bytes.write("data", 36);
  bytes.writeUInt32LE(samples * 2, 40);
  return bytes;
}

test("podcast audio waits for consent and stops after withdrawal", async ({ page }) => {
  const audioRequests = [];
  const wav = silentWav();
  page.on("request", (request) => {
    if (new URL(request.url()).hostname === "media.transistor.fm") audioRequests.push(request.url());
  });
  await page.route(/^https:\/\/media\.transistor\.fm\//, (route) => route.fulfill({ status: 200, contentType: "audio/wav", body: wav }));

  await page.goto(`/podcast/${episode.slug}`);
  await expect(page.getByRole("heading", { level: 1, name: episode.title })).toBeVisible();
  await expect(page.getByRole("heading", { name: "About this episode" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Enable embedded media" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Listen on Transistor" })).toHaveAttribute("href", /^https:\/\/share\.transistor\.fm\//);
  await expect(page.locator("audio")).toHaveCount(0);
  expect(audioRequests).toEqual([]);

  await page.getByRole("button", { name: "Reject non-essential" }).click();
  await page.reload();
  await expect(page.locator("audio")).toHaveCount(0);
  expect(audioRequests).toEqual([]);

  await page.getByRole("button", { name: "Enable embedded media" }).click();
  await expect(page.getByRole("dialog", { name: "Cookie choices" })).toBeVisible();
  await page.getByRole("button", { name: "Accept all" }).click();
  const audio = page.locator('audio[src^="https://media.transistor.fm/"]');
  await expect(audio).toHaveCount(1);
  expect(await audio.evaluate((element) => element.paused && !element.autoplay)).toBe(true);

  await page.evaluate(() => {
    const button = document.createElement("button");
    button.id = "test-play-episode";
    button.textContent = "Play episode in test";
    button.addEventListener("click", () => { document.querySelector("audio")?.play(); });
    document.body.append(button);
  });
  const activeAudio = await audio.elementHandle();
  await page.locator("#test-play-episode").click();
  await expect.poll(() => audio.evaluate((element) => !element.paused)).toBe(true);
  await expect.poll(() => audioRequests.length).toBeGreaterThan(0);

  await page.getByRole("button", { name: "Cookie settings" }).click();
  await page.getByRole("button", { name: "Reject non-essential" }).click();
  await expect(page.locator("audio")).toHaveCount(0);
  expect(await activeAudio.evaluate((element) => element.paused && !element.hasAttribute("src"))).toBe(true);
  const requestsAfterWithdrawal = audioRequests.length;
  await page.reload();
  await expect(page.getByRole("button", { name: "Enable embedded media" })).toBeVisible();
  await expect(page.locator("audio")).toHaveCount(0);
  expect(audioRequests).toHaveLength(requestsAfterWithdrawal);

  await page.getByRole("button", { name: "Cookie settings" }).click();
  await page.getByRole("checkbox", { name: /Optional media embeds/ }).check();
  await page.getByRole("button", { name: "Save preferences" }).click();
  await expect(page.locator("audio")).toHaveCount(1);
  await page.reload();
  await expect(page.locator("audio")).toHaveCount(1);
});
