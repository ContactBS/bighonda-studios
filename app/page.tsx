import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookCard } from "@/components/BookCard";
import { ButtonLink } from "@/components/ButtonLink";
import { SectionHeader } from "@/components/SectionHeader";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { PodcastEpisodeCard } from "@/components/PodcastEpisodeCard";
import { absoluteUrl, books, getFeaturedBook, getFeaturedPhotos, music, podcast, services, site, teachingVideos } from "@/lib/content";
import { getPodcastEpisodes } from "@/lib/podcast-rss";

export const revalidate = 3600;
export const metadata: Metadata = {
  alternates: { canonical: absoluteUrl() },
  openGraph: { title: `${site.brandName} | ${site.ownerName}`, description: site.seoDescription, url: absoluteUrl(), images: [site.heroImage] }
};

export default async function HomePage() {
  const featuredBook = getFeaturedBook();
  const secondaryBook = books.find((book) => book.slug === "dear-son-welcome-to-life");
  const featuredPhotos = getFeaturedPhotos(3);
  const podcastEpisodes = await getPodcastEpisodes();

  return (
    <>
      <section className="relative overflow-hidden bg-ink text-bone">
        <div className="absolute inset-0">
          <Image alt="" className="object-cover opacity-42 mix-blend-screen" fill priority sizes="100vw" src={site.heroImage} />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/86 to-ink/42" />
        </div>
        <div className="content-wrap relative grid home-hero-inner items-end px-5 pb-16 pt-24 md:px-8">
          <div className="max-w-4xl">
            <p className="eyebrow text-bronze">The creative home of {site.ownerName}</p>
            <h1 className="mt-6 font-serif text-5xl leading-[1.02] md:text-7xl lg:text-8xl">{site.brandName}</h1>
            <p className="mt-5 max-w-3xl font-serif text-2xl leading-tight text-bone/90 md:text-4xl">{site.tagline}</p>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-bone/78">{site.intro}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/books" variant="secondary">Explore Books</ButtonLink>
              <ButtonLink href="/podcast" variant="secondary">Listen to Podcast</ButtonLink>
              <ButtonLink href="/music-by-saul" variant="secondary">Music by Saul</ButtonLink>
              <ButtonLink href="/teaching-events">Invite Saul</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="content-wrap">
          <SectionHeader eyebrow={site.home.featuredBookEyebrow} title={featuredBook.title} description={featuredBook.subtitle} />
          <div className="mt-10">
            <BookCard book={featuredBook} featured />
          </div>
        </div>
      </section>

      {secondaryBook ? (
        <section className="section-pad bg-bone">
          <div className="content-wrap">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <SectionHeader eyebrow="Also published" title={secondaryBook.title} description={secondaryBook.description} />
              <BookCard book={secondaryBook} />
            </div>
          </div>
        </section>
      ) : null}

      <section className="section-pad">
        <div className="content-wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <SectionHeader eyebrow="Podcast" title={podcast.name} description={podcast.description} />
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/podcast">Explore {podcast.name}</ButtonLink>
              <ButtonLink href="/podcast" variant="secondary">View Episodes</ButtonLink>
            </div>
          </div>
          <div className="episode-grid">
            {podcastEpisodes.slice(0, 3).map((episode) => (
              <PodcastEpisodeCard episode={episode} key={episode.guid} />
            ))}
          </div>
        </div>
      </section>

      {teachingVideos[0] ? <section className="section-pad bg-bone"><div className="content-wrap home-feature"><div><p className="eyebrow">Teaching Videos</p><h2 className="mt-3 font-serif text-4xl leading-tight">Teaching that continues the conversation.</h2><p className="mt-5 max-w-2xl leading-8 text-ink/72">Watch Saul teach and explore the ideas behind his books and Be Ye Transformed.</p><div className="mt-7"><ButtonLink href="/teaching-videos">Watch Teaching Videos</ButtonLink></div></div><div className="relative aspect-video overflow-hidden rounded-sm bg-ink/5"><Image alt={teachingVideos[0].title} className="object-cover" fill sizes="(min-width: 900px) 48vw, 90vw" src={teachingVideos[0].thumbnailUrl} /></div></div></section> : null}

      <section className="section-pad bg-ink text-bone">
        <div className="content-wrap border-b border-bone/10 pb-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-bronze">Music by Saul</p>
              <h2 className="mt-3 max-w-2xl font-serif text-4xl leading-tight md:text-6xl">Songs of faith, conviction, and transformation.</h2>
              <p className="mt-5 max-w-2xl leading-8 text-bone/72">{site.home.musicIntro}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/music-by-saul" variant="secondary">Explore Music</ButtonLink>
              <ButtonLink href={music.spotifyArtistUrl} variant="secondary">Spotify</ButtonLink>
            </div>
          </div>
        </div>
        <div className="content-wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-bronze">Photography</p>
              <h2 className="mt-3 max-w-2xl font-serif text-4xl leading-tight md:text-6xl">Photographs shaped by quiet attention.</h2>
              <p className="mt-5 max-w-2xl leading-8 text-bone/72">{site.home.photographyIntro}</p>
            </div>
            <ButtonLink href="/photography" variant="secondary">View Gallery</ButtonLink>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {featuredPhotos.map((photo) => (
              <Link className="group" href="/photography" key={photo.slug}>
                <span className="relative block aspect-[4/5] overflow-hidden bg-bone/5">
                  <Image alt={photo.alt} className="object-cover transition duration-500 group-hover:scale-105" fill sizes="(min-width: 768px) 33vw, 100vw" src={photo.image} />
                </span>
                <span className="mt-4 block font-serif text-2xl">{photo.title}</span>
                <span className="mt-1 block text-sm text-bone/60">{photo.availability} / {photo.price || "Inquire"}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="content-wrap grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeader eyebrow="Teaching & Events" title="Invite Saul into thoughtful rooms." description={site.home.eventsIntro} />
            <div className="mt-8">
              <ButtonLink href="/teaching-events">Send an enquiry</ButtonLink>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {services.slice(0, 4).map((service) => (
              <article className="border border-ink/10 bg-bone p-5 shadow-soft" key={service.title}>
                <h3 className="font-serif text-2xl text-ink">{service.title}</h3>
                <p className="mt-3 leading-7 text-ink/68">{service.shortDescription}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <NewsletterSignup />
      <section className="section-pad"><div className="content-wrap podcast-prose"><p className="eyebrow">About Saul</p><h2 className="mt-3 font-serif text-4xl">The person behind the work.</h2><p className="mt-5 leading-8 text-ink/72">{site.aboutBio}</p><div className="mt-7"><ButtonLink href="/about" variant="secondary">Meet Saul</ButtonLink></div></div></section>
    </>
  );
}
