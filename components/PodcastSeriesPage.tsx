import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { PodcastEpisodeCard } from "@/components/PodcastEpisodeCard";
import { absoluteUrl, podcast, site } from "@/lib/content";
import { localizedPath, type Locale } from "@/lib/i18n-config";
import { getLocalizedContent } from "@/lib/localized-content";
import { getPodcastEpisodes, PODCAST_RSS_URL } from "@/lib/podcast-rss";
import { podcastUi } from "@/lib/podcast/ui";

export async function PodcastSeriesPage({ locale = "en" }: { locale?: Locale }) {
  const episodes = await getPodcastEpisodes();
  const labels = podcastUi[locale];
  const localizedPodcast = getLocalizedContent(locale).podcast;
  const path = localizedPath("/podcast", locale);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "PodcastSeries",
    "@id": `${absoluteUrl("/podcast")}#series`,
    name: podcast.name,
    url: absoluteUrl(path),
    description: localizedPodcast.description,
    image: absoluteUrl(podcast.coverImage),
    author: { "@type": "Person", name: site.ownerName, url: absoluteUrl("/about") },
    publisher: { "@type": "Organization", name: site.brandName, url: absoluteUrl() },
    webFeed: PODCAST_RSS_URL
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="section-pad">
        <div className="content-wrap podcast-intro">
          <div className="podcast-cover relative aspect-square overflow-hidden rounded-sm bg-ink/5">
            <Image alt={`${podcast.name} podcast cover`} className="object-cover" fill priority sizes="(min-width: 900px) 380px, 90vw" src={podcast.coverImage} />
          </div>
          <div>
            <p className="eyebrow">Podcast / {site.ownerName}</p>
            <h1 className="mt-4 font-serif text-5xl leading-tight text-ink">{podcast.name}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/72">{localizedPodcast.description}</p>
            <div className="mt-8 podcast-facts">
              <p><strong>{labels.host}</strong> <Link href={localizedPath("/about", locale)}>{site.ownerName}</Link></p>
              <p><strong>{labels.publisher}</strong> {site.brandName}</p>
              <p><strong>{labels.rss}</strong> <a href={PODCAST_RSS_URL}>{labels.subscribe}</a></p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="studio-button" href={podcast.url} rel="noreferrer" target="_blank">{labels.subscribe}</a>
              <a className="studio-button studio-button-outline" href={PODCAST_RSS_URL}>{labels.rss}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-bone">
        <div className="content-wrap podcast-prose">
          <p className="eyebrow">{labels.about}</p>
          <h2 className="mt-3 font-serif text-4xl leading-tight text-ink">{labels.about}</h2>
          <p className="mt-5 text-lg leading-8 text-ink/72">{localizedPodcast.description}</p>
          <p className="mt-4 leading-8 text-ink/72">{labels.forWhom}</p>
          <p className="mt-4 text-sm text-ink/65">{labels.originalLanguage}</p>
        </div>
      </section>

      <section className="section-pad" id="episodes">
        <div className="content-wrap">
          <p className="eyebrow">{labels.latest}</p>
          <h2 className="mt-3 font-serif text-4xl text-ink">{labels.latest}</h2>
          <div className="mt-8 episode-grid">
            {episodes.slice(0, 6).map((episode) => <PodcastEpisodeCard episode={episode} key={episode.guid} locale={locale} />)}
          </div>
          {episodes.length > 6 ? (
            <div className="mt-12">
              <h2 className="font-serif text-4xl text-ink">{labels.archive}</h2>
              <details className="mt-6 podcast-archive">
                <summary className="cursor-pointer text-sm font-semibold text-clay">{labels.more} ({episodes.length - 6})</summary>
                <div className="mt-6 episode-grid">
                  {episodes.slice(6).map((episode) => <PodcastEpisodeCard episode={episode} key={episode.guid} locale={locale} />)}
                </div>
              </details>
            </div>
          ) : null}
        </div>
      </section>
      <NewsletterSignup locale={locale} />
    </>
  );
}
