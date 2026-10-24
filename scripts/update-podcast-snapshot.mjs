import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { XMLParser } from "fast-xml-parser";
import { convert } from "html-to-text";

const source = process.argv[2];
if (!source) throw new Error("Pass a downloaded RSS XML file path.");
const xml = await readFile(source, "utf8");
const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@_", cdataPropName: "#cdata", trimValues: true, parseTagValue: false });
const items = parser.parse(xml).rss?.channel?.item;
if (!Array.isArray(items) || !items.length) throw new Error("The RSS file has no episodes.");

const text = (value) => typeof value === "string" || typeof value === "number" ? String(value).trim() : text(value?.["#cdata"] ?? value?.["#text"] ?? "");
const url = (value) => {
  try {
    const parsed = new URL(value);
    return ["http:", "https:"].includes(parsed.protocol) ? parsed.toString() : "";
  } catch {
    return "";
  }
};
const list = (value) => value == null ? [] : Array.isArray(value) ? value : [value];

const episodes = items.map((item) => {
  const title = text(item.title || item["itunes:title"]);
  const guid = text(item.guid) || text(item.link);
  const base = title.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 70).replace(/-$/g, "") || "episode";
  const slug = `${base}-${createHash("sha256").update(guid).digest("hex").slice(0, 8)}`;
  const showNotes = convert(text(item["content:encoded"] || item.description || item["itunes:summary"]), { wordwrap: false, selectors: [{ selector: "a", options: { hideLinkHrefIfSameAsText: true } }, { selector: "img", format: "skip" }] }).replace(/\n{3,}/g, "\n\n").trim();
  const transcript = list(item["podcast:transcript"])[0] || {};
  const publishedDate = new Date(text(item.pubDate));
  const publishedAt = publishedDate.toISOString();
  const date = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Stockholm", year: "numeric", month: "2-digit", day: "2-digit" }).format(publishedDate);
  return {
    slug, guid, title, date, publishedAt,
    description: showNotes.split(/\n\s*\n/)[0] || title, showNotes,
    url: url(text(item.link)), audioUrl: url(text(item.enclosure?.["@_url"])),
    artwork: url(text(item["itunes:image"]?.["@_href"])),
    author: text(item["itunes:author"] || item.author), duration: text(item["itunes:duration"]),
    episodeNumber: text(item["itunes:episode"] || item["podcast:episode"]),
    seasonNumber: text(item["itunes:season"]), explicit: text(item["itunes:explicit"]).toLowerCase() === "yes",
    topics: [...new Set([...list(item.category).map(text), ...text(item["itunes:keywords"]).split(",").map((part) => part.trim())].filter(Boolean))],
    transcriptUrl: url(text(transcript["@_url"])), transcriptType: text(transcript["@_type"])
  };
}).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

await writeFile(new URL("../content/podcast-snapshot.json", import.meta.url), `${JSON.stringify(episodes, null, 2)}\n`);
console.log(`Saved ${episodes.length} authentic RSS episodes to content/podcast-snapshot.json`);
