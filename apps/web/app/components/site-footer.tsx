"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { InlineBrandMark } from "./brand-logo";
import { useTheme } from "./theme-provider";

const LINK_GROUPS = [
  {
    title: "For artists",
    links: [
      { label: "E-Press Kit", href: "/features/epk" },
      { label: "Artist Feed", href: "/features/artist-feed" },
      { label: "Collabs", href: "/features/collab" },
      { label: "Distribute", href: "/features/distribute" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Blogs", href: "/blogs" },
      { label: "Newsletter", href: "/newsletter" },
      { label: "About Us", href: "/about" },
    ],
  },
  {
    title: "Terms",
    links: [
      { label: "Terms of Use", href: "/terms-of-use" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Community Guidelines", href: "/community-guidelines" },
      { label: "License Agreement", href: "/license-agreement" },
      { label: "Publishing Agreement", href: "/publishing-agreement" },
    ],
  },
] as const;

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://instagram.com/soundgoose",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://x.com/soundgoose",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@soundgoose",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2.5" y="5" width="19" height="14" rx="4" />
        <path d="M10.2 9.4 15.2 12l-5 2.6z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/soundgoose",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://tiktok.com/@soundgoose",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6a2.6 2.6 0 0 1 3.38-2.48V9.66a5.66 5.66 0 0 0-.78-.05A5.69 5.69 0 0 0 4.17 15.3a5.69 5.69 0 0 0 5.69 5.7 5.69 5.69 0 0 0 5.69-5.69V9.01a7.35 7.35 0 0 0 4.28 1.38V7.3a4.28 4.28 0 0 1-3.23-1.48Z" />
      </svg>
    ),
  },
] as const;

const EYEBROW_PHRASES = [
  "For independent artists",
  "From demo to release",
  "Tell your story",
];

const BLURB_TEXT =
  "Free early pro access for the first 100 artists who sign up on the waitlist.";

const clamp01 = (v: number) => (v > 0 ? (v > 1 ? 1 : v) : 0);
const smoothRange = (a: number, b: number, t: number) => {
  if (a === b) return t < a ? 0 : 1;
  const x = clamp01((t - a) / (b - a));
  return x * x * (3 - 2 * x);
};
const formatCount = (n: number) => {
  const safe = Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
  return String(safe).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};
const chamfer = (tl: number, tr: number, br: number, bl: number) =>
  `polygon(${tl}px 0, calc(100% - ${tr}px) 0, 100% ${tr}px, 100% calc(100% - ${br}px), calc(100% - ${br}px) 100%, ${bl}px 100%, 0 calc(100% - ${bl}px), 0 ${tl}px)`;

function getTypeState(phrases: string[], elapsedMs: number) {
  const typeMs = 55;
  const holdMs = 2600;
  const eraseMs = 22;
  const gapMs = 420;
  const list = phrases.filter((p) => p.length > 0);
  if (list.length === 0) return "";
  const lengths = list.map(
    (p) => p.length * typeMs + holdMs + p.length * eraseMs + gapMs,
  );
  const total = lengths.reduce((a, b) => a + b, 0);
  let t = ((elapsedMs % total) + total) % total;
  let idx = 0;
  while (idx < list.length - 1 && t >= lengths[idx]!) {
    t -= lengths[idx++]!;
  }
  const phrase = list[idx]!;
  if (t < phrase.length * typeMs)
    return phrase.slice(0, Math.floor(t / typeMs) + 1);
  t -= phrase.length * typeMs;
  if (t < holdMs) return phrase;
  t -= holdMs;
  if (t < phrase.length * eraseMs)
    return phrase.slice(0, phrase.length - Math.floor(t / eraseMs));
  return "";
}

const SCRAMBLE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&*+=/<>";
const hashInt = (n: number) => {
  let x = Math.imul((n | 0) ^ 2654435769, 2246822507);
  x ^= x >>> 13;
  x = Math.imul(x, 3266489909);
  x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
};
function scrambleText(text: string, progress: number, frame: number) {
  if (progress >= 1) return text;
  let out = "";
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]!;
    if (/\s/.test(ch) || progress * 1.3 - 0.3 > i / text.length) out += ch;
    else
      out +=
        SCRAMBLE_CHARS[
          Math.floor(hashInt(i * 131 + frame * 7919) * SCRAMBLE_CHARS.length)
        ];
  }
  return out;
}

function projectSphere(
  a: number,
  spin: number,
  tiltX: number,
  tiltZ: number,
): [number, number, number] {
  const x0 = Math.cos(a) * Math.sin(spin);
  const y0 = Math.sin(a);
  const z0 = Math.cos(a) * Math.cos(spin);
  const cx = Math.cos(tiltX);
  const sx = Math.sin(tiltX);
  const y1 = y0 * cx - z0 * sx;
  const z1 = y0 * sx + z0 * cx;
  const cz = Math.cos(tiltZ);
  const sz = Math.sin(tiltZ);
  return [x0 * cz - y1 * sz, x0 * sz + y1 * cz, z1];
}

function meridianPath(
  spin: number,
  tiltX: number,
  tiltZ: number,
  cx: number,
  cy: number,
  r: number,
  steps = 96,
) {
  let d = "";
  let pen = false;
  for (let i = 0; i <= steps; i++) {
    const [px, py, pz] = projectSphere(
      (i / steps) * Math.PI * 2,
      spin,
      tiltX,
      tiltZ,
    );
    if (pz < 0) {
      pen = false;
      continue;
    }
    d += `${pen ? "L" : "M"}${(cx + r * px).toFixed(1)} ${(cy - r * py).toFixed(1)}`;
    pen = true;
  }
  return d;
}

function halftoneDensity(
  x: number,
  y: number,
  w: number,
  h: number,
  opts: {
    fade: number;
    depth: number;
    lensX: number;
    lensY: number;
    lensR: number;
    lens: number;
    reveal: number;
    wave: number;
    time: number;
    rings: Array<{ x: number; y: number; r: number; a: number }>;
    ringW: number;
  },
) {
  const ny = y / h;
  let u = 1 - smoothRange(opts.fade, 1.04, ny) * opts.depth;
  if (opts.wave) {
    u +=
      opts.wave *
      Math.sin((x / w) * 11 + opts.time * 1.3 + ny * 4) *
      smoothRange(opts.fade - 0.1, 1, ny);
  }
  if (opts.lens > 0) {
    const dx = x - opts.lensX;
    const dy = y - opts.lensY;
    u *=
      1 -
      opts.lens * Math.exp(-(dx * dx + dy * dy) / (opts.lensR * opts.lensR));
  }
  for (const ring of opts.rings) {
    const dr = Math.hypot(x - ring.x, y - ring.y) - ring.r;
    u *= 1 - ring.a * Math.exp(-(dr * dr) / (opts.ringW * opts.ringW));
  }
  u *= clamp01(opts.reveal * 1.6 - (x / w) * 0.6);
  return clamp01(u);
}

function Odometer({ value }: { value: number }) {
  const str = formatCount(value);
  return (
    <span className="tsf-odo" aria-hidden="true">
      {str.split("").map((ch, idx) =>
        /\d/.test(ch) ? (
          <span key={str.length - idx} className="tsf-odo-d">
            <span
              className="tsf-odo-s"
              style={{ transform: `translateY(${-Number(ch) * 10}%)` }}
            >
              {"0123456789".split("").map((d) => (
                <span key={d}>{d}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={`s${str.length - idx}`}>{ch}</span>
        ),
      )}
    </span>
  );
}

function TypingEyebrow({
  phrases,
  reduced,
  visible,
}: {
  phrases: string[];
  reduced: boolean;
  visible: boolean;
}) {
  const [elapsed, setElapsed] = useState(0);
  const accRef = useRef(0);

  useEffect(() => {
    if (reduced || !visible) return;
    const start = performance.now() - accRef.current;
    const id = window.setInterval(() => {
      accRef.current = performance.now() - start;
      setElapsed(accRef.current);
    }, 40);
    return () => window.clearInterval(id);
  }, [reduced, visible]);

  const text = reduced ? (phrases[0] ?? "") : getTypeState(phrases, elapsed);

  return (
    <div className="tsf-eyebrow">
      <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
        <path
          d="M6 1 11 6 6 11 1 6Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>
      <span className="sr-only">{phrases[0]}</span>
      <span className="tsf-type" aria-hidden="true">
        {text}
        {!reduced && <span className="tsf-caret" />}
      </span>
      <span className="tsf-dots" aria-hidden="true" />
    </div>
  );
}

function ScrambleBlurb({
  text,
  reduced,
  visible,
}: {
  text: string;
  reduced: boolean;
  visible: boolean;
}) {
  const [display, setDisplay] = useState(text);
  const ranRef = useRef(false);

  useEffect(() => {
    if (reduced || !visible || ranRef.current) {
      setDisplay(text);
      return;
    }
    ranRef.current = true;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = (now - t0) / 1400;
      setDisplay(scrambleText(text, p, Math.floor((now - t0) / 45)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, reduced, visible]);

  return (
    <p className="tsf-blurb">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{display}</span>
    </p>
  );
}

const MERIDIANS = 12;
const TILT_X = 0.34;
const TILT_Z = -1.36;

function OrbitSphere({
  reduced,
  visible,
  pulse,
}: {
  reduced: boolean;
  visible: boolean;
  pulse: number;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRefs = useRef<Array<SVGPathElement | null>>([]);
  const pktRefs = useRef<Array<SVGCircleElement | null>>([]);
  const stateRef = useRef({
    spin: 0.4,
    vel: 0.14,
    drag: false,
    lastX: 0,
    lastT: 0,
    w: 1,
    h: 1,
    packets: [{ k: 3, theta: -1.2, speed: 0.32, life: Infinity }] as Array<{
      k: number;
      theta: number;
      speed: number;
      life: number;
    }>,
    paint: () => {},
  });

  useEffect(() => {
    const st = stateRef.current;
    if (pulse > 0 && st.packets.length < 7) {
      st.packets.push({
        k: Math.floor(Math.random() * MERIDIANS),
        theta: -1.6,
        speed: 0.9 + Math.random() * 0.5,
        life: 1,
      });
      st.paint();
    }
  }, [pulse]);

  useEffect(() => {
    const svg = svgRef.current;
    const st = stateRef.current;
    if (!svg) return;

    const paint = () => {
      const { w, h } = st;
      const cx = w * 0.56;
      const cy = h * 1.5;
      const r = Math.min(h * 1.42, w * 0.62);
      for (let k = 0; k < MERIDIANS; k++) {
        const el = pathRefs.current[k];
        if (el)
          el.setAttribute(
            "d",
            meridianPath(
              st.spin + (k * Math.PI) / MERIDIANS,
              TILT_X,
              TILT_Z,
              cx,
              cy,
              r,
            ),
          );
      }
      for (let q = 0; q < 7; q++) {
        const dot = pktRefs.current[q];
        const pkt = st.packets[q];
        if (!dot) continue;
        if (!pkt) {
          dot.setAttribute("opacity", "0");
          continue;
        }
        const [px, py, pz] = projectSphere(
          pkt.theta,
          st.spin + (pkt.k * Math.PI) / MERIDIANS,
          TILT_X,
          TILT_Z,
        );
        const sy = cy - r * py;
        dot.setAttribute("cx", (cx + r * px).toFixed(1));
        dot.setAttribute("cy", sy.toFixed(1));
        dot.setAttribute("opacity", pz > 0 && sy < h - 1 ? "1" : "0");
      }
    };
    st.paint = paint;

    const measure = () => {
      st.w = svg.clientWidth || 1;
      st.h = svg.clientHeight || 1;
      svg.setAttribute("viewBox", `0 0 ${st.w} ${st.h}`);
      paint();
    };
    const ro = new ResizeObserver(measure);
    ro.observe(svg);
    measure();

    if (reduced || !visible) return () => ro.disconnect();

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!st.drag) {
        st.vel += (0.14 - st.vel) * (1 - Math.exp(-dt * 1.6));
        st.spin += st.vel * dt;
      }
      for (const pkt of st.packets) pkt.theta += pkt.speed * dt;
      st.packets = st.packets.filter(
        (p) => p.life === Infinity || p.theta < Math.PI * 1.5,
      );
      for (const pkt of st.packets) {
        if (pkt.life === Infinity && pkt.theta > Math.PI * 1.5)
          pkt.theta -= Math.PI * 2;
      }
      paint();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [reduced, visible]);

  return (
    <div
      className="tsf-orbit"
      aria-hidden="true"
      onPointerDown={(e) => {
        const st = stateRef.current;
        st.drag = true;
        st.lastX = e.clientX;
        st.lastT = performance.now();
        st.vel = 0;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        const st = stateRef.current;
        if (!st.drag) return;
        const now = performance.now();
        const delta = ((e.clientX - st.lastX) / st.w) * 2.4;
        st.spin += delta;
        st.vel = delta / Math.max(0.008, (now - st.lastT) / 1000);
        st.lastX = e.clientX;
        st.lastT = now;
        if (reduced || !visible) st.paint();
      }}
      onPointerUp={() => {
        const st = stateRef.current;
        st.drag = false;
        st.vel = Math.max(-6, Math.min(6, st.vel));
      }}
      onPointerCancel={() => {
        const st = stateRef.current;
        st.drag = false;
      }}
    >
      <svg ref={svgRef} preserveAspectRatio="none" focusable="false">
        {Array.from({ length: MERIDIANS }, (_, k) => (
          <path
            key={k}
            ref={(el) => {
              pathRefs.current[k] = el;
            }}
            fill="none"
            stroke="color-mix(in srgb, var(--tsf-ink) 26%, transparent)"
            strokeWidth="1"
          />
        ))}
        {Array.from({ length: 7 }, (_, q) => (
          <circle
            key={q}
            ref={(el) => {
              pktRefs.current[q] = el;
            }}
            r="2.4"
            fill="var(--tsf-accent)"
            opacity="0"
          />
        ))}
      </svg>
    </div>
  );
}

function HalftoneWordmark({
  word,
  color,
  reduced,
  visible,
}: {
  word: string;
  color: string;
  reduced: boolean;
  visible: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [height, setHeight] = useState<number | null>(null);
  const animRef = useRef({
    lx: 0,
    ly: 0,
    lens: 0,
    lensTarget: 0,
    reveal: 0,
    time: 0,
    rings: [] as Array<{ x: number; y: number; r: number; a: number }>,
    kick: () => {},
  });

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !ctx) return;

    const anim = animRef.current;
    const fontFamily = '"Instrument Serif", Georgia, serif';
    const layout = {
      w: 1,
      h: 1,
      dpr: 1,
      font: "",
      size: 0,
      track: 0,
      x0: 0,
      base: 0,
      cell: 6,
    };

    const setFont = (size: number, track: number) => {
      ctx.font = `400 ${size}px ${fontFamily}`;
      ctx.letterSpacing = `${track.toFixed(2)}px`;
    };

    const draw = () => {
      const { w, h, dpr, cell } = layout;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);
      ctx.letterSpacing = `${layout.track.toFixed(2)}px`;
      ctx.font = layout.font;
      ctx.textBaseline = "alphabetic";

      const opts = {
        fade: 0.44,
        depth: 0.84,
        lensX: anim.lx,
        lensY: anim.ly,
        lensR: w * 0.09,
        lens: anim.lens * 0.95,
        reveal: anim.reveal,
        wave: reduced ? 0 : 0.06,
        time: anim.time,
        rings: anim.rings,
        ringW: w * 0.02,
      };
      ctx.beginPath();
      const half = cell / 2;
      for (let row = 0, y = half; y < h + half; row++, y += cell) {
        const offset = row % 2 ? half : 0;
        for (let x = offset; x < w + half; x += cell) {
          const u = halftoneDensity(x, y, w, h, opts);
          if (u < 0.01) continue;
          if (u > 0.995) {
            ctx.rect(x - half - 0.3, y - half - 0.3, cell + 0.6, cell + 0.6);
            continue;
          }
          const rad = cell * 0.66 * Math.sqrt(clamp01(u));
          ctx.moveTo(x + rad, y);
          ctx.arc(x, y, rad, 0, Math.PI * 2);
        }
      }
      ctx.fillStyle = "#000";
      ctx.fill();
      ctx.globalCompositeOperation = "source-in";
      ctx.fillStyle = color;
      ctx.fillText(word, layout.x0, layout.base);
      ctx.globalCompositeOperation = "source-over";
    };

    const measure = () => {
      const w = wrap.clientWidth;
      if (!w) return;
      setFont(100, -3);
      const m0 = ctx.measureText(word);
      const naturalW =
        m0.actualBoundingBoxLeft + m0.actualBoundingBoxRight || m0.width;
      const naturalH = m0.actualBoundingBoxAscent || 72;
      const maxW = w * 0.995;
      const maxH = w * 0.2;
      let size = (100 * maxW) / naturalW;
      let extra = 0;
      if (naturalH * (size / 100) > maxH) {
        size = (100 * maxH) / naturalH;
        if (word.length > 1)
          extra = (maxW - (naturalW * size) / 100) / (word.length - 1);
      }
      layout.size = size;
      layout.track = -0.03 * size + (extra || 0);
      setFont(size, layout.track);
      layout.font = ctx.font;
      const m1 = ctx.measureText(word);
      const ascent = m1.actualBoundingBoxAscent || size * 0.72;
      layout.x0 = m1.actualBoundingBoxLeft;
      const h = Math.ceil(ascent + size * 0.05);
      layout.base = h + size * 0.01;
      layout.w = w;
      layout.h = h;
      layout.dpr = Math.min(2, window.devicePixelRatio || 1);
      layout.cell = Math.max(3.5, Math.min(9, w / 170));
      canvas.width = Math.round(w * layout.dpr);
      canvas.height = Math.round(h * layout.dpr);
      setHeight((prev) =>
        prev !== null && Math.abs(prev - h) < 0.5 ? prev : h,
      );
      draw();
    };

    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      if (
        last &&
        now - last < 32 &&
        !anim.rings.length &&
        anim.lens < 0.01 &&
        !anim.lensTarget &&
        anim.reveal === 1
      ) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      anim.time += dt;
      if (reduced) {
        anim.reveal = 1;
        anim.lens = anim.lensTarget;
        anim.rings = [];
      } else {
        anim.reveal = Math.min(1, anim.reveal + dt / 1.5);
        anim.lens += (anim.lensTarget - anim.lens) * (1 - Math.exp(-dt * 7));
        for (const ring of anim.rings) {
          ring.r += layout.w * 0.75 * dt;
          ring.a *= Math.exp(-dt * 1.4);
        }
        anim.rings = anim.rings.filter((r) => r.a > 0.02);
      }
      draw();
      if (!reduced && visible) raf = requestAnimationFrame(tick);
      else {
        raf = 0;
        last = 0;
      }
    };

    anim.kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    measure();

    let alive = true;
    document.fonts
      ?.load?.(`400 100px ${fontFamily}`, word)
      .then(() => alive && measure())
      .catch(() => {});
    if (visible || reduced) anim.kick();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [word, color, reduced, visible]);

  return (
    <div
      ref={wrapRef}
      className="tsf-word"
      style={{
        height: height === null ? undefined : height,
        aspectRatio: height === null ? "1000 / 240" : undefined,
      }}
      aria-hidden="true"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        animRef.current.lx = e.clientX - rect.left;
        animRef.current.ly = e.clientY - rect.top;
        animRef.current.lensTarget = e.pointerType !== "touch" ? 1 : 0;
        animRef.current.kick();
      }}
      onPointerLeave={() => {
        animRef.current.lensTarget = 0;
        animRef.current.kick();
      }}
      onClick={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        if (!reduced && animRef.current.rings.length < 6) {
          animRef.current.rings.push({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            r: 0,
            a: 0.9,
          });
        }
        animRef.current.kick();
      }}
    >
      <canvas ref={canvasRef} />
    </div>
  );
}

export function SiteFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const { theme, mounted } = useTheme();
  const [reduced, setReduced] = useState(false);
  const [visible, setVisible] = useState(false);
  const [seen, setSeen] = useState(false);
  const [punches, setPunches] = useState(0);
  const [stampSpin, setStampSpin] = useState(0);
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        const hit = Boolean(entry?.isIntersecting);
        setVisible(hit);
        if (hit) setSeen(true);
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const isDark = mounted && theme === "dark";
  const cssVars = {
    ["--tsf-bg" as string]: isDark ? "#0d1c2c" : "#eee8da",
    ["--tsf-ink" as string]: isDark ? "#f3eee2" : "#12263b",
    ["--tsf-muted" as string]: isDark ? "#b9cada" : "#3c4f63",
    ["--tsf-accent" as string]: "#006a96",
    ["--tsf-deep" as string]: "#004e6e",
    ["--tsf-aink" as string]: "#f3eee2",
    ["--tsf-sans" as string]: "var(--font-sans)",
    ["--tsf-mono" as string]: "var(--font-mono)",
  };

  return (
    <footer
      ref={footerRef}
      className="tsf w-full"
      style={cssVars}
      data-seen={seen || reduced ? "1" : "0"}
      aria-label="Soundgoose"
    >
      <div className="tsf-grid relative">
        <button
          type="button"
          className="tsf-top"
          onClick={() =>
            window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })
          }
          aria-label="Back to top"
          title="Back to top"
        >
          <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
            <path
              fillRule="evenodd"
              fill="currentColor"
              d="M24 1.5 46.5 24 24 46.5 1.5 24Z M19.5 15.5 32 24 19.5 32.5Z"
            />
          </svg>
        </button>
        {[2, 5, 6, 7].map((col) => (
          <span
            key={`v${col}`}
            className="tsf-vl"
            style={{ gridColumn: col }}
            aria-hidden="true"
          />
        ))}
        {[2, 3, 4, 5, 6].map((row) => (
          <span
            key={`h${row}`}
            className="tsf-hl"
            style={{ gridRow: row }}
            aria-hidden="true"
          />
        ))}

        {/* Center hero CTA */}
        <div className="tsf-hero">
          <TypingEyebrow
            phrases={EYEBROW_PHRASES}
            reduced={reduced}
            visible={visible}
          />
          <h2 className="tsf-h">
            <span>
              <span style={{ transitionDelay: "0.12s" }}>
                Your next chapter
              </span>
            </span>
            <span>
              <span style={{ transitionDelay: "0.22s" }}>starts here.</span>
            </span>
          </h2>
          <p className="tsf-p">
            Independent music deserves a bigger space. Let us build it together.
          </p>
          <Link
            href="/waitlist"
            className="tsf-cta"
            style={{ clipPath: chamfer(0, 0, 12, 0) }}
            onClick={() => setPulse((p) => p + 1)}
          >
            <span>Join the Waitlist</span>
            <svg viewBox="0 0 14 14" aria-hidden="true" focusable="false">
              <path
                d="M1 7h11M7.5 2.5 12 7l-4.5 4.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </Link>
        </div>

        {/* Right orbit & link groups */}
        <div className="tsf-side">
          <OrbitSphere reduced={reduced} visible={visible} pulse={pulse} />
          <div
            className="tsf-links"
            style={{ ["--cols" as string]: LINK_GROUPS.length }}
          >
            {LINK_GROUPS.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.links.map((link) => {
                    const isExternal = link.href.startsWith("https:");
                    return (
                      <li key={link.label}>
                        {isExternal ? (
                          <a
                            href={link.href}
                            className="tsf-link"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {link.label}
                          </a>
                        ) : (
                          <Link href={link.href} className="tsf-link">
                            {link.label}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
          <div className="tsf-socials" aria-label="Social links">
            <span className="tsf-socials-label">Follow</span>
            <div className="tsf-socials-list">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tsf-social"
                  aria-label={social.label}
                  title={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Perforated ticket banner */}
        <div className="tsf-ticket">
          <button
            type="button"
            className="tsf-stub"
            style={{ clipPath: chamfer(9, 9, 9, 9) }}
            onClick={() => {
              setPunches((p) => p + 1);
              setStampSpin((s) => s + 1);
              setPulse((p) => p + 1);
            }}
            aria-label={`Punch the Soundgoose ticket (${formatCount(punches)} punches)`}
          >
            <span
              className="goose-stamp"
              style={{ transform: `rotate(${stampSpin * 360}deg)` }}
            >
              <InlineBrandMark forceVariant="light" gooseFill="#7ED4F7" />
            </span>
            <span className="tsf-stub-tip" aria-hidden="true">
              Punch
            </span>
          </button>

          <div className="tsf-main" style={{ clipPath: chamfer(9, 9, 9, 9) }}>
            <div className="tsf-stats">
              <div className="tsf-stat">
                <span className="tsf-stat-v">
                  <span
                    key={stampSpin}
                    className={stampSpin ? "tsf-bump" : undefined}
                  >
                    <Odometer value={punches} />
                  </span>
                  <span className="sr-only">{formatCount(punches)}</span>
                </span>
                <span className="tsf-stat-c">Ticket punches</span>
              </div>
            </div>
            <span className="tsf-gutcell" aria-hidden="true" />
            <ScrambleBlurb
              text={BLURB_TEXT}
              reduced={reduced}
              visible={visible}
            />
            <p className="sr-only">Soundgoose</p>
            <HalftoneWordmark
              word="Soundgoose"
              color="#f3eee2"
              reduced={reduced}
              visible={visible}
            />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="tsf-foot">
          <span className="tsf-foot-l" aria-hidden="true">
            <span className="tsf-dots" />
          </span>
          <span className="tsf-copy">© 2026 Soundgoose</span>
          <span className="tsf-foot-r" aria-hidden="true">
            <span className="tsf-dots" />
          </span>
        </div>
      </div>
    </footer>
  );
}
