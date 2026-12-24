import Link from "next/link";
import { BrandLogo } from "./brand-logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border-token bg-surface-secondary">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex flex-col gap-3">
          <Link
            href="/"
            className="inline-flex w-fit items-center rounded-md"
            aria-label="Soundgoose home"
          >
            <BrandLogo width={144} height={36} />
          </Link>
          <p className="text-sm text-ink-muted">
            Built for independent artists. From unfinished demo to release.
          </p>
        </div>

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-sm font-medium"
          >
            <Link
              href="/#features"
              className="min-h-[44px] inline-flex items-center text-ink-muted transition-colors hover:text-ink"
            >
              Features
            </Link>
            <Link
              href="/#faq"
              className="min-h-[44px] inline-flex items-center text-ink-muted transition-colors hover:text-ink"
            >
              FAQ
            </Link>
            <Link
              href="/waitlist"
              className="min-h-[44px] inline-flex items-center text-action-link font-semibold transition-opacity hover:opacity-80"
            >
              Join Waitlist
            </Link>
          </nav>

          <div
            className="flex items-center gap-2 border-t border-border-token pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6"
            aria-label="Social links"
          >
            <a
              href="https://www.instagram.com/soundgoosemusic"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Soundgoose on Instagram"
              title="Instagram"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface hover:text-ink"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://x.com/soundgoosemusic"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Soundgoose on X"
              title="X (Twitter)"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface hover:text-ink"
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-border-token">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 text-xs text-ink-muted sm:px-6 lg:px-8">
          <p>&copy; {new Date().getFullYear()} Soundgoose</p>
          <p>soundgoose.com</p>
        </div>
      </div>
    </footer>
  );
}
