import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { ShareLink } from "@/components/ShareLink";
import { absoluteUrl, podcast, site } from "@/lib/content";
import { getEpisodeTranscript, getPodcastEpisodes } from "@/lib/podcast/feed";
import { formatDuration, podcastUi } from "@/lib/podcast/ui";
import snapshot from "@/content/podcast-snapshot.json";

export const revalidate = 3600;
export const dynamicParams = true;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return snapshot.map((episode) => ({ slug: episode.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const episode = (await getPodcastEpisodes()).find((item) => item.slug === slug);
  if (!episode) return {};
  const description = episode.description.length > 175 ? `${episode.description.slice(0, 172).trimEnd()}...` : episode.description;
  const image = episode.artwork || podcast.coverImage;
  return {
    title: `${episode.title} | ${podcast.name}`,
    description,
    alternates: { canonical: absoluteUrl(`/podcast/${slug}`) },
    openGraph: {
      title: `${episode.title} | ${podcast.name}`,
      description,
      url: absoluteUrl(`/podcast/${slug}`),
      type: "article",
      publishedTime: episode.publishedAt || undefined,
      images: [image]
    },
    twitter: { card: "summary_large_image", title: episode.title, description, images: [image] }
  };
}

export default async function PodcastEpisodePage({ params }: Props) {
  const { slug } = await params;
  const episodes = await getPodcastEpisodes();
  const index = episodes.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const episode = episodes[index];
  const transcript = await getEpisodeTranscript(episode);
  const labels = podcastUi.en;
  const image = episode.artwork || podcast.coverImage;
  const isBookRelated = episode.title.toLowerCase().includes("what if you were wrong");
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "PodcastEpisode",
      "@id": `${absoluteUrl(`/podcast/${slug}`)}#episode`,
      name: episode.title,
      url: absoluteUrl(`/podcast/${slug}`),
      description: episode.description,
      datePublished: episode.publishedAt || undefined,
      episodeNumber: episode.episodeNumber || undefined,
      image: image.startsWith("/") ? absoluteUrl(image) : image,
      partOfSeries: { "@type": "PodcastSeries", "@id": `${absoluteUrl("/podcast")}#series`, name: podcast.name },
      author: { "@type": "Person", name: site.ownerName, url: absoluteUrl("/about") },
      ...(episode.audioUrl ? { associatedMedia: { "@type": "AudioObject", contentUrl: episode.audioUrl, encodingFormat: "audio/mpeg" } } : {})
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl() },
        { "@type": "ListItem", position: 2, name: podcast.name, item: absoluteUrl("/podcast") },
        { "@type": "ListItem", position: 3, name: episode.title, item: absoluteUrl(`/podcast/${slug}`) }
      ]
    }
  ];

  return (
    <>
      {jsonLd.map((data, idx) => <JsonLd data={data} key={idx} />)}
      <article className="section-pad">
        <div className="content-wrap episode-layout">
          <div className="episode-main">
            <nav aria-label="Breadcrumb" className="text-sm text-ink/65">
              <Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href="/podcast">{podcast.name}</Link> <span aria-hidden="true">/</span> {episode.title}
            </nav>
            <header className="mt-10">
              <p className="eyebrow">{podcast.name}{episode.episodeNumber ? ` / ${labels.episode} ${episode.episodeNumber}` : ""}</p>
              <h1 className="mt-4 font-serif text-5xl leading-tight text-ink">{episode.title}</h1>
              <p className="mt-6 text-lg leading-8 text-ink/72">{episode.description}</p>
              <dl className="mt-8 episode-meta">
                <div><dt>{labels.host}</dt><dd><Link href="/about">{site.ownerName}</Link></dd></div>
                {episode.date ? <div><dt>{labels.published}</dt><dd><time dateTime={episode.date}>{episode.date}</time></dd></div> : null}
                {episode.duration ? <div><dt>{labels.duration}</dt><dd>{formatDuration(episode.duration)}</dd></div> : null}
              </dl>
            </header>

            {episode.audioUrl ? <section aria-labelledby="episode-audio" className="mt-10"><h2 className="font-serif text-3xl" id="episode-audio">{labels.listen}</h2><audio className="mt-5 w-full" controls preload="none" src={episode.audioUrl}>Your browser does not support audio playback.</audio></section> : null}

            <section aria-labelledby="episode-notes" className="mt-12 episode-copy">
              <h2 className="font-serif text-3xl" id="episode-notes">{labels.notes}</h2>
              {(episode.showNotes || episode.description).split(/\n\s*\n/).filter(Boolean).map((paragraph, idx) => <p className="mt-5 leading-8 text-ink/72" key={idx}>{paragraph}</p>)}
            </section>

            {episode.topics.length ? <section aria-labelledby="episode-topics" className="mt-12"><h2 className="font-serif text-3xl" id="episode-topics">{labels.topics}</h2><p className="mt-4 leading-8 text-ink/72">{episode.topics.join(" / ")}</p></section> : null}

            <section aria-labelledby="episode-transcript" className="mt-12 episode-copy">
              <h2 className="font-serif text-3xl" id="episode-transcript">{labels.transcript}</h2>
              {transcript ? <details className="mt-5 podcast-archive"><summary className="cursor-pointer font-semibold text-clay">Read transcript</summary><div className="mt-5">{transcript.split(/\n\s*\n/).filter(Boolean).map((paragraph, idx) => <p className="mt-4 leading-8 text-ink/72" key={idx}>{paragraph}</p>)}</div></details> : <p className="mt-5 text-ink/68">{labels.transcriptMissing}</p>}
            </section>

            {isBookRelated ? <section aria-labelledby="related-reading" className="mt-12"><h2 className="font-serif text-3xl" id="related-reading">{labels.related}</h2><p className="mt-4 leading-8 text-ink/72">For more of Saul&apos;s reflections on belief and doubt, explore <Link className="text-clay underline" href="/books/what-if-you-were-wrong">WHAT IF YOU WERE WRONG?</Link></p></section> : null}

            <nav aria-label="Adjacent episodes" className="mt-12 episode-navigation">
              {episodes[index + 1] ? <Link href={`/podcast/${episodes[index + 1].slug}`}><span className="eyebrow">{labels.previous}</span><span className="block mt-2 font-serif text-xl">{episodes[index + 1].title}</span></Link> : <span />}
              {episodes[index - 1] ? <Link href={`/podcast/${episodes[index - 1].slug}`}><span className="eyebrow">{labels.next}</span><span className="block mt-2 font-serif text-xl">{episodes[index - 1].title}</span></Link> : null}
            </nav>

            <footer className="mt-12 flex flex-wrap gap-3">
              <ShareLink title={episode.title} />
              <a className="studio-button studio-button-outline" href={episode.url || podcast.url} rel="noreferrer" target="_blank">Open in podcast app</a>
              <Link className="studio-button studio-button-outline" href="/podcast">{labels.allEpisodes}</Link>
            </footer>
          </div>
          <aside>
            <div className="relative aspect-square overflow-hidden rounded-sm bg-ink/5">
              <Image alt={`${episode.title} artwork`} className="object-cover" fill sizes="(min-width: 900px) 320px, 80vw" src={image} unoptimized={image.startsWith("http")} />
            </div>
            <p className="mt-5 text-sm leading-7 text-ink/68">{podcast.name}, a teaching podcast by <Link className="text-clay underline" href="/about">{site.ownerName}</Link>.</p>
            <a className="mt-5 inline-block text-sm font-semibold text-clay" href="https://feeds.transistor.fm/be-ye-transformed">{labels.rss}</a>
          </aside>
        </div>
      </article>
      <NewsletterSignup variant="podcast" />
    </>
  );
}
