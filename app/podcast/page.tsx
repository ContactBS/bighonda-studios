import type { Metadata } from "next";
import { PodcastSeriesPage } from "@/components/PodcastSeriesPage";
import { absoluteUrl, podcast } from "@/lib/content";
import { PODCAST_RSS_URL } from "@/lib/podcast-rss";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: podcast.name,
  description: `${podcast.description} Hosted by Saul Loubassa Bighonda.`,
  alternates: {
    canonical: absoluteUrl("/podcast"),
    types: { "application/rss+xml": [{ url: PODCAST_RSS_URL, title: podcast.name }] },
    languages: { en: absoluteUrl("/podcast"), fr: absoluteUrl("/fr/podcast"), sv: absoluteUrl("/sv/podcast") }
  },
  openGraph: { title: podcast.name, description: podcast.description, url: absoluteUrl("/podcast"), images: [podcast.coverImage] }
};

export default function PodcastPage() {
  return <PodcastSeriesPage />;
}
