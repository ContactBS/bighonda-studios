import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { plainText } from "../lib/podcast/plain-text.mjs";
import { readLimitedText } from "../lib/podcast/read-limited-text.mjs";
import { serializeJsonLd } from "../lib/serialize-json-ld.mjs";
import nextConfig from "../next.config.mjs";

const readJson = (file) => JSON.parse(readFileSync(new URL(`../content/${file}`, import.meta.url), "utf8"));

test("RSS HTML is converted to text without active markup", () => {
  const result = plainText('<p>Faith &amp; hope</p><script>alert(1)</script><p><a href="javascript:alert(2)">Read more</a></p>');
  assert.match(result, /Faith & hope/);
  assert.match(result, /Read more/);
  assert.doesNotMatch(result, /alert|script|javascript:/);
});

test("RSS links retain only safe HTTP URLs", () => {
  assert.match(plainText('<a href="https://example.com/episode">Episode</a>'), /https:\/\/example\.com\/episode/);
  assert.doesNotMatch(plainText('<a href="data:text/html,test">Episode</a>'), /data:/);
});

test("RSS reader rejects oversized responses even without a content length", async () => {
  const response = new Response(new Uint8Array(32));
  await assert.rejects(readLimitedText(response, 16), /Response too large/);
});

test("JSON-LD cannot terminate its script element", () => {
  const result = serializeJsonLd({ title: '</script><script>alert(1)</script>' });
  assert.doesNotMatch(result, /<\/script>/i);
  assert.match(result, /\\u003c\/script>/);
  assert.deepEqual(JSON.parse(result), { title: '</script><script>alert(1)</script>' });
});

test("podcast description is exact and localized copies are present", () => {
  const podcast = readJson("podcast.json");
  assert.equal(podcast.description, "What if some of the things you've always believed about Christianity deserve a second look? Every week, Saul Loubassa examines familiar beliefs, challenges religious assumptions and explores what the Bible actually teaches about faith, relationships, purpose and everyday life. Short messages. Honest questions. A renewed mind.");
  for (const locale of ["fr", "sv"]) {
    const localized = JSON.parse(readFileSync(new URL(`../content/locales/${locale}/content.json`, import.meta.url), "utf8"));
    assert.ok(localized.podcast.description.length > 200);
    assert.match(localized.podcast.description, /Saul Loubassa/);
  }
});

test("security headers cover embedded media without wildcard scripts", async () => {
  const [{ headers }] = await nextConfig.headers();
  const csp = headers.find(({ key }) => key === "Content-Security-Policy")?.value || "";
  assert.match(csp, /frame-ancestors 'none'/);
  assert.match(csp, /media-src[^;]*res\.cloudinary\.com/);
  assert.match(csp, /frame-src[^;]*youtube-nocookie\.com/);
  assert.doesNotMatch(csp, /script-src[^;]*\*/);
  assert.ok(headers.some(({ key }) => key === "Strict-Transport-Security"));
});
