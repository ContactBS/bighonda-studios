import "server-only";

import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { XMLParser } from "fast-xml-parser";
import { plainText } from "@/lib/podcast/plain-text.mjs";
import { readLimitedText } from "@/lib/podcast/read-limited-text.mjs";
import snapshot from "@/content/podcast-snapshot.json";
import type { Episode } from "@/lib/types";

export const PODCAST_RSS_URL = "https://feeds.transistor.fm/be-ye-transformed";
const timeoutMs = 7000;
const maxFeedBytes = 2_000_000;
const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@_", cdataPropName: "#cdata", trimValues: true, parseTagValue: false });
let lastSuccessfulEpisodes: Episode[] | undefined;

type XmlNode = Record<string, unknown>;

function node(value: unknown): XmlNode {
  return value && typeof value === "object" && !Array.isArray(value) ? value as XmlNode : {};
}

function text(value: unknown): string {
  if (value == null) return "";
  if (typeof value === "string" || typeof value === "number") return String(value).trim();
  const record = node(value);
  return text(record["#cdata"] ?? record["#text"]);
}

function list(value: unknown): unknown[] {
  return Array.isArray(value) ? value : value == null ? [] : [value];
}

function safeHttpUrl(value: string): string {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : "";
  } catch {
    return "";
  }
}

function safeArtworkUrl(value: string): string {
  const safe = safeHttpUrl(value);
  if (!safe) return "";
  const url = new URL(safe);
  return url.protocol === "https:" && url.hostname === "img.transistorcdn.com" ? safe : "";
}

function safeAudioUrl(value: string): string {
  const safe = safeHttpUrl(value);
  if (!safe) return "";
  const url = new URL(safe);
  return url.protocol === "https:" && url.hostname === "media.transistor.fm" ? safe : "";
}

function safeTranscriptUrl(value: string): string {
  const safe = safeHttpUrl(value);
  if (!safe) return "";
  const url = new URL(safe);
  const extraHosts = (process.env.PODCAST_TRANSCRIPT_HOSTS || "").split(",").map((host) => host.trim().toLowerCase()).filter(Boolean);
  const allowedHosts = ["media.transistor.fm", "img.transistorcdn.com", ...extraHosts];
  return url.protocol === "https:" && allowedHosts.includes(url.hostname) ? safe : "";
}

function slugFrom(title: string, guid: string): string {
  const base = title.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 70).replace(/-$/g, "") || "episode";
  return `${base}-${createHash("sha256").update(guid).digest("hex").slice(0, 8)}`;
}

export function parsePodcastFeed(xml: string): Episode[] {
  const channel = node(node(parser.parse(xml)).rss);
  const items = list(node(channel.channel).item);

  return items.flatMap((raw) => {
    const item = node(raw);
    const title = text(item.title || item["itunes:title"]);
    const guid = text(item.guid) || text(item.link);
    if (!title || !guid) return [];

    const originalHtml = text(item["content:encoded"] || item.description || item["itunes:summary"]);
    const showNotes = plainText(originalHtml);
    const published = new Date(text(item.pubDate));
    const publishedAt = Number.isNaN(published.getTime()) ? "" : published.toISOString();
    const date = publishedAt ? new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Stockholm", year: "numeric", month: "2-digit", day: "2-digit" }).format(published) : "";
    const rawTranscript = node(list(item["podcast:transcript"])[0]);
    const transcriptUrl = safeTranscriptUrl(text(rawTranscript["@_url"]));
    const keywords = text(item["itunes:keywords"]).split(",").map((term) => term.trim()).filter(Boolean);
    const categories = list(item.category).map(text).filter(Boolean);
    const artwork = safeArtworkUrl(text(node(item["itunes:image"])["@_href"]));
    const enclosure = node(item.enclosure);

    return [{
      slug: slugFrom(title, guid),
      guid,
      title,
      date,
      publishedAt,
      description: showNotes.split(/\n\s*\n/)[0] || title,
      showNotes,
      url: safeHttpUrl(text(item.link)),
      audioUrl: safeAudioUrl(text(enclosure["@_url"])),
      artwork,
      author: text(item["itunes:author"] || item.author),
      duration: text(item["itunes:duration"]),
      episodeNumber: text(item["itunes:episode"] || item["podcast:episode"]),
      seasonNumber: text(item["itunes:season"]),
      explicit: text(item["itunes:explicit"]).toLowerCase() === "yes",
      topics: Array.from(new Set([...categories, ...keywords])),
      transcriptUrl,
      transcriptType: text(rawTranscript["@_type"])
    }];
  }).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

async function fetchFeed(): Promise<Episode[]> {
  const response = await fetch(PODCAST_RSS_URL, {
    headers: { Accept: "application/rss+xml, application/xml, text/xml" },
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(timeoutMs),
    redirect: "error"
  });
  if (!response.ok) throw new Error(`RSS returned ${response.status}`);
  const length = Number(response.headers.get("content-length") || 0);
  if (length > maxFeedBytes) throw new Error("RSS response too large");
  const xml = await readLimitedText(response, maxFeedBytes);
  const episodes = parsePodcastFeed(xml);
  if (!episodes.length) throw new Error("RSS response contained no episodes");
  return episodes;
}

export async function getPodcastEpisodes(): Promise<Episode[]> {
  if (process.env.BIGHONDA_BUILD_PHASE === "1") return snapshot as Episode[];
  try {
    lastSuccessfulEpisodes = await fetchFeed();
    return lastSuccessfulEpisodes;
  } catch (error) {
    if (process.env.DEBUG_PODCAST_RSS === "1") console.warn("Podcast RSS unavailable; using saved episodes.", error);
    return lastSuccessfulEpisodes ?? snapshot as Episode[];
  }
}

export async function getPodcastEpisodeBySlug(slug: string): Promise<Episode | undefined> {
  return (await getPodcastEpisodes()).find((episode) => episode.slug === slug);
}

export async function getEpisodeTranscript(episode: Episode): Promise<string> {
  if (!/^[a-z0-9-]+$/.test(episode.slug)) return "";
  try {
    const local = await readFile(path.join(process.cwd(), "content", "transcripts", `${episode.slug}.txt`), "utf8");
    if (local.trim()) return local.trim();
  } catch {
    // A local transcript is optional.
  }
  if (!episode.transcriptUrl) return "";

  try {
    const transcriptUrl = safeTranscriptUrl(episode.transcriptUrl);
    if (!transcriptUrl) return "";
    const response = await fetch(transcriptUrl, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(timeoutMs), redirect: "error" });
    if (!response.ok || Number(response.headers.get("content-length") || 0) > 1_000_000) return "";
    const body = await readLimitedText(response, 1_000_000);
    if (episode.transcriptType.includes("json")) {
      const data = JSON.parse(body);
      return Array.isArray(data) ? data.map((entry) => text(node(entry).text)).filter(Boolean).join("\n\n") : "";
    }
    if (episode.transcriptType.includes("vtt") || episode.transcriptType.includes("srt")) {
      return body.replace(/^(WEBVTT|\d+|\d\d:\d\d:\d\d[.,]\d+\s+-->.*)$/gm, "").replace(/\n{3,}/g, "\n\n").trim();
    }
    return body.trim();
  } catch {
    return "";
  }
}
