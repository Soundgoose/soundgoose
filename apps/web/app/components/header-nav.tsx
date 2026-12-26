"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMark } from "./brand-logo";
import { useTheme } from "./theme-provider";

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "epk", label: "EPK", href: "/#epk" },
  { id: "distribution", label: "Distribution", href: "/#distribution" },
  { id: "artist-feed", label: "Artist Feed", href: "/#artist-feed" },
  { id: "about", label: "About", href: "/#about" },
  { id: "resources", label: "Resources", href: "/#resources" },
] as const;

export function HeaderNav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { theme, mounted } = useTheme();
  const [moved, setMoved] = useState(false);
  const [onDarkStage, setOnDarkStage] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setMoved(y > 28);

      if (isHome) {
        const deal = document.getElementById("home");
        if (deal) {
          const rect = deal.getBoundingClientRect();
          const scrollable = Math.max(1, deal.offsetHeight - window.innerHeight);
          const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
          setOnDarkStage(progress > 0.06 && progress < 0.94);
        } else {
          setOnDarkStage(false);
        }
      } else {
        setOnDarkStage(false);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);

  useEffect(() => {
    if (!isHome) {
      setActiveId("");
      return;
    }

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -50% 0px", threshold: [0.1, 0.4, 0.7] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const isLightHeader = !onDarkStage;
  const useLightLogo = onDarkStage || (mounted && theme === "dark");

  return (
    <header
      className={`site-head ${moved ? "moved" : ""} ${isLightHeader ? "light" : ""}`}
    >
      <div className="nav-row">
        <Link
          href={isHome ? "#home" : "/"}
          aria-label="SoundGoose home"
          className="brand"
          onClick={() => setMenuOpen(false)}
        >
          <BrandMark
            size={36}
            forceVariant={useLightLogo ? "light" : "dark"}
            priority
          />
          <span>SoundGoose</span>
        </Link>

        <nav
          aria-label="Primary"
          className={`rail glass ${menuOpen ? "open" : ""}`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = isHome && activeId === item.id;
            return (
              <Link
                key={item.id}
                href={isHome ? `#${item.id}` : item.href}
                aria-current={isActive ? "true" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="nav-tools">
          <Link href="/waitlist" className="btn pearl">
            Join Waitlist
          </Link>

          <button
            type="button"
            className="glass mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {menuOpen ? (
                <>
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
