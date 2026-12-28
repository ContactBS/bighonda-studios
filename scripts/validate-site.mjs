import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const requiredFiles = [
  "content/site.json",
  "content/books.json",
  "content/music.json",
  "content/podcast.json",
  "content/podcast-snapshot.json",
  "content/photos.json",
  "content/videos.json",
  "content/services.json",
  "content/testimonials.json",
  "content/faqs.json",
  "EDITING_GUIDE.md",
  "PODCAST_ARCHITECTURE.md",
  "NEWSLETTER_SETUP_GUIDE.md",
  "SEO_SETUP_GUIDE.md",
  "SITE_AUDIT.md",
  "MEDIA_UPLOAD_GUIDE.md",
  "CMS_SETUP_GUIDE.md",
  "DEPLOYMENT_GUIDE.md",
  "DOMAIN_SETUP.md",
  "README.md",
  ".env.local.example"
];

function readJson(file) {
  return JSON.parse(readFileSync(join(root, file), "utf8"));
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

for (const file of requiredFiles) {
  assert(existsSync(join(root, file)), `Missing required file: ${file}`);
}

const site = readJson("content/site.json");
const books = readJson("content/books.json");
const music = readJson("content/music.json");
const podcast = readJson("content/podcast.json");
const podcastSnapshot = readJson("content/podcast-snapshot.json");
const photos = readJson("content/photos.json");
const videos = readJson("content/videos.json");
const services = readJson("content/services.json");
const forbiddenImagePathPattern = /(iclound|icloud|iCloud Drive|\/Users\/|Documents\/Codex|Screenshot 2026)/i;

assert(site.brandName === "Bighonda Studios", "site.brandName should be Bighonda Studios");
assert(site.ownerName === "Saul Loubassa Bighonda", "site.ownerName should be Saul Loubassa Bighonda");
assert(Array.isArray(books) && books.length >= 2, "content/books.json needs at least two books");
assert(music.pageTitle === "Music by Saul", "content/music.json should define Music by Saul");
assert(music.spotifyArtistUrl && music.appleMusicArtistUrl, "Music artist URLs are required");
assert(Array.isArray(music.releases) && music.releases.length >= 5, "content/music.json needs at least five release entries");
assert(Array.isArray(photos) && photos.length >= 1, "content/photos.json needs photo entries");
assert(Array.isArray(videos) && videos.length >= 1, "content/videos.json needs video entries");
assert(Array.isArray(services) && services.length >= 1, "content/services.json needs service entries");
assert(podcast.name === "Be Ye Transformed", "Podcast name should be Be Ye Transformed");
assert(Array.isArray(podcastSnapshot) && podcastSnapshot.length > 0, "Podcast snapshot needs feed episodes");

const episodeSlugs = new Set();
for (const episode of podcastSnapshot) {
  assert(/^[a-z0-9-]+$/.test(episode.slug), `Invalid episode slug: ${episode.slug}`);
  assert(!episodeSlugs.has(episode.slug), `Duplicate episode slug: ${episode.slug}`);
  episodeSlugs.add(episode.slug);
  assert(episode.guid && episode.title && episode.description && episode.showNotes, `Episode lacks feed content: ${episode.slug}`);
  assert(!Number.isNaN(Date.parse(episode.publishedAt)), `Episode has invalid publication time: ${episode.slug}`);
  assert(episode.audioUrl.startsWith("https://"), `Episode lacks a secure audio URL: ${episode.slug}`);
}

const slugs = new Set();
for (const book of books) {
  assert(!forbiddenImagePathPattern.test(book.coverImage), `Book uses a local or unsafe image path: ${book.coverImage}`);
  assert(book.coverImage.startsWith("/images/"), `Book cover must use a public /images path: ${book.coverImage}`);
  assert(book.slug && !slugs.has(book.slug), `Duplicate or missing book slug: ${book.slug}`);
  slugs.add(book.slug);
  assert(book.title && book.description && book.coverImage, `Book is missing required fields: ${book.slug}`);
  assert(existsSync(join(root, "public", book.coverImage.replace(/^\//, ""))), `Missing book cover image: ${book.coverImage}`);
}

for (const photo of photos) {
  assert(!forbiddenImagePathPattern.test(photo.image), `Photo uses a local or unsafe image path: ${photo.image}`);
  assert(photo.image.startsWith("/images/"), `Photo must use a public /images path: ${photo.image}`);
  assert(photo.slug && photo.title && photo.image && photo.alt, `Photo is missing required fields: ${photo.slug || photo.title}`);
  assert(existsSync(join(root, "public", photo.image.replace(/^\//, ""))), `Missing photo image: ${photo.image}`);
}

for (const release of music.releases) {
  assert(release.title && release.description, `Music release is missing required fields: ${release.title}`);
  assert(typeof release.order === "number", `Music release needs numeric order: ${release.title}`);
  for (const [label, url] of [
    ["spotifyUrl", release.spotifyUrl],
    ["appleMusicUrl", release.appleMusicUrl]
  ]) {
    if (url) {
      assert(!forbiddenImagePathPattern.test(url), `Music release ${label} uses a local or unsafe path: ${url}`);
      assert(url.startsWith("https://"), `Music release ${label} should be an external https URL: ${url}`);
    }
  }
  if (release.coverImage) {
    assert(!forbiddenImagePathPattern.test(release.coverImage), `Music release cover uses a local or unsafe path: ${release.coverImage}`);
    assert(release.coverImage.startsWith("/images/") || release.coverImage.startsWith("/uploads/"), `Music release cover must use a public image path: ${release.coverImage}`);
    assert(existsSync(join(root, "public", release.coverImage.replace(/^\//, ""))), `Missing music release cover: ${release.coverImage}`);
  }
}

for (const video of videos) {
  assert(video.slug && video.title && video.videoUrl, `Video is missing required fields: ${video.slug || video.title}`);
  assert(!forbiddenImagePathPattern.test(video.videoUrl), `Video uses a local or unsafe path: ${video.videoUrl}`);
  const activeVideoUrl = video.externalVideoUrl || video.videoUrl;
  if (activeVideoUrl.startsWith("/")) {
    assert(activeVideoUrl.startsWith("/videos/") || activeVideoUrl.startsWith("/uploads/videos/"), `Local video must use /videos or /uploads/videos path: ${activeVideoUrl}`);
    assert(existsSync(join(root, "public", activeVideoUrl.replace(/^\//, ""))), `Missing local video: ${activeVideoUrl}`);
  }
  else assert(activeVideoUrl.startsWith("https://"), `External video must use HTTPS: ${activeVideoUrl}`);
  if (video.thumbnailUrl) {
    assert(!forbiddenImagePathPattern.test(video.thumbnailUrl), `Video thumbnail uses a local or unsafe path: ${video.thumbnailUrl}`);
    assert(video.thumbnailUrl.startsWith("/images/") || video.thumbnailUrl.startsWith("/uploads/"), `Video thumbnail must use a public image path: ${video.thumbnailUrl}`);
    assert(existsSync(join(root, "public", video.thumbnailUrl.replace(/^\//, ""))), `Missing video thumbnail: ${video.thumbnailUrl}`);
  }
}

for (const [label, imagePath] of [
  ["hero image", site.heroImage],
  ["portrait image", site.portraitImage],
  ["podcast cover image", podcast.coverImage]
]) {
  assert(!forbiddenImagePathPattern.test(imagePath), `${label} uses a local or unsafe image path: ${imagePath}`);
  assert(imagePath.startsWith("/images/"), `${label} must use a public /images path: ${imagePath}`);
  assert(existsSync(join(root, "public", imagePath.replace(/^\//, ""))), `Missing ${label}: ${imagePath}`);
}

console.log("Site content validation passed.");
