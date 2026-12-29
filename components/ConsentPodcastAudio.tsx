"use client";

import { useEffect, useRef, useState } from "react";
import { getBrowserCookieConsent, openCookieSettings } from "@/components/CookieConsent";
import { defaultLocale, getLocaleFromPathname, type Locale } from "@/lib/i18n-config";
import { podcastUi } from "@/lib/podcast/ui";

type Props = {
  audioUrl: string;
  episodeUrl: string;
  locale?: Locale;
};

export function ConsentPodcastAudio({ audioUrl, episodeUrl, locale = defaultLocale }: Props) {
  const [canLoad, setCanLoad] = useState(false);
  const [activeLocale, setActiveLocale] = useState<Locale>(locale);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    setActiveLocale(getLocaleFromPathname(window.location.pathname));
    setCanLoad(Boolean(getBrowserCookieConsent()?.categories.embeddedMedia));

    function releaseAudio() {
      const audio = audioRef.current;
      if (!audio) return;
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    }

    function handleChange(event: Event) {
      const detail = (event as CustomEvent<{ categories?: { embeddedMedia?: boolean } }>).detail;
      const allowed = Boolean(detail?.categories?.embeddedMedia);
      if (!allowed) releaseAudio();
      setCanLoad(allowed);
    }

    window.addEventListener("bighonda-cookie-consent-changed", handleChange);
    return () => {
      window.removeEventListener("bighonda-cookie-consent-changed", handleChange);
      releaseAudio();
    };
  }, []);

  const labels = podcastUi[activeLocale];

  if (canLoad) {
    return <audio aria-label={labels.audioTitle} className="mt-5 w-full" controls preload="none" ref={audioRef} src={audioUrl}>{labels.audioUnsupported}</audio>;
  }

  return (
    <div className="mt-5 rounded-sm border border-ink/10 bg-bone p-6 shadow-soft">
      <h3 className="font-serif text-2xl text-ink">{labels.audioTitle}</h3>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-ink/68">{labels.audioConsentDescription}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <button className="studio-button" onClick={openCookieSettings} type="button">{labels.enableMedia}</button>
        <a className="studio-button studio-button-outline" href={episodeUrl} rel="noreferrer noopener" target="_blank">{labels.listenOnTransistor}</a>
      </div>
    </div>
  );
}
