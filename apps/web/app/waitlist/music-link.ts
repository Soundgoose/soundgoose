const ALLOWED_DOMAINS = [
  // Streaming & music platforms
  "spotify.com",
  "music.apple.com",
  "itunes.apple.com",
  "soundcloud.com",
  "bandcamp.com",
  "youtube.com",
  "youtu.be",
  "tidal.com",
  "deezer.com",
  "audiomack.com",
  "mixcloud.com",
  "beatport.com",
  "boomplay.com",
  "jiosaavn.com",
  "gaana.com",
  "wynk.in",
  "anghami.com",
  "napster.com",
  "qobuz.com",
  "pandora.com",
  // Social & artist link platforms
  "instagram.com",
  "tiktok.com",
  "x.com",
  "twitter.com",
  "facebook.com",
  "threads.net",
  "linktr.ee",
  "beacons.ai",
  "lnk.to",
  "ffm.to",
  "distrokid.com",
  "hyperfollow.com",
  "songlink.com",
  "odesli.co",
  "song.link",
  "residentadvisor.net",
  "ra.co",
  "bandsintown.com",
  "songkick.com",
  "twitch.tv",
  "linkedin.com",
] as const;

const AMAZON_MUSIC_HOST_RE = /^music\.amazon\.[a-z]{2,3}(?:\.[a-z]{2})?$/;

function isAllowedHost(rawHostname: string): boolean {
  const hostname = rawHostname.toLowerCase().replace(/^www\./, "");
  if (AMAZON_MUSIC_HOST_RE.test(hostname)) {
    return true;
  }
  return ALLOWED_DOMAINS.some(
    (domain) => hostname === domain || hostname.endsWith(`.${domain}`),
  );
}

export type MusicLinkValidation =
  { ok: true; value: string } | { ok: false; error: string };

export function validateMusicLink(raw: string): MusicLinkValidation {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: true, value: "" };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return {
      ok: false,
      error: "Please enter a valid URL starting with https://.",
    };
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return {
      ok: false,
      error: "Please include https:// in your music or social link.",
    };
  }

  if (parsed.username || parsed.password) {
    return {
      ok: false,
      error: "Please enter a direct link to your music or social profile.",
    };
  }

  if (!isAllowedHost(parsed.hostname)) {
    return {
      ok: false,
      error:
        "Please link to a supported music or social platform (e.g. Spotify, Apple Music, SoundCloud, YouTube, Bandcamp, Instagram, TikTok, or Linktree).",
    };
  }

  if (parsed.pathname === "/" && !parsed.search) {
    return {
      ok: false,
      error: "Please link directly to your artist profile, track, or release.",
    };
  }

  return { ok: true, value: parsed.toString() };
}
