import { HeroDeal } from "./components/hero-deal";
import { JourneySection } from "./components/journey-section";
import { FaqSection } from "./components/faq-section";

export default function HomePage() {
  return (
    <main>
      <HeroDeal />
      <JourneySection />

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
