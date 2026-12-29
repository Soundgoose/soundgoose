"use client";

import { useEffect, useRef, useState } from "react";

const PLAYLIST_ID = "1l2AoaZjaOw2rpCDViRuY2";
const PLAYLIST_URI = `spotify:playlist:${PLAYLIST_ID}`;

interface SpotifyPlaybackEvent {
  data: {
    isPaused: boolean;
    position?: number;
    duration?: number;
  };
}

interface SpotifyEmbedController {
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  destroy?: () => void;
  addListener: (
    event: string,
    cb: (event: SpotifyPlaybackEvent) => void,
  ) => void;
}

interface SpotifyIframeAPI {
  createController: (
    element: HTMLElement,
    options: {
      uri: string;
      width?: string | number;
      height?: string | number;
    },
    cb: (controller: SpotifyEmbedController) => void,
  ) => void;
}

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyIframeAPI) => void;
    __spotifyIframeApi?: SpotifyIframeAPI;
  }
}

export function NavMusicPlayer() {
  const [open, setOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const embedHostRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<SpotifyEmbedController | null>(null);
  const pendingPlayRef = useRef(false);
  const initializedRef = useRef(false);

  const ensureController = () => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const mountWithApi = (api: SpotifyIframeAPI) => {
      const host = embedHostRef.current;
      if (!host || controllerRef.current) return;

      api.createController(
        host,
        { uri: PLAYLIST_URI, width: "100%", height: 152 },
        (controller) => {
          controllerRef.current = controller;

          controller.addListener("ready", () => {
            setReady(true);
            if (pendingPlayRef.current) {
              pendingPlayRef.current = false;
              controller.play();
            }
          });

          controller.addListener("playback_update", (e) => {
            setIsPlaying(!e.data.isPaused);
          });
        },
      );
    };

    if (window.__spotifyIframeApi) {
      mountWithApi(window.__spotifyIframeApi);
      return;
    }

    const prevReady = window.onSpotifyIframeApiReady;
    window.onSpotifyIframeApiReady = (api) => {
      window.__spotifyIframeApi = api;
      prevReady?.(api);
      mountWithApi(api);
    };

    if (
      !document.querySelector(
        'script[src="https://open.spotify.com/embed/iframe-api/v1"]',
      )
    ) {
      const script = document.createElement("script");
      script.src = "https://open.spotify.com/embed/iframe-api/v1";
      script.async = true;
      document.body.appendChild(script);
    }
  };

  // Preload on mount so click-to-play fires inside the user gesture when possible.
  useEffect(() => {
    ensureController();
    return () => {
      controllerRef.current?.destroy?.();
      controllerRef.current = null;
      initializedRef.current = false;
    };
  }, []);

  const handleToggle = () => {
    const controller = controllerRef.current;

    if (isPlaying) {
      controller?.pause();
      setIsPlaying(false);
      setOpen(false);
      pendingPlayRef.current = false;
      return;
    }

    setOpen(true);

    if (controller && ready) {
      controller.play();
    } else {
      pendingPlayRef.current = true;
      ensureController();
    }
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
        onClick={handleToggle}
        className={`glass nav-player-btn ${isPlaying ? "is-active" : "is-idle"} ${open ? "is-open" : ""}`}
        aria-pressed={isPlaying}
        aria-expanded={open}
        aria-controls="nav-spotify-popover"
        aria-label={isPlaying ? "Pause playlist" : "Play playlist"}
        title={isPlaying ? "Pause" : "Play Soundgoose handpicked"}
      >
        <span className="nav-player-ring" aria-hidden="true" />
        <span className="nav-player-disc" aria-hidden="true">
          <span className="nav-player-vinyl">
            <span className="nav-player-label" />
          </span>
        </span>
        <span className="nav-player-eq" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="nav-player-text" aria-hidden="true">
          {isPlaying ? "Pause" : "Play"}
        </span>
      </button>

      <div
        id="nav-spotify-popover"
        className={`nav-player-pop ${open ? "is-open" : ""}`}
        role="region"
        aria-label="Spotify playlist player"
        aria-hidden={!open}
      >
        <div ref={embedHostRef} />
      </div>
    </div>
  );
}
