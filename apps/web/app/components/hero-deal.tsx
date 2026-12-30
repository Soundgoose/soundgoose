"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { DiaTextReveal } from "./dia-text-reveal";
import { Highlighter } from "./highlighter";

const STRIP_COUNT = 6;
const HALF_STRIPS = STRIP_COUNT / 2;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smoothstep = (t: number) => t * t * (3 - 2 * t);

interface CardItem {
  label: string;
  description: string;
  href: string;
  icon: "badge" | "disc" | "wave" | "orbit";
  badge?: string;
}

const CARDS: CardItem[] = [
  {
    label: "Electronic Press Kit",
    description: "Your story, identity and selected music in one place.",
    href: "/features/epk",
    icon: "badge",
  },
  {
    label: "Artist Feed",
    description: "Share rough demos, verses and the work behind your songs.",
    href: "/features/artist-feed",
    icon: "wave",
  },
  {
    label: "Collabs",
    description: "Find artists, producers and songwriters to build with.",
    href: "/features/collab",
    icon: "orbit",
  },
  {
    label: "Distribute",
    description: "Prepare to take your music from the studio to release.",
    href: "/features/distribute",
    icon: "disc",
    badge: "Coming Soon",
  },
];

function CardIcon({ icon }: { icon: CardItem["icon"] }) {
  if (icon === "badge") {
    return (
      <svg
        viewBox="0 0 28 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <rect x="4" y="3" width="20" height="22" rx="4" />
        <circle cx="14" cy="11" r="3.2" />
        <path
          d="M8.5 20c1.2-2.4 3.2-3.4 5.5-3.4s4.3 1 5.5 3.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (icon === "disc") {
    return (
      <svg
        viewBox="0 0 28 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <circle cx="14" cy="14" r="10.5" />
        <circle cx="14" cy="14" r="3.5" />
        <path
          d="M14 6.5a7.5 7.5 0 0 1 7.5 7.5"
          strokeLinecap="round"
          opacity="0.65"
        />
      </svg>
    );
  }
  if (icon === "wave") {
    return (
      <svg
        viewBox="0 0 28 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 14h2.5l2.5-6 3 12 3-9 2.5 6 2.5-3h6" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <circle cx="14" cy="14" r="9.5" opacity="0.55" />
      <ellipse
        cx="14"
        cy="14"
        rx="11.5"
        ry="4.5"
        transform="rotate(-24 14 14)"
      />
      <circle cx="23" cy="10" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function CardFaceContent({ card }: { card: CardItem }) {
  return (
    <div className="deal-face">
      <div className="deal-face-head">
        <span className="deal-face-title">
          <span>{card.label}</span>
          {card.badge && <span className="deal-chip">{card.badge}</span>}
        </span>
        <CardIcon icon={card.icon} />
      </div>
      <p>{card.description}</p>
    </div>
  );
}

function CardComposite({ card }: { card: CardItem }) {
  return (
    <div className="absolute inset-0">
      <CardFaceContent card={card} />
      <div
        className="absolute inset-0"
        style={{
          ["--deal-bg" as string]: "var(--tint)",
          ["--deal-ink" as string]: "var(--tint-ink)",
          ["--deal-mute" as string]:
            "color-mix(in srgb, var(--tint-ink) 78%, transparent)",
          maskImage:
            "radial-gradient(circle at 100% 0%, #000 calc(var(--fill, 0) * 150% - 40%), transparent calc(var(--fill, 0) * 150%))",
          WebkitMaskImage:
            "radial-gradient(circle at 100% 0%, #000 calc(var(--fill, 0) * 150% - 40%), transparent calc(var(--fill, 0) * 150%))",
        }}
      >
        <CardFaceContent card={card} />
      </div>
      <span
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--shade)", opacity: "var(--sh, 0)" }}
      />
      <span
        className="pointer-events-none absolute inset-0"
        style={{
          background: "linear-gradient(270deg, var(--shade), transparent 45%)",
          opacity: "var(--edge-r, 0)",
        }}
      />
      <span
        className="pointer-events-none absolute inset-0"
        style={{
          background: "linear-gradient(90deg, var(--shade), transparent 45%)",
          opacity: "var(--edge-l, 0)",
        }}
      />
    </div>
  );
}

function StripCurl({
  card,
  side,
  k,
}: {
  card: CardItem;
  side: 1 | -1;
  k: number;
}) {
  const o = side > 0 ? 0.5 + k / STRIP_COUNT : 0.5 - (k + 1) / STRIP_COUNT;
  const l = 1 - o - 1 / STRIP_COUNT;
  const insetPct = (val: number) => `calc(${(val * 100).toFixed(3)}% - 1px)`;
  const rotate =
    side > 0
      ? `rotateY(calc(var(--r, 0) * ${k === 0 ? 0.5 : 1}deg))`
      : `rotateY(calc(var(--l, 0) * ${k === 0 ? -0.5 : -1}deg))`;

  return (
    <div
      className="absolute top-0 h-full [transform-style:preserve-3d]"
      style={{
        width: k === 0 ? `${100 / STRIP_COUNT}%` : "100%",
        ...(side > 0
          ? { left: k === 0 ? "50%" : "100%", transformOrigin: "0 50%" }
          : { right: k === 0 ? "50%" : "100%", transformOrigin: "100% 50%" }),
        transform: rotate,
      }}
    >
      <div
        className="absolute top-0 h-full overflow-hidden"
        style={{
          left: `${(-o * STRIP_COUNT * 100).toFixed(3)}%`,
          width: `${STRIP_COUNT * 100}%`,
          borderRadius: "var(--radius)",
          clipPath: `inset(0 ${insetPct(l)} 0 ${insetPct(o)})`,
        }}
      >
        <CardComposite card={card} />
      </div>
      {k + 1 < HALF_STRIPS && (
        <div className="absolute inset-0 [transform-style:preserve-3d]">
          <StripCurl card={card} side={side} k={k + 1} />
        </div>
      )}
    </div>
  );
}

export function HeroDeal() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const cardEls = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-card]"),
    );
    const lightEl = stage.querySelector<HTMLElement>("[data-light]");
    const introEl = stage.querySelector<HTMLElement>("[data-intro]");

    if (reduced) {
      section.style.removeProperty("height");
      stage.style.setProperty("--p", "0");
      stage.style.setProperty("--form", "0");
      stage.style.removeProperty("perspective");
      stage.dataset.started = "false";
      if (introEl) introEl.inert = false;
      for (const el of cardEls) {
        el.removeAttribute("style");
        const flat = el.children[1] as HTMLElement | undefined;
        if (flat) flat.style.visibility = "";
      }
      return;
    }

    const columns = 2;
    const aspect = 0.6;
    const length = 3.6;
    const curl = 100;
    const headroom = 0.16;
    const footroom = 0.12;
    const count = cardEls.length;

    let rafId = 0;
    let lastTime = performance.now();
    let progress = -1;
    let width = 0;
    let height = 0;
    let sectionTop = 0;
    let sectionScrollable = 1;
    let cardSize = { w: 0, h: 0 };
    let targets: Array<{ x: number; y: number }> = [];
    let panMax = 0;
    let sides: number[] = [];
    let bounds = { x: 0, y: 0, w: 0, h: 0 };
    const glow = { x: 0, y: 0, tx: 0, ty: 0, lastGx: "", lastGy: "" };
    const cardState = cardEls.map(() => ({
      vis: "",
      pe: "",
      stripDisp: "",
      flatVis: "",
    }));
    let lastPStr = "";
    let lastFormStr = "";
    let dirty = true;
    let running = false;
    let inView = true;

    const measure = () => {
      dirty = true;
      width = stage.clientWidth;
      height = stage.clientHeight;
      const isNarrow = width < 640 || height < 515;
      const cols = isNarrow ? 1 : Math.min(columns, count);
      const rows = Math.ceil(count / cols);
      const gap = isNarrow ? 14 : Math.min(22, Math.max(12, width * 0.014));
      const maxW = Math.min(width * 0.9, 1100);
      const availH = height * (1 - headroom - footroom);
      const w = isNarrow
        ? Math.min(maxW, 520)
        : Math.min(
            (maxW - gap * (cols - 1)) / cols,
            (availH - gap * (rows - 1)) / rows / aspect,
          );
      cardSize = { w, h: w * aspect };

      const gridW = cols * w + (cols - 1) * gap;
      const gridH = rows * cardSize.h + (rows - 1) * gap;
      panMax = Math.max(0, gridH - availH);
      const topY =
        height * headroom + Math.max(0, (availH - gridH) / 2) - height / 2;

      sides = cardEls.map((_, idx) =>
        cols === 1 ? (idx % 2 ? 1 : -1) : idx % cols < cols / 2 ? -1 : 1,
      );
      targets = cardEls.map((_, idx) => {
        const r = Math.floor(idx / cols);
        const c = idx % cols;
        return {
          x: -gridW / 2 + c * (w + gap) + w / 2,
          y: topY + r * (cardSize.h + gap) + cardSize.h / 2,
        };
      });
      bounds = { x: -gridW / 2, y: topY, w: gridW, h: gridH };

      cardEls.forEach((el) => {
        el.style.width = `${w}px`;
        el.style.height = `${cardSize.h}px`;
        el.style.margin = `${-cardSize.h / 2}px 0 0 ${-w / 2}px`;
      });
      stage.style.perspective = `${Math.max(900, width * 1.1)}px`;
      section.style.height = `calc(${length} * 100svh + ${Math.round(panMax * 1.6)}px)`;
      const rect = section.getBoundingClientRect();
      sectionTop = rect.top + window.scrollY;
      sectionScrollable = Math.max(1, rect.height - height);
    };

    const paint = () => {
      const pStr = progress.toFixed(4);
      if (pStr !== lastPStr) {
        lastPStr = pStr;
        stage.style.setProperty("--p", pStr);
      }
      const start = 0.04;
      const dur = count > 1 ? (0.8 - start) / (1 + (count - 1) * 0.32) : 0.76;
      const stagger = dur * 0.32;
      const panT = clamp01(
        (progress - (start + dur * 0.8)) / (0.95 - (start + dur * 0.8)),
      );
      const pan = panMax * smoothstep(panT);
      stage.style.setProperty("--pan", pan.toFixed(1));

      let form = 0;
      cardEls.forEach((el, idx) => {
        const tgt = targets[idx] ?? { x: 0, y: 0 };
        const side = sides[idx] ?? 1;
        const raw = (progress - start - idx * stagger) / dur;
        const u = clamp01(raw);
        const eased = 1 - Math.pow(1 - u, 1.45);
        const inv = 1 - eased;

        const p0 = {
          x: tgt.x + side * width * 0.2,
          y: height / 2 + cardSize.h * 0.75 + height * 0.08,
        };
        const p1 = {
          x: tgt.x + side * width * 0.03,
          y: tgt.y - pan + height * 0.3,
        };
        const p2 = { x: tgt.x, y: tgt.y - pan };

        const x =
          inv * inv * p0.x + 2 * inv * eased * p1.x + eased * eased * p2.x;
        const y =
          inv * inv * p0.y + 2 * inv * eased * p1.y + eased * eased * p2.y;
        const z = Math.sin(Math.PI * u) * 140;
        const k = Math.pow(1 - u, 1.5);
        const rx = 28 * k;
        const ry = -side * 62 * Math.pow(k, 1.3);
        const rz = -side * 58 * Math.pow(k, 1.2);

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
        const st = cardState[idx]!;
        const nextVis = u <= 0 ? "hidden" : "visible";
        if (st.vis !== nextVis) {
          st.vis = nextVis;
          el.style.visibility = nextVis;
        }

        const curlAmt = curl * Math.pow(1 - u, 1.2);
        const openAngle = curlAmt / HALF_STRIPS;
        const closedAngle = (curlAmt * 0.08) / HALF_STRIPS;
        const flatReady = curlAmt < 0.25;

        const nextPe = flatReady ? "auto" : "none";
        if (st.pe !== nextPe) {
          st.pe = nextPe;
          el.style.pointerEvents = nextPe;
        }
        const stripsEl = el.children[0] as HTMLElement;
        const flatEl = el.children[1] as HTMLElement;
        const nextStripDisp = flatReady || u <= 0 ? "none" : "";
        if (st.stripDisp !== nextStripDisp) {
          st.stripDisp = nextStripDisp;
          stripsEl.style.display = nextStripDisp;
        }
        const nextFlatVis = flatReady ? "" : "hidden";
        if (st.flatVis !== nextFlatVis) {
          st.flatVis = nextFlatVis;
          flatEl.style.visibility = nextFlatVis;
        }

        el.style.setProperty(
          "--r",
          (side < 0 ? openAngle : closedAngle).toFixed(3),
        );
        el.style.setProperty(
          "--l",
          (side < 0 ? closedAngle : openAngle).toFixed(3),
        );
        const faceDot =
          Math.cos((ry * Math.PI) / 180) * Math.cos((rx * Math.PI) / 180);
        el.style.setProperty(
          "--sh",
          (0.35 * (1 - faceDot * faceDot)).toFixed(3),
        );
        const edgeShade = Math.min(0.32, curlAmt / 320).toFixed(3);
        el.style.setProperty("--edge-r", side < 0 ? edgeShade : "0");
        el.style.setProperty("--edge-l", side < 0 ? "0" : edgeShade);
        const fill =
          smoothstep(clamp01(u / 0.55)) *
          (1 - smoothstep(clamp01((raw - 0.95) / 0.4)));
        el.style.setProperty("--fill", fill.toFixed(3));
        form += smoothstep(clamp01((u - 0.6) / 0.4)) / count;
      });

      const formStr = form.toFixed(3);
      if (formStr !== lastFormStr) {
        lastFormStr = formStr;
        stage.style.setProperty("--form", formStr);
      }
      const started = progress > 0.105;
      if (stage.dataset.started !== String(started)) {
        stage.dataset.started = String(started);
        if (introEl) introEl.inert = started;
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const targetP = clamp01(
        (window.scrollY - sectionTop) / sectionScrollable,
      );
      if (dirty || Math.abs(progress - targetP) > 1e-4) {
        progress =
          progress < 0
            ? targetP
            : progress + (targetP - progress) * (1 - Math.exp(-dt * 7));
        paint();
        dirty = false;
      }

      const easeGlow = 1 - Math.exp(-dt * 6);
      glow.x += (glow.tx - glow.x) * easeGlow;
      glow.y += (glow.ty - glow.y) * easeGlow;
      if (lightEl) {
        const gx = `${(width / 2 + glow.x).toFixed(1)}px`;
        const gy = `${(height / 2 + glow.y).toFixed(1)}px`;
        if (gx !== glow.lastGx) {
          glow.lastGx = gx;
          lightEl.style.setProperty("--gx", gx);
        }
        if (gy !== glow.lastGy) {
          glow.lastGy = gy;
          lightEl.style.setProperty("--gy", gy);
        }
      }

      const keepGoing =
        Math.abs(targetP - progress) > 1e-4 ||
        Math.abs(glow.tx - glow.x) + Math.abs(glow.ty - glow.y) > 0.5;
      if (inView && keepGoing) {
        rafId = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const wake = () => {
      if (running || !inView) return;
      running = true;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = Boolean(entry?.isIntersecting);
        wake();
      },
      { rootMargin: "100px" },
    );
    io.observe(section);

    measure();
    const ro = new ResizeObserver(() => {
      measure();
      wake();
    });
    ro.observe(stage);

    const onPointerMove = (e: PointerEvent) => {
      if (progress < 0.18 || e.pointerType === "touch") return;
      const rect = stage.getBoundingClientRect();
      glow.tx = e.clientX - rect.left - rect.width / 2;
      glow.ty = e.clientY - rect.top - rect.height / 2;
      wake();
    };
    const onPointerLeave = () => {
      glow.tx = 0;
      glow.ty = bounds.y + bounds.h / 2;
      wake();
    };
    onPointerLeave();

    window.addEventListener("scroll", wake, { passive: true });
    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerleave", onPointerLeave);
    wake();

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", wake);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [reduced]);

  const scrollToJourney = () => {
    const target = document.getElementById("journey");
    if (target) {
      target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    }
  };

  return (
    <section ref={sectionRef} id="home" className="deal">
      <div
        ref={stageRef}
        className="stage"
        style={{
          ["--tint" as string]: "#006a96",
          ["--tint-ink" as string]: "#fdfbf5",
          ["--shade" as string]: "#06111d",
          ["--radius" as string]: "24px",
          ["--p" as string]: 0,
          ["--form" as string]: 0,
          ["--pan" as string]: 0,
        }}
      >
        <div className="deal-backdrop" aria-hidden="true">
          <div className="deal-light" />
          <div className="deal-fade" />
        </div>

        {/* Hero intro */}
        <div className="intro center" data-intro="">
          <div className="hero-copy">
            <h1 className="hero-headline">
              <span className="hero-line">
                <DiaTextReveal
                  text="Your music journey"
                  textColor="var(--ink)"
                  colors={["#008fc8", "#5ec4ee", "#a4b3ec", "#006a96"]}
                  duration={1.35}
                  delay={0.08}
                />
              </span>
              <span className="hero-line">
                <em>
                  <DiaTextReveal
                    text="deserves more."
                    textColor="var(--blue)"
                    colors={["#5ec4ee", "#a4b3ec", "#008fc8", "#006a96"]}
                    duration={1.45}
                    delay={0.28}
                  />
                </em>
              </span>
            </h1>
            <p className="hero-sub">
              A home for{" "}
              <Highlighter
                action="highlight"
                color="rgba(0, 143, 200, 0.2)"
                delay={650}
                isView={false}
              >
                independent artists
              </Highlighter>{" "}
              to share their story, release their music and show how each song
              comes together.
            </p>
            <div className="actions rise">
              <Link href="/waitlist" className="btn hero-cta-pop hero-cta-fly">
                Join Waitlist
              </Link>
              <a
                href="#journey"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToJourney();
                }}
                className="hero-explore-link"
              >
                <span>Explore the Vision</span>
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
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </a>
            </div>
          </div>

          <button
            type="button"
            className="scroll-hint"
            onClick={scrollToJourney}
            aria-label="Scroll to explore the artist journey"
          >
            <span className="mouse" aria-hidden="true">
              <i />
            </span>
            <span>Scroll to explore</span>
          </button>
        </div>

        {/* Pointer-following stage glow */}
        <div
          data-light=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: "var(--form, 0)",
            background:
              "radial-gradient(circle 34vmax at var(--gx, 50%) var(--gy, 50%), color-mix(in srgb, var(--signal) 78%, white) 0%, color-mix(in srgb, var(--tint) 42%, transparent) 38%, transparent 70%)",
          }}
        />

        {/* 2x2 3D Card Deal Deck */}
        <div
          className="deck pointer-events-none absolute top-1/2 left-1/2 h-0 w-0 [transform-style:preserve-3d]"
          aria-hidden="true"
        >
          {CARDS.map((card, i) => (
            <div
              key={card.label}
              data-card=""
              className="absolute top-0 left-0 will-change-transform [transform-style:preserve-3d]"
              style={{ visibility: "hidden" }}
            >
              <div
                data-strips=""
                className="absolute inset-0 [transform-style:preserve-3d]"
              >
                <StripCurl card={card} side={1} k={0} />
                <StripCurl card={card} side={-1} k={0} />
              </div>
              <a
                href={card.href}
                tabIndex={-1}
                data-flat=""
                className="absolute inset-0 overflow-hidden"
                style={{ borderRadius: "var(--radius)", visibility: "hidden" }}
              >
                <CardComposite card={card} />
              </a>
            </div>
          ))}
        </div>

        <ul className="deck-links sr-only focus-within:not-sr-only">
          {CARDS.map((card) => (
            <li key={card.label}>
              <a href={card.href}>{card.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
