import Link from "next/link";
import type { Episode } from "@/lib/types";
import { formatDuration, podcastUi } from "@/lib/podcast/ui";
import type { Locale } from "@/lib/i18n-config";

export function PodcastEpisodeCard({ episode, locale = "en" }: { episode: Episode; locale?: Locale }) {
  const labels = podcastUi[locale];
  return (
    <article className="episode-card">
      <p className="eyebrow">{episode.date}{episode.episodeNumber ? ` / ${labels.episode} ${episode.episodeNumber}` : ""}{episode.duration ? ` / ${formatDuration(episode.duration)}` : ""}</p>
      <h3 className="mt-3 font-serif text-2xl leading-tight text-ink">
        <Link className="episode-card-link" href={`/podcast/${episode.slug}`}>{episode.title}</Link>
      </h3>
      <p className="mt-4 episode-summary text-sm leading-7 text-ink/68">{episode.description}</p>
      <Link className="mt-5 inline-block text-sm font-semibold text-clay" href={`/podcast/${episode.slug}`}>{labels.listen} <span aria-hidden="true">→</span></Link>
    </article>
  );
}
