import type { Metadata } from "next";
import { ConsentEmbed } from "@/components/ConsentEmbed";
import { SectionHeader } from "@/components/SectionHeader";
import { absoluteUrl, teachingVideos } from "@/lib/content";
import type { TeachingVideo } from "@/lib/types";

export const metadata: Metadata = {
  title: "Teaching Videos",
  description: "Teaching videos, sermons, lessons, reflections, and workshops from Saul Loubassa Bighonda.",
  alternates: { canonical: absoluteUrl("/teaching-videos") }
};

export default function TeachingVideosPage() {
  const featuredVideos = teachingVideos.filter((video) => video.featured);
  const otherVideos = teachingVideos.filter((video) => !video.featured);

  return (
    <section className="section-pad">
      <div className="content-wrap">
        <SectionHeader
          eyebrow="Teaching Videos"
          headingLevel={1}
          title="Teaching, sermons, lessons, and reflections."
          description="A space for Saul Loubassa Bighonda to share teaching videos, sermons, lessons, reflections, workshops, and other video-based instruction."
        />
        <div className="mt-10 grid gap-7">
          {[...featuredVideos, ...otherVideos].map((video) => (
            <TeachingVideoCard key={video.slug} video={video} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TeachingVideoCard({ video }: { video: TeachingVideo }) {
  return (
    <article className="grid gap-7 border border-ink/10 bg-bone p-5 shadow-soft lg:grid-cols-[1.1fr_0.9fr] lg:p-7">
      <VideoEmbed video={video} />
      <div className="flex flex-col justify-center">
        <p className="eyebrow">{[video.category, video.date, video.duration].filter(Boolean).join(" / ")}</p>
        <h2 className="mt-3 font-serif text-3xl leading-tight text-ink md:text-5xl">{video.title}</h2>
        <p className="mt-5 leading-8 text-ink/72">{video.description}</p>
        {video.tags.length ? <p className="mt-6 text-sm font-semibold text-clay">{video.tags.join(" / ")}</p> : null}
      </div>
    </article>
  );
}

function VideoEmbed({ video }: { video: TeachingVideo }) {
  const embedUrl = getEmbedUrl(video.videoUrl);

  if (embedUrl) {
    return (
      <div className="relative aspect-video overflow-hidden rounded-sm bg-ink shadow-soft">
        <ConsentEmbed
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          className="h-full w-full"
          src={embedUrl}
          title={video.title}
        />
      </div>
    );
  }

  const videoType = getVideoType(video.videoUrl);

  if (/^https:\/\//.test(video.videoUrl)) {
    return <ConsentEmbed className="aspect-video w-full bg-ink" kind="video" mimeType={videoType} poster={video.thumbnailUrl || undefined} src={video.videoUrl} title={video.title} />;
  }

  return (
    <div className="overflow-hidden rounded-sm bg-ink shadow-soft">
      <video className="aspect-video w-full bg-ink" controls poster={video.thumbnailUrl || undefined} preload="metadata">
        <source src={video.videoUrl} type={videoType} />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}

function getEmbedUrl(videoUrl: string) {
  try {
    const url = new URL(videoUrl);
    const host = url.hostname.replace(/^www\./, "");

    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtu.be") {
      const videoId = getYouTubeId(url);
      if (videoId) return `https://www.youtube.com/embed/${videoId}`;
    }

    if (host === "vimeo.com" || host === "player.vimeo.com") {
      const videoId = url.pathname.split("/").filter(Boolean).pop();
      if (videoId && /^\d+$/.test(videoId)) return `https://player.vimeo.com/video/${videoId}`;
    }
  } catch {
    return "";
  }

  return "";
}

function getYouTubeId(url: URL) {
  const id = url.hostname === "youtu.be" ? url.pathname.split("/").filter(Boolean)[0] :
    url.pathname.startsWith("/shorts/") || url.pathname.startsWith("/embed/") ? url.pathname.split("/").filter(Boolean)[1] : url.searchParams.get("v");
  return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : "";
}

function getVideoType(videoUrl: string) {
  if (videoUrl.endsWith(".webm")) return "video/webm";
  if (videoUrl.endsWith(".mov")) return "video/quicktime";
  if (videoUrl.endsWith(".m4v")) return "video/x-m4v";
  return "video/mp4";
}
