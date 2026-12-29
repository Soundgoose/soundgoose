"use client";

import { useState } from "react";

export interface FaqItem {
  q: string;
  a: string;
}

const DEFAULT_FAQ_ITEMS: readonly FaqItem[] = [
  {
    q: "What is Soundgoose?",
    a: "A platform for independent artists combining an E-Press Kit, Distribute, Collabs, and an Artist Feed.",
  },
  {
    q: "Who is it for?",
    a: "Independent singers, songwriters, producers, and musicians who want one home for their identity and releases.",
  },
  {
    q: "What is an E-Press Kit?",
    a: "A clean, shareable E-Press Kit with your bio, press photos, and top tracks in one link.",
  },
  {
    q: "What is Distribute?",
    a: "How finished tracks reach streaming platforms. We are building a simpler, artist-first release flow.",
  },
  {
    q: "What is the Artist Feed?",
    a: "A music-first space to share demos, rough mixes, and work-in-progress ideas separately from your releases.",
  },
  {
    q: "When can I join?",
    a: "We are still building. Join the waitlist now—the first 100 artists get free early pro access.",
  },
];

interface FaqSectionProps {
  items?: readonly FaqItem[];
  id?: string;
}

export function FaqSection({
  items = DEFAULT_FAQ_ITEMS,
  id = "faq",
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id={id} className="wrap questions">
      <div>
        <span className="kicker">FAQ</span>
        <h2>
          Questions,
          <br />
          <span>answered.</span>
        </h2>
      </div>

      <div>
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <details key={item.q} open={isOpen}>
              <summary
                onClick={(e) => {
                  e.preventDefault();
                  setOpenIndex(isOpen ? -1 : idx);
                }}
              >
                <span>{item.q}</span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p>{item.a}</p>
            </details>
          );
        })}
      </div>
    </section>
  );
}
