import { Preloader } from "./components/preloader";
import { HeroDeal } from "./components/hero-deal";
import { JourneySection } from "./components/journey-section";
import { FaqSection } from "./components/faq-section";

export default function HomePage() {
  return (
    <main>
      <Preloader />
      <HeroDeal />
      <JourneySection />

      {/* About Soundgoose */}
      <section id="about" className="wrap story">
        <div>
          <span className="kicker">About Soundgoose</span>
          <h2>
            An artist is <span>more</span> than their latest release.
          </h2>
        </div>

        <div className="words">
          <p>
            Every artist has a story that goes beyond the songs they put out.
            From the first unfinished demo to the final recording, from late
            night experiments to collaborations, all of it shapes who you are as
            an artist.
          </p>
          <p>
            We are building Soundgoose around that whole journey, giving you a
            place to show up, put your music out there and share what you make.
          </p>
          <details>
            <summary>
              <span>The bigger vision</span>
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
            <p>
              Building a life in music takes a lot more than uploading a track.
              It means finding opportunities, meeting the right people, sharing
              ideas and building an audience over time. We are looking at how to
              bring more of those pieces closer together for independent artists.
            </p>
          </details>
        </div>
      </section>

      {/* Blog & resources */}
      <section id="resources" className="wrap">
        <div className="learn">
          <div>
            <span className="kicker">Blog &amp; resources</span>
            <h2>
              Notes from <em>the music world.</em>
            </h2>
            <p>
              Ideas and insights for independent artists navigating their music
              journey.
            </p>
          </div>
          <a
            className="btn soft"
            href="https://soundgoose.com/blog"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit Blog
          </a>
        </div>
      </section>

      <FaqSection />
    </main>
  );
}
