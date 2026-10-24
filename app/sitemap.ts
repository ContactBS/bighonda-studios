import type { MetadataRoute } from "next";
import { absoluteUrl, books } from "@/lib/content";
import { localizedPath, localizedRoutes, type Locale } from "@/lib/i18n-config";
import { getPodcastEpisodes } from "@/lib/podcast-rss";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const locales: Locale[] = ["fr", "sv"];
  const bookRoutes = books.map((book) => `/books/${book.slug}`);
  const episodeRoutes = (await getPodcastEpisodes()).map((episode) => ({
    url: absoluteUrl(`/podcast/${episode.slug}`),
    ...(episode.publishedAt ? { lastModified: new Date(episode.publishedAt) } : {})
  }));

  return [
    ...localizedRoutes.map((route) => ({ url: absoluteUrl(route) })),
    ...bookRoutes.map((route) => ({ url: absoluteUrl(route) })),
    ...locales.flatMap((locale) => [
      ...localizedRoutes.map((route) => ({ url: absoluteUrl(localizedPath(route, locale)) })),
      ...bookRoutes.map((route) => ({ url: absoluteUrl(localizedPath(route, locale)) }))
    ]),
    ...episodeRoutes
  ];
}
