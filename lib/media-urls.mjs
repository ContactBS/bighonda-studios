export function getVideoEmbedUrl(videoUrl) {
  try {
    const url = new URL(videoUrl);
    if (url.protocol !== "https:") return "";
    const host = url.hostname.replace(/^www\./, "");

    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com" || host === "youtu.be") {
      const id = host === "youtu.be" ? url.pathname.split("/").filter(Boolean)[0] :
        url.pathname.startsWith("/shorts/") || url.pathname.startsWith("/embed/") ? url.pathname.split("/").filter(Boolean)[1] : url.searchParams.get("v");
      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : "";
    }

    if (host === "vimeo.com" || host === "player.vimeo.com") {
      const id = url.pathname.split("/").filter(Boolean).pop();
      return id && /^\d+$/.test(id) ? `https://player.vimeo.com/video/${id}` : "";
    }
  } catch {
    return "";
  }
  return "";
}

export function getSpotifyArtistEmbedUrl(artistUrl) {
  try {
    const url = new URL(artistUrl);
    const parts = url.pathname.split("/").filter(Boolean);
    const id = parts[0] === "artist" ? parts[1] : "";
    return url.protocol === "https:" && url.hostname === "open.spotify.com" && /^[a-zA-Z0-9]{22}$/.test(id || "") ? `https://open.spotify.com/embed/artist/${id}` : "";
  } catch {
    return "";
  }
}
