"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useTheme } from "./theme-provider";

const SECTIONS = [
  { label: "Home", href: "/#home" },
  { label: "The journey", href: "/#journey" },
  { label: "Press kit", href: "/#epk" },
  { label: "Distribution", href: "/#distribution" },
  { label: "Artist Feed", href: "/#artist-feed" },
  { label: "About", href: "/#about" },
  { label: "Resources", href: "/#resources" },
  { label: "FAQ", href: "/#faq" },
] as const;

const LINK_GROUPS = [
  {
    title: "For artists",
    links: [
      { label: "Electronic Press Kit", href: "/#epk" },
      { label: "Music Distribution", href: "/#distribution" },
      { label: "Artist Feed", href: "/#artist-feed" },
      { label: "Join the waitlist", href: "/waitlist" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Blog", href: "https://soundgoose.com/blog" },
      { label: "Newsletter", href: "https://soundgoose.com/newsletter" },
      { label: "Instagram", href: "https://www.instagram.com/soundgoosemusic" },
      { label: "X", href: "https://x.com/soundgoosemusic" },
    ],
  },
] as const;

const EYEBROW_PHRASES = [
  "For independent artists",
  "From demo to release",
  "Tell your story",
];

const BLURB_TEXT =
  "Free early pro access for the first 100 artists on the SoundGoose waitlist.";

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
  const lengths = list.map((p) => p.length * typeMs + holdMs + p.length * eraseMs + gapMs);
  const total = lengths.reduce((a, b) => a + b, 0);
  let t = ((elapsedMs % total) + total) % total;
  let idx = 0;
  while (idx < list.length - 1 && t >= lengths[idx]!) {
    t -= lengths[idx++]!;
  }
  const phrase = list[idx]!;
  if (t < phrase.length * typeMs) return phrase.slice(0, Math.floor(t / typeMs) + 1);
  t -= phrase.length * typeMs;
  if (t < holdMs) return phrase;
  t -= holdMs;
  if (t < phrase.length * eraseMs) return phrase.slice(0, phrase.length - Math.floor(t / eraseMs));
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
    else out += SCRAMBLE_CHARS[Math.floor(hashInt(i * 131 + frame * 7919) * SCRAMBLE_CHARS.length)];
  }
  return out;
}

function projectSphere(a: number, spin: number, tiltX: number, tiltZ: number): [number, number, number] {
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

function meridianPath(spin: number, tiltX: number, tiltZ: number, cx: number, cy: number, r: number, steps = 96) {
  let d = "";
  let pen = false;
  for (let i = 0; i <= steps; i++) {
    const [px, py, pz] = projectSphere((i / steps) * Math.PI * 2, spin, tiltX, tiltZ);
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
    u += opts.wave * Math.sin((x / w) * 11 + opts.time * 1.3 + ny * 4) * smoothRange(opts.fade - 0.1, 1, ny);
  }
  if (opts.lens > 0) {
    const dx = x - opts.lensX;
    const dy = y - opts.lensY;
    u *= 1 - opts.lens * Math.exp(-(dx * dx + dy * dy) / (opts.lensR * opts.lensR));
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
        <path d="M6 1 11 6 6 11 1 6Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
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
        if (el) el.setAttribute("d", meridianPath(st.spin + (k * Math.PI) / MERIDIANS, TILT_X, TILT_Z, cx, cy, r));
      }
      for (let q = 0; q < 7; q++) {
        const dot = pktRefs.current[q];
        const pkt = st.packets[q];
        if (!dot) continue;
        if (!pkt) {
          dot.setAttribute("opacity", "0");
          continue;
        }
        const [px, py, pz] = projectSphere(pkt.theta, st.spin + (pkt.k * Math.PI) / MERIDIANS, TILT_X, TILT_Z);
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
      st.packets = st.packets.filter((p) => p.life === Infinity || p.theta < Math.PI * 1.5);
      for (const pkt of st.packets) {
        if (pkt.life === Infinity && pkt.theta > Math.PI * 1.5) pkt.theta -= Math.PI * 2;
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
    const layout = { w: 1, h: 1, dpr: 1, font: "", size: 0, track: 0, x0: 0, base: 0, cell: 6 };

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
      const naturalW = m0.actualBoundingBoxLeft + m0.actualBoundingBoxRight || m0.width;
      const naturalH = m0.actualBoundingBoxAscent || 72;
      const maxW = w * 0.995;
      const maxH = w * 0.2;
      let size = (100 * maxW) / naturalW;
      let extra = 0;
      if (naturalH * (size / 100) > maxH) {
        size = (100 * maxH) / naturalH;
        if (word.length > 1) extra = (maxW - (naturalW * size) / 100) / (word.length - 1);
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
      setHeight((prev) => (prev !== null && Math.abs(prev - h) < 0.5 ? prev : h));
      draw();
    };

    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      if (last && now - last < 32 && !anim.rings.length && anim.lens < 0.01 && !anim.lensTarget && anim.reveal === 1) {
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
    document.fonts?.load?.(`400 100px ${fontFamily}`, word).then(() => alive && measure()).catch(() => {});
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

function StampMark() {
  return (
    <svg viewBox="0 0 112 72" fill="none" aria-hidden="true">
      <rect x="7" y="34" width="7.5" height="18" rx="3.75" fill="currentColor" />
      <rect x="19" y="23" width="7.5" height="33" rx="3.75" fill="currentColor" />
      <rect x="31" y="13" width="7.5" height="45" rx="3.75" fill="currentColor" />
      <rect x="43" y="24" width="7.5" height="35" rx="3.75" fill="currentColor" />
      <rect x="55" y="17" width="7.5" height="46" rx="3.75" fill="currentColor" />
      <rect x="67" y="12" width="7.5" height="42" rx="3.75" fill="currentColor" />
      <rect x="79" y="20" width="7.5" height="24" rx="3.75" fill="currentColor" />
      <rect x="91" y="26" width="7.5" height="14" rx="3.75" fill="currentColor" />
    </svg>
  );
}

export function SiteFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { theme, toggleTheme, mounted } = useTheme();
  const [reduced, setReduced] = useState(false);
  const [visible, setVisible] = useState(false);
  const [seen, setSeen] = useState(false);
  const [activeNav, setActiveNav] = useState(0);
  const [punches, setPunches] = useState(0);
  const [stampSpin, setStampSpin] = useState(0);
  const [pulse, setPulse] = useState(0);
  const [legalDialog, setLegalDialog] = useState<"privacy" | "terms" | null>(null);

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

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (legalDialog) {
      if (!el.open) el.showModal();
    } else if (el.open) {
      el.close();
    }
  }, [legalDialog]);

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
      aria-label="SoundGoose"
    >
      <div className="tsf-grid">
        {[2, 3, 4, 5, 6, 7].map((col) => (
          <span key={`v${col}`} className="tsf-vl" style={{ gridColumn: col }} aria-hidden="true" />
        ))}
        {[2, 3, 4, 5, 6].map((row) => (
          <span key={`h${row}`} className="tsf-hl" style={{ gridRow: row }} aria-hidden="true" />
        ))}

        {/* Section nav */}
        <nav className="tsf-nav" aria-label="Sections">
          <ol>
            {SECTIONS.map((sec, idx) => (
              <li key={sec.label}>
                <Link
                  href={sec.href}
                  className="tsf-nav-item"
                  aria-current={activeNav === idx ? "true" : undefined}
                  onClick={() => setActiveNav(idx)}
                >
                  <span>{String(idx + 1).padStart(2, "0")}</span>
                  <span>{sec.label}</span>
                </Link>
              </li>
            ))}
          </ol>
          <span
            className="tsf-nav-bar"
            style={{ ["--i" as string]: activeNav }}
            aria-hidden="true"
          />
        </nav>

        {/* Center hero CTA */}
        <div className="tsf-hero">
          <TypingEyebrow phrases={EYEBROW_PHRASES} reduced={reduced} visible={visible} />
          <h2 className="tsf-h">
            <span>
              <span style={{ transitionDelay: "0.12s" }}>Your next chapter</span>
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
              <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </Link>
        </div>

        {/* Right orbit & link groups */}
        <div className="tsf-side">
          <OrbitSphere reduced={reduced} visible={visible} pulse={pulse} />
          <div className="tsf-links" style={{ ["--cols" as string]: LINK_GROUPS.length }}>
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
            aria-label={`Punch the SoundGoose ticket (${formatCount(punches)} punches)`}
          >
            <span
              className="goose-stamp"
              style={{ transform: `rotate(${stampSpin * 360}deg)` }}
            >
              <StampMark />
            </span>
            <span className="tsf-stub-tip" aria-hidden="true">
              Punch
            </span>
          </button>

          <div className="tsf-main" style={{ clipPath: chamfer(9, 9, 9, 9) }}>
            <div className="tsf-stats">
              <div className="tsf-stat">
                <span className="tsf-stat-v">
                  <span key={stampSpin} className={stampSpin ? "tsf-bump" : undefined}>
                    <Odometer value={punches} />
                  </span>
                  <span className="sr-only">{formatCount(punches)}</span>
                </span>
                <span className="tsf-stat-c">Ticket punches</span>
              </div>
            </div>
            <span className="tsf-gutcell" aria-hidden="true" />
            <ScrambleBlurb text={BLURB_TEXT} reduced={reduced} visible={visible} />
            <p className="sr-only">SoundGoose</p>
            <HalftoneWordmark word="SoundGoose" color="#f3eee2" reduced={reduced} visible={visible} />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="tsf-foot">
          <span className="tsf-copy">© 2026 SoundGoose</span>
          <span className="tsf-foot-l" aria-hidden="true">
            <span className="tsf-dots" />
          </span>
          <div className="tsf-foot-r">
            <button type="button" onClick={() => setLegalDialog("privacy")}>
              Privacy Policy
            </button>
            <button type="button" onClick={() => setLegalDialog("terms")}>
              Terms &amp; Conditions
            </button>
            <button type="button" onClick={toggleTheme}>
              {isDark ? "Light theme" : "Dark theme"}
            </button>
            <span className="tsf-dots" aria-hidden="true" />
          </div>
          <button
            type="button"
            className="tsf-top"
            onClick={() => window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })}
            aria-label="Back to top"
          >
            <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
              <path
                fillRule="evenodd"
                fill="currentColor"
                d="M24 1.5 46.5 24 24 46.5 1.5 24Z M19.5 15.5 32 24 19.5 32.5Z"
              />
            </svg>
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="modal"
        onCancel={() => setLegalDialog(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setLegalDialog(null);
        }}
      >
        <div className="surface relative">
          <button
            type="button"
            className="glass close"
            onClick={() => setLegalDialog(null)}
            aria-label="Close dialog"
          >
            ×
          </button>
          <h2>{legalDialog === "privacy" ? "Privacy Policy" : "Terms & Conditions"}</h2>
          {legalDialog === "privacy" ? (
            <p>
              SoundGoose is currently in pre-launch. When you join the waitlist,
              we collect only the details you choose to submit so we can let you
              know when early access opens. Full policies will be published on
              soundgoose.com before launch.
            </p>
          ) : (
            <p>
              SoundGoose is currently in pre-launch development. Feature previews
              and descriptions on this site may evolve before launch. Full terms
              and conditions will be published on soundgoose.com before launch.
            </p>
          )}
        </div>
      </dialog>
    </footer>
  );
}
