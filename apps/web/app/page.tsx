import Link from "next/link";
import { HeroDeal } from "./components/hero-deal";
import { JourneySection } from "./components/journey-section";
import { FaqSection } from "./components/faq-section";
import { Highlighter } from "./components/highlighter";
import { CookieConsent } from "./components/cookie-consent";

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
              Notes from{" "}
              <Highlighter
                action="underline"
                color="#008fc8"
                strokeWidth={2}
                delay={200}
              >
                <em>the music world.</em>
              </Highlighter>
            </h2>
            <p>
              Ideas and insights for independent artists navigating their music
              journey.
            </p>
          </div>
          <Link className="btn soft" href="/blog">
            Visit Blog
          </Link>
        </div>
      </section>

      <FaqSection />
      <CookieConsent />
    </main>
  );
}
