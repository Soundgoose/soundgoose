"use client";

import { useState } from "react";

const FAQ_ITEMS = [
  {
    q: "What is SoundGoose?",
    a: "SoundGoose is a platform we are building for independent music artists, bringing together an Electronic Press Kit (EPK), music distribution and Artist Feed.",
  },
  {
    q: "Who is SoundGoose being built for?",
    a: "Independent singers, songwriters, musicians, producers and creators who want a dedicated home for their identity, their releases and the work behind their songs.",
  },
  {
    q: "What is an Electronic Press Kit?",
    a: "An Electronic Press Kit (EPK) is a clean, shareable introduction to who you are as an artist. It brings together your story, identity and selected music so people can get to know your work quickly.",
  },
  {
    q: "What is music distribution?",
    a: "Music distribution is how finished tracks move from the studio towards release. We are working on a distribution experience built with independent artists and release prep in mind.",
  },
  {
    q: "What is the SoundGoose Artist Feed?",
    a: "Artist Feed is our working name for a music-first social space focused on your creative process, separate from your finished release discography.",
  },
  {
    q: "Can artists share unfinished music and demos?",
    a: "Yes, that is the whole point of Artist Feed. It is being built for demos, unreleased ideas, verses, short singing or performance videos, production clips and rough experiments.",
  },
  {
    q: "Is SoundGoose available yet?",
    a: "Not yet. We are still building the MVP and it is not open to the public. Right now you can read about what is coming and join the waitlist.",
  },
  {
    q: "How can I join the waitlist?",
    a: 'Select "Join the Waitlist" and add your details. The first 100 artists get free early pro access.',
  },
  {
    q: "When will SoundGoose launch?",
    a: "We have not set a public launch date yet. Join the waitlist and we will let you know as soon as early access opens.",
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
