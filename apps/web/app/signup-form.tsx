"use client";

import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import { joinWaitlist, type WaitlistMetadata } from "./actions";

export function SignupForm() {
  const [email, setEmail] = useState("");
  const [artistName, setArtistName] = useState("");
  const [musicLink, setMusicLink] = useState("");
  const [utmParams, setUtmParams] = useState<WaitlistMetadata>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "already_registered" | "error"
  >("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const searchParams = new URLSearchParams(window.location.search);
      const utmKeys: (keyof WaitlistMetadata)[] = [
        "utm_source",
        "utm_medium",
        "utm_campaign",
        "utm_term",
        "utm_content",
        "ref",
      ];

      const captured: WaitlistMetadata = {};
      let hasParams = false;

      for (const key of utmKeys) {
        const val = searchParams.get(key);
        if (val) {
          captured[key] = val;
          hasParams = true;
        }
      }

      if (hasParams) {
        sessionStorage.setItem("soundgoose_utm", JSON.stringify(captured));
        setUtmParams(captured);
      } else {
        const saved = sessionStorage.getItem("soundgoose_utm");
        if (saved) {
          setUtmParams(JSON.parse(saved) as WaitlistMetadata);
        }
      }
    } catch {
      // Storage unavailable or blocked
    }
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setStatus("error");
      setError("Please enter your email address.");
      return;
    }

    setStatus("submitting");
    setError("");

    const payload: WaitlistMetadata = {
      ...utmParams,
      ...(artistName.trim() ? { artist_name: artistName.trim() } : {}),
      ...(musicLink.trim() ? { music_link: musicLink.trim() } : {}),
    };

    const result = await joinWaitlist(trimmedEmail, payload);

    if (result.ok) {
      if (result.alreadyRegistered) {
        track("waitlist_signup", {
          status: "already_registered",
          ...utmParams,
        });
        setStatus("already_registered");
      } else {
        track("waitlist_signup", {
          status: "success",
          ...utmParams,
        });
        setStatus("success");
      }
    } else {
      track("waitlist_signup_error", {
        reason: result.error ?? "unknown",
        ...utmParams,
      });
      setStatus("error");
      setError(result.error ?? "Something went wrong. Please try again.");
    }
  }

  if (status === "already_registered") {
    return (
      <div
        role="status"
        className="rounded-xl border border-status-approved/40 bg-status-approved/10 p-6"
      >
        <p className="font-display text-xl font-bold text-ink">
          You are already on the waitlist
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          Your spot is saved. We will email you when your early access cohort
          opens.
        </p>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-xl border border-status-approved/40 bg-status-approved/10 p-6"
      >
        <p className="font-display text-xl font-bold text-ink">
          You are on the list for early access
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          Thanks for joining Soundgoose. We will reach out when your spot is
          ready.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="space-y-2">
        <label
          htmlFor="waitlist-email"
          className="block text-sm font-semibold text-ink"
        >
          Email address <span className="text-signal">*</span>
        </label>
        <input
          id="waitlist-email"
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email@example.com"
          required
          disabled={status === "submitting"}
          autoComplete="email"
          className="min-h-[48px] w-full rounded-lg border border-border-token bg-surface px-4 text-base text-ink placeholder:text-ink-muted/70 transition-colors focus:border-signal focus:outline-none"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="waitlist-artist-name"
          className="block text-sm font-semibold text-ink"
        >
          Artist or stage name{" "}
          <span className="font-normal text-ink-muted">(optional)</span>
        </label>
        <input
          id="waitlist-artist-name"
          name="artist_name"
          type="text"
          value={artistName}
          onChange={(e) => setArtistName(e.target.value)}
          placeholder="Your artist or project name"
          disabled={status === "submitting"}
          autoComplete="nickname"
          className="min-h-[48px] w-full rounded-lg border border-border-token bg-surface px-4 text-base text-ink placeholder:text-ink-muted/70 transition-colors focus:border-signal focus:outline-none"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="waitlist-music-link"
          className="block text-sm font-semibold text-ink"
        >
          Link to your music or profile{" "}
          <span className="font-normal text-ink-muted">(optional)</span>
        </label>
        <input
          id="waitlist-music-link"
          name="music_link"
          type="url"
          value={musicLink}
          onChange={(e) => setMusicLink(e.target.value)}
          placeholder="https://open.spotify.com/artist/..."
          disabled={status === "submitting"}
          className="min-h-[48px] w-full rounded-lg border border-border-token bg-surface px-4 text-base text-ink placeholder:text-ink-muted/70 transition-colors focus:border-signal focus:outline-none"
        />
        <p className="text-xs text-ink-muted">
          Spotify, Instagram, SoundCloud, or your current website.
        </p>
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="rounded-lg border border-status-review/40 bg-status-review/10 px-4 py-3 text-sm font-medium text-status-review"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg bg-action-btn px-6 text-base font-semibold text-white transition-colors hover:bg-action-btn-hover disabled:opacity-65"
      >
        {status === "submitting" ? "Joining..." : "Join Waitlist"}
      </button>

      <p className="text-xs leading-relaxed text-ink-muted">
        Free early Pro access for the first 100 artists. No spam.
      </p>
    </form>
  );
}
