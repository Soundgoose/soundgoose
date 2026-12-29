"use client";

import { useState } from "react";

const FAQ_ITEMS = [
  {
    q: "What is Soundgoose?",
    a: "A platform for independent artists combining an EPK, music distribution, collaborations, and an Artist Feed.",
  },
  {
    q: "Who is it for?",
    a: "Independent singers, songwriters, producers, and musicians who want one home for their identity and releases.",
  },
  {
    q: "What is an EPK?",
    a: "A clean, shareable Electronic Press Kit with your bio, press photos, and top tracks in one link.",
  },
  {
    q: "What is music distribution?",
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
] as const;

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="wrap questions">
      <div>
        <span className="kicker">FAQ</span>
        <h2>
          Questions,
          <br />
          <span>answered.</span>
        </h2>
      </div>

      <div>
        {FAQ_ITEMS.map((item, idx) => {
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
