"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";

const PORTRAITS = [
  {
    hair: "long",
    beard: false,
    glasses: false,
    skin: "#d6d0c9",
    hairC: "#8d7f6c",
    shirt: "#7b7b7b",
    bg: "#e6e3df",
  },
  {
    hair: "buzz",
    beard: false,
    glasses: true,
    skin: "#a7a19a",
    hairC: "#3d3c3a",
    shirt: "#1f1f1f",
    bg: "#cfcfcf",
  },
  {
    hair: "bun",
    beard: false,
    glasses: true,
    skin: "#9a8f84",
    hairC: "#1e1d1c",
    shirt: "#5a5a5a",
    bg: "#dedbd6",
  },
  {
    hair: "curly",
    beard: false,
    glasses: false,
    skin: "#7f746a",
    hairC: "#1a1918",
    shirt: "#8a8a8a",
    bg: "#d3d0cb",
  },
  {
    hair: "side",
    beard: true,
    glasses: true,
    skin: "#c7c0b8",
    hairC: "#5b5650",
    shirt: "#2c2c2c",
    bg: "#e1ded9",
  },
] as const;

const AVATAR_NODES = [
  { x: 58, y: 38, name: "Songwriter" },
  { x: 104, y: 22, name: "Singer" },
  { x: 150, y: 40, name: "Guitarist" },
  { x: 46, y: 92, name: "Producer" },
  { x: 146, y: 114, name: "Drummer" },
] as const;

const DIST_TOOLS = ["Track", "Artwork", "Release date", "Master"] as const;
const DIST_NODES = [
  { x: 66, y: 34 },
  { x: 66, y: 116 },
  { x: 234, y: 34 },
  { x: 234, y: 116 },
] as const;

const FEED_VALUES = [
  22, 37, 25, 52, 34, 43, 33, 56, 46, 32, 58, 39, 28, 45, 31, 21,
];
const FORECAST_FROM = 10;

function GooseGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 112 72"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="7"
        y="34"
        width="7.5"
        height="18"
        rx="3.75"
        fill="currentColor"
      />
      <rect
        x="19"
        y="23"
        width="7.5"
        height="33"
        rx="3.75"
        fill="currentColor"
      />
      <rect
        x="31"
        y="13"
        width="7.5"
        height="45"
        rx="3.75"
        fill="currentColor"
      />
      <rect
        x="43"
        y="24"
        width="7.5"
        height="35"
        rx="3.75"
        fill="currentColor"
      />
      <rect
        x="55"
        y="17"
        width="7.5"
        height="46"
        rx="3.75"
        fill="currentColor"
      />
      <rect
        x="67"
        y="12"
        width="7.5"
        height="42"
        rx="3.75"
        fill="currentColor"
      />
      <rect
        x="79"
        y="20"
        width="7.5"
        height="24"
        rx="3.75"
        fill="currentColor"
      />
      <rect
        x="91"
        y="26"
        width="7.5"
        height="14"
        rx="3.75"
        fill="currentColor"
      />
    </svg>
  );
}

function Portrait({
  index,
  size = 22,
  uid,
}: {
  index: number;
  size?: number;
  uid: string;
}) {
  const o = PORTRAITS[index % PORTRAITS.length]!;
  const gradId = `${uid}pt${index}`;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={o.bg} />
          <stop offset="1" stopColor="#9d9a96" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill={`url(#${gradId})`} />
      {o.hair === "long" && (
        <path d="M18 30c0-12 6-19 14-19s14 7 14 19v20H18z" fill={o.hairC} />
      )}
      {o.hair === "curly" &&
        [
          [22, 20],
          [28, 15],
          [36, 15],
          [42, 20],
          [45, 28],
          [19, 28],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="7" fill={o.hairC} />
        ))}
      <path d="M8 64c2-12 12-18 24-18s22 6 24 18z" fill={o.shirt} />
      <rect x="27.5" y="36" width="9" height="11" rx="3" fill={o.skin} />
      <path d="M27.5 44c3 2.5 6 2.5 9 0v3h-9z" fill="#000" opacity=".12" />
      <ellipse cx="32" cy="28" rx="11" ry="13" fill={o.skin} />
      {o.hair === "buzz" && (
        <path
          d="M21.5 24c.5-8 5-11.5 10.5-11.5S42 16 42.5 24c-3-3-6.5-4-10.5-4s-7.5 1-10.5 4z"
          fill={o.hairC}
          opacity=".85"
        />
      )}
      {o.hair === "bun" && (
        <>
          <circle cx="32" cy="11" r="6" fill={o.hairC} />
          <path
            d="M21 26c0-10 5-14 11-14s11 4 11 14c-2-5-6-7.5-11-7.5S23 21 21 26z"
            fill={o.hairC}
          />
        </>
      )}
      {o.hair === "long" && (
        <path
          d="M21 27c0-10 5-15 11-15s11 5 11 15c-3-6-8-8-14-7-3 .5-6 3-8 7z"
          fill={o.hairC}
        />
      )}
      {o.hair === "side" && (
        <path
          d="M21 26c-1-9 5-14 12-14 6 0 11 4 10 12-4-5-10-6-17-3-2 1-4 3-5 5z"
          fill={o.hairC}
        />
      )}
      {o.beard && (
        <path
          d="M21.5 30c1 9 5 12 10.5 12s9.5-3 10.5-12c-2 4-5 5-10.5 5s-8.5-1-10.5-5z"
          fill={o.hairC}
          opacity=".9"
        />
      )}
      <circle cx="27.5" cy="28" r="1.2" fill="#1a1a1a" />
      <circle cx="36.5" cy="28" r="1.2" fill="#1a1a1a" />
      {o.glasses && (
        <g fill="none" stroke="#1a1a1a" strokeWidth="1.1">
          <circle cx="27.5" cy="28" r="3.6" />
          <circle cx="36.5" cy="28" r="3.6" />
          <path d="M31.1 28h1.8" />
        </g>
      )}
      <path
        d="M29 34.5c1.8 1.2 4.2 1.2 6 0"
        fill="none"
        stroke="#1a1a1a"
        strokeWidth="1"
        strokeLinecap="round"
        opacity=".7"
      />
    </svg>
  );
}

function ToolIcon({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg
        x="-8"
        y="-8"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg
        x="-8"
        y="-8"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <circle cx="9" cy="9" r="2" />
        <path d="m21 15-5-5L5 21" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg
        x="-8"
        y="-8"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
    );
  }
  return (
    <svg
      x="-8"
      y="-8"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  );
}

function buildChartPath(
  values: number[],
  width: number,
  height: number,
  pad: number,
) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = Math.max(1, max - min);
  const points: Array<[number, number]> = values.map((v, idx) => [
    pad + (idx / Math.max(1, values.length - 1)) * (width - pad * 2),
    height - pad - ((v - min) / range) * (height - pad * 2.4),
  ]);
  let line = `M${points[0]![0].toFixed(1)},${points[0]![1].toFixed(1)}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1]!;
    const curr = points[i]!;
    const cx = (prev[0] + curr[0]) / 2;
    line += ` C${cx.toFixed(1)},${prev[1].toFixed(1)} ${cx.toFixed(1)},${curr[1].toFixed(1)} ${curr[0].toFixed(1)},${curr[1].toFixed(1)}`;
  }
  const last = points[points.length - 1]!;
  const first = points[0]!;
  const area = `${line} L${last[0].toFixed(1)},${height - pad} L${first[0].toFixed(1)},${height - pad} Z`;
  return { line, area, points };
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

export function JourneySection() {
  const rawUid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [reduced, setReduced] = useState(false);
  const [epkStep, setEpkStep] = useState(0);
  const [epkHover, setEpkHover] = useState<"" | "left" | "right">("");
  const [distHover, setDistHover] = useState(-1);
  const [distAuto, setDistAuto] = useState(0);
  const [chartIdx, setChartIdx] = useState(-1);
  const [chartInView, setChartInView] = useState(false);
  const chartFrameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    const el = chartFrameRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setChartInView(true);
      },
      { threshold: 0.28 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced) return;
    const t = window.setInterval(() => setEpkStep((s) => s + 1), 2800);
    return () => window.clearInterval(t);
  }, [reduced]);

  useEffect(() => {
    if (reduced || distHover >= 0) return;
    const t = window.setInterval(() => setDistAuto((i) => (i + 1) % 4), 1700);
    return () => window.clearInterval(t);
  }, [reduced, distHover]);

  const activeDist = distHover >= 0 ? distHover : reduced ? -1 : distAuto;
  const distPath = (idx: number) => {
    const node = DIST_NODES[idx]!;
    const dir = node.x < 150 ? -1 : 1;
    return `M${150 + dir * 17},75 H${150 + dir * 42} V${node.y} H${node.x - dir * 15}`;
  };

  const chartW = 300;
  const chartH = 130;
  const { line, area, points } = buildChartPath(
    FEED_VALUES,
    chartW,
    chartH,
    14,
  );
  const activePointIdx = chartIdx >= 0 ? chartIdx : points.length - 1;
  const activePt = points[activePointIdx]!;
  const lastPt = points[points.length - 1]!;
  const forecastPt = points[FORECAST_FROM]!;
  const timeLabel = new Date(activePointIdx * 3000).toISOString().slice(14, 19);

  const onChartMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * chartW;
    let best = 0;
    let bestDist = Infinity;
    points.forEach((pt, idx) => {
      const d = Math.abs(pt[0] - x);
      if (d < bestDist) {
        bestDist = d;
        best = idx;
      }
    });
    setChartIdx(best);
  };

  const rPath = "M117,67 C196,67 210,100 262,100";
  const dPath = "M117,73 C186,73 206,120 262,120";
  const fPath = "M378,100 C412,100 418,86 450,86";
  const mPath = "M378,120 C412,120 418,134 450,134";

  return (
    <section id="journey" className="ib-root">
      <div className="ib-shell">
        <div className="ib-sec">
          <div className="ib-head">
            <span className="kicker">The artist journey</span>
            <h2 className="ib-h2">
              <span>From the idea</span>
              <span className="ib-muted">to the world.</span>
            </h2>
          </div>

          <div className="ib-bento">
            {/* EPK wide card */}
            <div id="epk" className="ib-frame ib-frame-hover ib-wide">
              <div
                className="ib-card"
                style={{ padding: 0, overflow: "hidden" }}
              >
                <svg
                  className="ib-diagram"
                  viewBox="0 0 640 178"
                  role="img"
                  aria-label="Artists bring their stories and music together in a Soundgoose press kit"
                >
                  <defs>
                    <radialGradient
                      id={`${rawUid}glow`}
                      cx="320"
                      cy="110"
                      r="190"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop
                        offset="0"
                        stopColor="var(--ib-raise)"
                        stopOpacity="1"
                      />
                      <stop
                        offset="1"
                        stopColor="var(--ib-raise)"
                        stopOpacity="0"
                      />
                    </radialGradient>
                    <linearGradient
                      id={`${rawUid}rays`}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0"
                        stopColor="var(--ib-line-strong)"
                        stopOpacity=".55"
                      />
                      <stop
                        offset="1"
                        stopColor="var(--ib-line-strong)"
                        stopOpacity="0"
                      />
                    </linearGradient>
                  </defs>

                  <rect
                    x="0"
                    y="0"
                    width="640"
                    height="178"
                    fill={`url(#${rawUid}glow)`}
                  />
                  {[-62, -38, -14, 14, 38, 62].map((deg, idx) => (
                    <path
                      key={idx}
                      d={`M320,110 L${320 + Math.sin((deg * Math.PI) / 180) * 260},${110 - Math.cos((deg * Math.PI) / 180) * 260} L${320 + Math.sin(((deg + 7) * Math.PI) / 180) * 260},${110 - Math.cos(((deg + 7) * Math.PI) / 180) * 260}Z`}
                      fill={`url(#${rawUid}rays)`}
                      opacity=".5"
                    />
                  ))}

                  {/* Left avatars cluster */}
                  <g
                    onMouseEnter={() => setEpkHover("left")}
                    onMouseLeave={() => setEpkHover("")}
                  >
                    <rect
                      x="20"
                      y="8"
                      width="170"
                      height="130"
                      fill="transparent"
                    />
                    {AVATAR_NODES.map((node, idx) => (
                      <line
                        key={idx}
                        x1={node.x}
                        y1={node.y}
                        x2="104"
                        y2="70"
                        stroke="var(--ib-line-strong)"
                        strokeDasharray="2 3"
                      />
                    ))}
                    <g transform="translate(91,57)">
                      <rect width="26" height="26" rx="5" className="ib-node" />
                      <g
                        transform="translate(5,5)"
                        style={{ color: "var(--ib-ink)" }}
                      >
                        <GooseGlyph size={16} />
                      </g>
                    </g>
                    {AVATAR_NODES.map((node, idx) => (
                      <g
                        key={node.name}
                        className="ib-av"
                        tabIndex={0}
                        role="img"
                        aria-label={node.name}
                      >
                        <svg
                          x={node.x - 11}
                          y={node.y - 11}
                          width="22"
                          height="22"
                          viewBox="0 0 22 22"
                          overflow="visible"
                        >
                          <clipPath id={`${rawUid}avc${idx}`}>
                            <circle cx="11" cy="11" r="11" />
                          </clipPath>
                          <g clipPath={`url(#${rawUid}avc${idx})`}>
                            <Portrait
                              index={idx}
                              size={22}
                              uid={`${rawUid}f`}
                            />
                          </g>
                          <circle
                            cx="11"
                            cy="11"
                            r="10.5"
                            fill="none"
                            stroke="var(--ib-paper)"
                            strokeWidth="1.5"
                          />
                        </svg>
                        <circle
                          cx={node.x + 8}
                          cy={node.y + 8}
                          r="2.6"
                          fill={idx === 4 ? "var(--ib-faint)" : "#22c55e"}
                          stroke="var(--ib-paper)"
                          className={idx === 4 ? undefined : "ib-presence"}
                        />
                        <g
                          className="ib-av-tip"
                          transform={`translate(${node.x},${node.y - 18})`}
                        >
                          <rect
                            x={-node.name.length * 2.45 - 6}
                            y="-9"
                            width={node.name.length * 4.9 + 12}
                            height="14"
                            rx="2"
                            fill="var(--ib-inv)"
                          />
                          <text
                            x="0"
                            y="1"
                            textAnchor="middle"
                            fontSize="8.5"
                            fill="var(--ib-inv-ink)"
                            fontFamily="var(--ib-sans)"
                          >
                            {node.name}
                          </text>
                        </g>
                      </g>
                    ))}
                  </g>

                  {[rPath, dPath].map((p, idx) => (
                    <path
                      key={p}
                      d={p}
                      className={`ib-flow${epkHover === "left" ? " ib-flow-on" : ""}${idx ? " ib-dash" : ""}`}
                    />
                  ))}
                  {[fPath, mPath].map((p, idx) => (
                    <path
                      key={p}
                      d={p}
                      className={`ib-flow${epkHover === "right" ? " ib-flow-on" : ""}${idx ? " ib-dash" : ""}`}
                    />
                  ))}

                  {!reduced &&
                    [rPath, dPath, fPath, mPath].map((p, idx) => (
                      <circle key={p} r="2.2" className="ib-pkt">
                        <animateMotion
                          dur={`${2.2 + (idx % 2) * 0.6}s`}
                          begin={`${idx * 0.35}s`}
                          repeatCount="indefinite"
                          path={p}
                        />
                      </circle>
                    ))}

                  {/* Center Soundgoose hub */}
                  <g transform="translate(262,88)">
                    <rect
                      x="-4"
                      y="-4"
                      width="124"
                      height="52"
                      rx="8"
                      fill="none"
                      stroke="var(--ib-line)"
                      className={reduced ? undefined : "ib-glow"}
                    />
                    <rect
                      width="116"
                      height="44"
                      rx="6"
                      className="ib-node"
                      style={{
                        filter: "drop-shadow(0 6px 10px rgba(0,0,0,.08))",
                      }}
                    />
                    <g
                      transform="translate(13,14)"
                      style={{ color: "var(--ib-ink)" }}
                    >
                      <GooseGlyph size={16} />
                    </g>
                    <text
                      x="36"
                      y="26"
                      fontSize="8.5"
                      letterSpacing="1.4"
                      fontWeight="600"
                      fill="var(--ib-soft)"
                      fontFamily="var(--ib-sans)"
                      textLength="58"
                      lengthAdjust="spacingAndGlyphs"
                    >
                      SOUNDGOOSE
                    </text>
                    <path
                      d="M100 18l4 4-4 4"
                      fill="none"
                      stroke="var(--ib-muted)"
                      strokeWidth="1.3"
                    />
                  </g>

                  {/* Fanned EPK sheet stack */}
                  <g
                    onMouseEnter={() => setEpkHover("right")}
                    onMouseLeave={() => setEpkHover("")}
                  >
                    {[2, 1, 0].map((c) => (
                      <g
                        key={epkStep - c}
                        transform={`translate(${450 + c * 12},${40 - c * 10})`}
                        opacity={1 - c * 0.25}
                      >
                        <g className={c === 0 ? "ib-sheet-new" : undefined}>
                          <rect
                            width="138"
                            height="102"
                            rx="3"
                            fill="var(--ib-raise)"
                            stroke="var(--ib-line-strong)"
                          />
                          {c === 0 && (
                            <>
                              <text
                                x="10"
                                y="16"
                                fontSize="8"
                                fill="var(--ib-muted)"
                                fontFamily="var(--ib-mono)"
                              >
                                {`ARTIST EPK   /   ${["BIO", "TRACKS", "STORY"][epkStep % 3]}`}
                              </text>
                              <rect
                                x="10"
                                y="24"
                                width="64"
                                height="5"
                                rx="1"
                                fill="var(--ib-ink)"
                                opacity=".75"
                              />
                              <rect
                                x="10"
                                y="33"
                                width="92"
                                height="3"
                                rx="1"
                                fill="var(--ib-line-strong)"
                              />
                              <rect
                                x="10"
                                y="39"
                                width="80"
                                height="3"
                                rx="1"
                                fill="var(--ib-line-strong)"
                              />
                              {[18, 26, 14, 30, 22, 34].map((h, bIdx) => (
                                <rect
                                  key={bIdx}
                                  x={12 + bIdx * 13}
                                  y={92 - h}
                                  width="8"
                                  height={h}
                                  fill="var(--ib-ink)"
                                  opacity={0.25 + bIdx * 0.12}
                                />
                              ))}
                              <path
                                d="M92 64h34M92 72h28M92 80h32"
                                stroke="var(--ib-line-strong)"
                                strokeWidth="2.5"
                              />
                            </>
                          )}
                        </g>
                      </g>
                    ))}
                  </g>
                </svg>

                <div className="ib-wide-copy">
                  <div>
                    <h3>Your identity. Your EPK.</h3>
                    <p>
                      Give people a way to get to know you. Bring your story,
                      artist identity and selected music together in an
                      electronic press kit.
                    </p>
                  </div>
                  <div>
                    <h3>A professional introduction</h3>
                    <p>
                      Share one place where people can hear your work and
                      discover the story behind it.
                    </p>
                    <Link
                      href="/waitlist?interest=Electronic%20Press%20Kit%20(EPK)"
                      className="btn soft"
                    >
                      Explore EPK
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Music Distribution card */}
            <div id="distribution" className="ib-frame ib-frame-hover">
              <div className="ib-card">
                <svg
                  className="ib-diagram"
                  viewBox="0 0 300 150"
                  role="group"
                  aria-label="Music distribution workflow diagram"
                >
                  {DIST_NODES.map((_, idx) => (
                    <path
                      key={idx}
                      d={distPath(idx)}
                      className={`ib-flow${activeDist === idx ? " ib-flow-on" : ""}`}
                    />
                  ))}
                  {!reduced && activeDist >= 0 && (
                    <circle key={activeDist} r="2.2" className="ib-pkt">
                      <animateMotion
                        dur="1.1s"
                        repeatCount="indefinite"
                        path={distPath(activeDist)}
                      />
                    </circle>
                  )}
                  <g transform="translate(133,58)">
                    <rect
                      width="34"
                      height="34"
                      rx="7"
                      className="ib-node"
                      style={{
                        filter: "drop-shadow(0 4px 8px rgba(0,0,0,.08))",
                      }}
                    />
                    <g
                      transform="translate(8,8)"
                      style={{ color: "var(--ib-ink)" }}
                    >
                      <GooseGlyph size={18} />
                    </g>
                  </g>
                  {DIST_NODES.map((node, idx) => (
                    <g
                      key={DIST_TOOLS[idx]}
                      className={`ib-tool${activeDist === idx ? " ib-tool-on" : ""}`}
                      tabIndex={0}
                      role="button"
                      aria-label={DIST_TOOLS[idx]}
                      onMouseEnter={() => setDistHover(idx)}
                      onMouseLeave={() => setDistHover(-1)}
                      onFocus={() => setDistHover(idx)}
                      onBlur={() => setDistHover(-1)}
                      onClick={() => setDistHover(idx)}
                    >
                      <rect
                        x={node.x - 15}
                        y={node.y - 15}
                        width="30"
                        height="30"
                        rx="6"
                        className="ib-node"
                      />
                      <g
                        transform={`translate(${node.x},${node.y})`}
                        style={{ color: "var(--ib-ink)" }}
                      >
                        <ToolIcon index={idx} />
                      </g>
                      <text
                        x={node.x}
                        y={node.y + (node.y < 75 ? -21 : 28)}
                        textAnchor="middle"
                        fontSize="8"
                        fill="var(--ib-muted)"
                        fontFamily="var(--ib-sans)"
                        opacity={activeDist === idx ? 1 : 0}
                        style={{ transition: "opacity .25s" }}
                      >
                        {DIST_TOOLS[idx]}
                      </text>
                    </g>
                  ))}
                  <text
                    x="150"
                    y="112"
                    textAnchor="middle"
                    fontSize="8"
                    fill="var(--ib-faint)"
                    fontFamily="var(--ib-mono)"
                  >
                    {activeDist >= 0 ? DIST_TOOLS[activeDist] : "Your release"}
                  </text>
                </svg>

                <div style={{ marginTop: "auto" }}>
                  <h3>Music Distribution</h3>
                  <p>
                    From the final recording to release day, we are building a
                    distribution experience around the needs of independent
                    artists.
                  </p>
                </div>
                <Link
                  href="/waitlist?interest=Music%20Distribution"
                  className="btn soft"
                >
                  Explore Distribution
                </Link>
              </div>
            </div>

            {/* Artist Feed card */}
            <div
              id="artist-feed"
              ref={chartFrameRef}
              className="ib-frame ib-frame-hover"
              data-in={chartInView}
            >
              <div className="ib-card">
                <svg
                  className="ib-diagram ib-chart"
                  viewBox={`0 0 ${chartW} ${chartH + 6}`}
                  onPointerMove={onChartMove}
                  onPointerLeave={() => setChartIdx(-1)}
                  role="slider"
                  aria-label="Sample recording timeline"
                  aria-valuemin={0}
                  aria-valuemax={FEED_VALUES.length - 1}
                  aria-valuenow={activePointIdx}
                  aria-valuetext={timeLabel}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                      e.preventDefault();
                      setChartIdx(
                        clamp(
                          activePointIdx + (e.key === "ArrowRight" ? 1 : -1),
                          0,
                          FEED_VALUES.length - 1,
                        ),
                      );
                    }
                  }}
                  onBlur={() => setChartIdx(-1)}
                >
                  <defs>
                    <linearGradient
                      id={`${rawUid}area`}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0"
                        stopColor="var(--ib-ink)"
                        stopOpacity=".14"
                      />
                      <stop
                        offset="1"
                        stopColor="var(--ib-ink)"
                        stopOpacity="0"
                      />
                    </linearGradient>
                  </defs>
                  {[0.25, 0.5, 0.75].map((ratio) => (
                    <line
                      key={ratio}
                      x1="14"
                      x2={chartW - 14}
                      y1={chartH * ratio}
                      y2={chartH * ratio}
                      stroke="var(--ib-line)"
                    />
                  ))}
                  <path d={area} fill={`url(#${rawUid}area)`} />
                  <path
                    d={line}
                    fill="none"
                    stroke="var(--ib-ink)"
                    strokeWidth="1.4"
                    pathLength={1}
                    className="ib-line-draw"
                    opacity=".85"
                  />
                  <line
                    x1={forecastPt[0]}
                    x2={forecastPt[0]}
                    y1="10"
                    y2={chartH - 14}
                    stroke="var(--ib-line-strong)"
                    strokeDasharray="2 3"
                  />
                  <text
                    x={forecastPt[0] - 4}
                    y={chartH - 18}
                    textAnchor="end"
                    fontSize="8"
                    fill="var(--ib-faint)"
                    fontFamily="var(--ib-mono)"
                  >
                    LIVE TAKE
                  </text>
                  {chartIdx >= 0 && (
                    <line
                      x1={activePt[0]}
                      x2={activePt[0]}
                      y1="8"
                      y2={chartH - 14}
                      stroke="var(--ib-ink)"
                      strokeOpacity=".35"
                    />
                  )}
                  {!reduced && chartIdx < 0 && (
                    <circle
                      cx={lastPt[0]}
                      cy={lastPt[1]}
                      r="7"
                      fill="var(--ib-ink)"
                      opacity=".18"
                      className="ib-glow"
                    />
                  )}
                  <circle
                    cx={activePt[0]}
                    cy={activePt[1]}
                    r="3.2"
                    fill="var(--ib-raise)"
                    stroke="var(--ib-ink)"
                    strokeWidth="1.5"
                  />
                  <g
                    transform={`translate(${clamp(activePt[0], 40, chartW - 40)},${activePt[1] < 34 ? activePt[1] + 22 : activePt[1] - 12})`}
                  >
                    <rect
                      x="-30"
                      y="-11"
                      width="60"
                      height="15"
                      rx="2"
                      fill="var(--ib-inv)"
                    />
                    <text
                      x="0"
                      y="-1"
                      textAnchor="middle"
                      fontSize="8.5"
                      fill="var(--ib-inv-ink)"
                      fontFamily="var(--ib-mono)"
                    >
                      {timeLabel}
                    </text>
                  </g>
                </svg>

                <div style={{ marginTop: "auto" }}>
                  <h3>Artist Feed</h3>
                  <p>
                    Share a first verse, a rough demo, a studio clip or a live
                    performance. Give listeners a glimpse of how your songs come
                    together.
                  </p>
                </div>
                <Link
                  href="/waitlist?interest=Artist%20Feed"
                  className="btn soft"
                >
                  Discover Artist Feed
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
