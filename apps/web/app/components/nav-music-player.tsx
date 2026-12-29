"use client";

import { useEffect, useRef, useState } from "react";

const PLAYLIST_ID = "1l2AoaZjaOw2rpCDViRuY2";
const PLAYLIST_URL = `https://open.spotify.com/playlist/${PLAYLIST_ID}`;
const EMBED_URL = `https://open.spotify.com/embed/playlist/${PLAYLIST_ID}?utm_source=generator&theme=0`;

export function NavMusicPlayer() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  const toggle = () => {
    setLoaded(true);
    setOpen((prev) => !prev);
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className={`nav-player ${open ? "is-open" : ""}`}>
      <button
        type="button"
        onClick={toggle}
        className={`glass nav-player-btn ${loaded ? "is-active" : ""}`}
        aria-expanded={open}
        aria-controls="nav-spotify-popover"
        aria-label={open ? "Hide playlist player" : "Open playlist player"}
        title={open ? "Hide playlist" : "Play Soundgoose playlist"}
      >
        <span className="nav-player-disc" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
            <circle
              cx="12"
              cy="12"
              r="9.25"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <circle
              cx="12"
              cy="12"
              r="5.6"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.38"
              strokeDasharray="3.2 2.4"
            />
            <circle cx="12" cy="12" r="2.7" fill="#008FC8" />
            <circle cx="12" cy="12" r="0.9" fill="#EDF8FF" />
          </svg>
        </span>
        {loaded && (
          <span className="nav-player-eq" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        )}
      </button>

      <div
        id="nav-spotify-popover"
        className={`glass nav-player-pop ${open ? "is-open" : ""}`}
        role="region"
        aria-label="Spotify playlist player"
        aria-hidden={!open}
      >
        <div className="nav-player-head">
          <span className="nav-player-meta">
            <span className="nav-player-dot" aria-hidden="true" />
            <span className="nav-player-title">Playlist</span>
          </span>
          <div className="nav-player-actions">
            <a
              href={PLAYLIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-player-icon-btn"
              title="Open in Spotify"
              aria-label="Open playlist in Spotify"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="nav-player-icon-btn"
              title="Minimize player"
              aria-label="Minimize player"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="nav-player-frame">
          {loaded && (
            <iframe
              src={EMBED_URL}
              width="100%"
              height="152"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              title="Soundgoose Spotify playlist"
            />
          )}
        </div>

        <p className="nav-player-note">
          Tap shuffle in Spotify to randomize tracks.
        </p>
      </div>
    </div>
  );
}
