import type { Locale } from "@/lib/i18n-config";

export const podcastUi: Record<Locale, {
  latest: string; archive: string; about: string; forWhom: string; host: string; publisher: string;
  published: string; duration: string; episode: string; topics: string; listen: string; subscribe: string;
  notes: string; transcript: string; transcriptMissing: string; related: string; previous: string; next: string;
  more: string; rss: string; originalLanguage: string; allEpisodes: string;
}> = {
  en: {
    latest: "Latest episodes", archive: "Episode archive", about: "What is Be Ye Transformed?", forWhom: "For listeners seeking thoughtful, short Christian teaching and reflection.",
    host: "Host", publisher: "Publisher", published: "Published", duration: "Duration", episode: "Episode", topics: "Topics", listen: "Listen", subscribe: "Subscribe and listen",
    notes: "About this episode", transcript: "Transcript", transcriptMissing: "Transcript not yet available.", related: "Related content", previous: "Previous episode", next: "Next episode",
    more: "Show older episodes", rss: "RSS feed", originalLanguage: "Episodes are presented in their original language.", allEpisodes: "All episodes"
  },
  fr: {
    latest: "Épisodes récents", archive: "Archives des épisodes", about: "Qu'est-ce que Be Ye Transformed ?", forWhom: "Pour celles et ceux qui recherchent de courts enseignements et réflexions chrétiens.",
    host: "Animateur", publisher: "Éditeur", published: "Publié", duration: "Durée", episode: "Épisode", topics: "Thèmes", listen: "Écouter", subscribe: "S'abonner et écouter",
    notes: "À propos de cet épisode", transcript: "Transcription", transcriptMissing: "Transcription pas encore disponible.", related: "Contenu lié", previous: "Épisode précédent", next: "Épisode suivant",
    more: "Afficher les épisodes précédents", rss: "Flux RSS", originalLanguage: "Les épisodes sont présentés dans leur langue d'origine.", allEpisodes: "Tous les épisodes"
  },
  sv: {
    latest: "Senaste avsnitten", archive: "Avsnittsarkiv", about: "Vad är Be Ye Transformed?", forWhom: "För lyssnare som söker kortfattad kristen undervisning och eftertanke.",
    host: "Värd", publisher: "Utgivare", published: "Publicerad", duration: "Längd", episode: "Avsnitt", topics: "Ämnen", listen: "Lyssna", subscribe: "Prenumerera och lyssna",
    notes: "Om avsnittet", transcript: "Transkription", transcriptMissing: "Transkription finns ännu inte.", related: "Relaterat innehåll", previous: "Föregående avsnitt", next: "Nästa avsnitt",
    more: "Visa äldre avsnitt", rss: "RSS-flöde", originalLanguage: "Avsnitten visas på originalspråket.", allEpisodes: "Alla avsnitt"
  }
};

export function formatDuration(value: string): string {
  const seconds = Number(value);
  if (!Number.isFinite(seconds) || seconds < 0) return value;
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}
