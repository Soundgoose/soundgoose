"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatedThemeToggler } from "./animated-theme-toggler";
import { InlineBrandMark } from "./brand-logo";
import { NavMusicPlayer } from "./nav-music-player";
import { useTheme } from "./theme-provider";

interface SubLink {
  label: string;
  description: string;
  href: string;
}

interface NavGroup {
  id: "features" | "resources";
  label: string;
  items: SubLink[];
}

const FEATURES_GROUP: NavGroup = {
  id: "features",
  label: "Features",
  items: [
    {
      label: "E-Press Kit",
      description: "Bio, photos, and tracks in one link.",
      href: "/features/epk",
    },
    {
      label: "Artist Feed",
      description: "Demos, voice notes, and studio updates.",
      href: "/features/artist-feed",
    },
    {
      label: "Collabs",
      description: "Find artists and producers to build with.",
      href: "/features/collab",
    },
    {
      label: "Distribute",
      description: "Prep masters, art, and metadata for release.",
      href: "/features/distribute",
    },
  ],
};

const RESOURCES_GROUP: NavGroup = {
  id: "resources",
  label: "Resources",
  items: [
    {
      label: "Blogs",
      description: "Guides for releasing music independently.",
      href: "/blogs",
    },
    {
      label: "Newsletter",
      description: "Launch updates and product notes.",
      href: "/newsletter",
    },
  ],
};

const NAV_GROUPS: NavGroup[] = [FEATURES_GROUP, RESOURCES_GROUP];

export function HeaderNav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { theme, mounted } = useTheme();
  const [moved, setMoved] = useState(false);
  const [onDarkStage, setOnDarkStage] = useState(false);
  const [showNavCta, setShowNavCta] = useState(!isHome);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<
    "features" | "resources" | null
  >(null);
  const [introAnimating, setIntroAnimating] = useState(true);
  const navRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroAnimating(false), 2600);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const deal = isHome ? document.getElementById("home") : null;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const nextMoved = y > 28;
      setMoved((prev) => (prev === nextMoved ? prev : nextMoved));

      if (deal) {
        const scrollable = Math.max(1, deal.offsetHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, y / scrollable));
        const nextDark = progress > 0.06 && progress < 0.94;
        setOnDarkStage((prev) => (prev === nextDark ? prev : nextDark));
        const nextShowCta = y > 110;
        setShowNavCta((prev) => (prev === nextShowCta ? prev : nextShowCta));
      } else {
        setOnDarkStage((prev) => (prev ? false : prev));
        setShowNavCta((prev) => (prev ? prev : true));
      }
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [isHome]);

  // Close dropdown & mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setOpenDropdown(null);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleGroupEnter = (id: "features" | "resources") => {
    if (typeof window !== "undefined" && window.innerWidth <= 940) return;
    clearCloseTimer();
    setOpenDropdown(id);
  };

  const handleGroupLeave = () => {
    if (typeof window !== "undefined" && window.innerWidth <= 940) return;
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 120);
  };

  const closeAll = () => {
    setMenuOpen(false);
    setOpenDropdown(null);
  };

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    closeAll();
    if (isHome) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const isLightHeader = !onDarkStage;
  const useLightLogo = onDarkStage || (mounted && theme === "dark");

  const homeActive = pathname === "/";
  const aboutActive = pathname === "/about" || pathname.startsWith("/about/");

  return (
    <header
      className={`site-head ${moved ? "moved" : ""} ${isLightHeader ? "light" : ""}`}
    >
      <div className="nav-row">
        <Link
          href="/"
          aria-label="Soundgoose home"
          className={`brand ${introAnimating ? "brand-intro" : ""}`}
          onClick={handleHomeClick}
        >
          <InlineBrandMark forceVariant={useLightLogo ? "light" : "dark"} />
          <span style={{ color: useLightLogo ? "#EDF8FF" : "#12263B" }}>
            So<span style={{ color: "#008FC8" }}>u</span>ndgoose
          </span>
        </Link>

        <nav
          ref={navRef}
          aria-label="Primary"
          className={`rail glass ${menuOpen ? "open" : ""}`}
        >
          <Link
            href="/"
            aria-current={homeActive ? "page" : undefined}
            onClick={handleHomeClick}
          >
            Home
          </Link>

          {NAV_GROUPS.map((group) => {
            const isOpen = openDropdown === group.id;
            const isGroupActive = group.items.some(
              (item) =>
                pathname === item.href || pathname.startsWith(`${item.href}/`),
            );

            return (
              <div
                key={group.id}
                className={`rail-group ${isOpen ? "open" : ""}`}
                onMouseEnter={() => handleGroupEnter(group.id)}
                onMouseLeave={handleGroupLeave}
              >
                <button
                  type="button"
                  className="rail-trigger"
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  data-active={isGroupActive ? "true" : undefined}
                  onClick={() =>
                    setOpenDropdown((prev) =>
                      prev === group.id ? null : group.id,
                    )
                  }
                >
                  <span>{group.label}</span>
                  <svg
                    className="rail-chevron"
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                <div
                  className="rail-dropdown"
                  role="menu"
                  aria-label={`${group.label} menu`}
                >
                  {group.items.map((item) => {
                    const isItemActive = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        role="menuitem"
                        aria-current={isItemActive ? "page" : undefined}
                        className="rail-sublink"
                        onClick={closeAll}
                      >
                        <span className="rail-sublink-title">{item.label}</span>
                        <span className="rail-sublink-desc">
                          {item.description}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}

          <Link
            href="/about"
            aria-current={aboutActive ? "page" : undefined}
            onClick={closeAll}
          >
            About Us
          </Link>
        </nav>

        <div className={`nav-tools ${showNavCta ? "has-cta" : "cta-hidden"}`}>
          <NavMusicPlayer />
          <AnimatedThemeToggler className="glass" />

          <Link
            href="/waitlist"
            className="btn hero-cta-pop nav-cta"
            tabIndex={showNavCta ? undefined : -1}
            aria-hidden={!showNavCta || undefined}
          >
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
