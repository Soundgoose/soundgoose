"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { joinWaitlist } from "../actions";
import { INTEREST_OPTIONS, normalizeInterest } from "./interests";
import { validateMusicLink } from "./music-link";

interface WaitlistFormProps {
  initialInterest?: string;
}

const OTHER_ROLE = "Other (Please specify)";
const ROLE_OPTIONS = [
  "Music Producer",
  "DJ",
  "Singer",
  "Songwriter",
  "Band / Duo",
  OTHER_ROLE,
] as const;

export function WaitlistForm({ initialInterest }: WaitlistFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [otherRole, setOtherRole] = useState("");
  const [interest, setInterest] = useState<string>(
    () => normalizeInterest(initialInterest) || "Full Platform",
  );
  const [musicLink, setMusicLink] = useState("");
  const [consent, setConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "success" | "already">("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError("Please enter your name or artist name.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!role) {
      setError("Please select your role.");
      return;
    }
    if (role === OTHER_ROLE && !otherRole.trim()) {
      setError("Please specify your role.");
      return;
    }
    const linkValidation = validateMusicLink(musicLink);
    if (!linkValidation.ok) {
      setError(linkValidation.error);
      return;
    }
    if (!consent) {
      setError("Please confirm the privacy policy notice to continue.");
      return;
    }

    setSubmitting(true);
    try {
      const resolvedRole = role === OTHER_ROLE ? otherRole.trim() : role;
      const result = await joinWaitlist(email, {
        artist_name: name.trim(),
        music_link: linkValidation.value || undefined,
        utm_content:
          [resolvedRole, interest].filter(Boolean).join(" | ") || undefined,
      });

      if (!result.ok) {
        setError(result.error ?? "Something went wrong. Please try again.");
      } else if (result.alreadyRegistered) {
        setStatus("already");
      } else {
        setStatus("success");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (status === "success" || status === "already") {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-5 p-8 sm:p-10"
        style={{
          border: "1px solid var(--line)",
          borderRadius: "28px",
          background: "color-mix(in srgb, var(--paper) 96%, white)",
          boxShadow: "var(--shine), 0 10px 40px #12263b08",
        }}
      >
        <span className="kicker" style={{ color: "var(--success)" }}>
          {status === "already" ? "Already registered" : "Waitlist confirmed"}
        </span>
        <h2
          style={{
            fontSize: "clamp(1.85rem, 3vw, 2.4rem)",
            fontWeight: 390,
            letterSpacing: "-0.045em",
            lineHeight: 1.08,
          }}
        >
          {status === "already"
            ? "You are already on the list."
            : "Welcome to Soundgoose."}
        </h2>
        <p
          style={{
            color: "var(--secondary)",
            fontSize: "1.05rem",
            lineHeight: 1.55,
          }}
        >
          {status === "already"
            ? `We already have ${email.trim()} saved for early access updates.`
            : `We have saved ${email.trim()}. We will reach out as soon as early access opens.`}
        </p>
        <Link href="/" className="btn soft mt-2">
          Back to home
        </Link>
      </div>
    );
  }

  const inputStyle = {
    width: "100%",
    height: "48px",
    marginTop: "6px",
    padding: "12px 15px",
    fontSize: "1rem",
    fontWeight: 400,
    color: "var(--ink)",
    background: "color-mix(in srgb, var(--ink) 3%, transparent)",
    border: "1px solid var(--line)",
    borderRadius: "14px",
    display: "block",
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-4 p-7 sm:p-10"
      style={{
        border: "1px solid var(--line)",
        borderRadius: "28px",
        background: "color-mix(in srgb, var(--paper) 96%, white)",
        boxShadow: "var(--shine), 0 10px 40px #12263b08",
      }}
    >
      <label htmlFor="wl-name" style={{ fontSize: "0.92rem", fontWeight: 440 }}>
        Name
        <input
          id="wl-name"
          name="name"
          type="text"
          required
          disabled={submitting}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name or artist name"
          style={inputStyle}
        />
      </label>

      <label
        htmlFor="wl-email"
        style={{ fontSize: "0.92rem", fontWeight: 440 }}
      >
        Email address
        <input
          id="wl-email"
          name="email"
          type="email"
          required
          disabled={submitting}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          style={inputStyle}
        />
      </label>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label
          htmlFor="wl-role"
          style={{ fontSize: "0.92rem", fontWeight: 440 }}
        >
          I am a...
          <span className="relative mt-1.5 block">
            <select
              id="wl-role"
              name="role"
              required
              disabled={submitting}
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{
                ...inputStyle,
                marginTop: 0,
                appearance: "none",
                paddingRight: "38px",
              }}
            >
              <option value="">Select role</option>
              {ROLE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2"
              style={{ color: "var(--secondary)" }}
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </label>

        <label
          htmlFor="wl-interest"
          style={{ fontSize: "0.92rem", fontWeight: 440 }}
        >
          Most interested in (optional)
          <span className="relative mt-1.5 block">
            <select
              id="wl-interest"
              name="interest"
              disabled={submitting}
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              style={{
                ...inputStyle,
                marginTop: 0,
                appearance: "none",
                paddingRight: "38px",
              }}
            >
              {INTEREST_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2"
              style={{ color: "var(--secondary)" }}
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </label>
      </div>

      {role === OTHER_ROLE && (
        <label
          htmlFor="wl-role-other"
          style={{ fontSize: "0.92rem", fontWeight: 440 }}
        >
          Specify your role
          <input
            id="wl-role-other"
            name="role_other"
            type="text"
            required
            disabled={submitting}
            value={otherRole}
            onChange={(e) => setOtherRole(e.target.value)}
            placeholder="e.g. Mixing engineer, vocalist, manager"
            style={inputStyle}
          />
        </label>
      )}

      <label htmlFor="wl-link" style={{ fontSize: "0.92rem", fontWeight: 440 }}>
        Music or social link (optional)
        <input
          id="wl-link"
          name="music_link"
          type="url"
          disabled={submitting}
          value={musicLink}
          onChange={(e) => setMusicLink(e.target.value)}
          placeholder="https://open.spotify.com/..."
          style={inputStyle}
        />
      </label>

      <label
        htmlFor="wl-consent"
        className="flex items-start gap-3 py-1"
        style={{
          fontSize: "0.92rem",
          color: "var(--secondary)",
          lineHeight: 1.45,
        }}
      >
        <input
          id="wl-consent"
          type="checkbox"
          checked={consent}
          disabled={submitting}
          onChange={(e) => setConsent(e.target.checked)}
          style={{
            accentColor: "#006a96",
            width: "18px",
            height: "18px",
            marginTop: "2px",
            flexShrink: 0,
          }}
        />
        <span>
          I agree to receive early access updates from Soundgoose under the
          Privacy Policy.
        </span>
      </label>

      {error && (
        <p
          role="alert"
          style={{
            color: "var(--error)",
            background: "var(--error-bg)",
            border:
              "1px solid color-mix(in srgb, var(--error) 35%, transparent)",
            borderRadius: "14px",
            padding: "12px 16px",
            fontSize: "0.92rem",
          }}
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="btn hero-cta-pop mt-1 w-full"
      >
        {submitting ? "Submitting..." : "Join the Waitlist"}
      </button>
    </form>
  );
}
