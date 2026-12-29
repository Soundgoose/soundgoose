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
    shirt: "#64748b",
    bg: "#e6e3df",
  },
  {
    hair: "buzz",
    beard: false,
    glasses: true,
    skin: "#a7a19a",
    hairC: "#3d3c3a",
    shirt: "#1f2937",
    bg: "#d7d5d0",
  },
  {
    hair: "bun",
    beard: false,
    glasses: true,
    skin: "#9a8f84",
    hairC: "#1e1d1c",
    shirt: "#475569",
    bg: "#dedbd6",
  },
  {
    hair: "curly",
    beard: false,
    glasses: false,
    skin: "#7f746a",
    hairC: "#1a1918",
    shirt: "#52525b",
    bg: "#d3d0cb",
  },
  {
    hair: "side",
    beard: true,
    glasses: true,
    skin: "#c7c0b8",
    hairC: "#5b5650",
    shirt: "#334155",
    bg: "#e1ded9",
  },
] as const;

const AVATAR_NODES = [
  { x: 102, y: 34, name: "Songwriter" },
  { x: 56, y: 66, name: "Vocalist" },
  { x: 112, y: 95, name: "Producer" },
  { x: 60, y: 128, name: "Guitarist" },
  { x: 108, y: 158, name: "Drummer" },
] as const;

const EPK_SHEETS = [
  {
    artist: "ANAGH",
    meta: "INDIE FOLK · EPK",
    city: "Portland, OR",
    tracks: [
      { name: "Paper Lanterns", time: "03:18" },
      { name: "Low Tide Demo", time: "02:47" },
    ],
  },
  {
    artist: "Jerry",
    meta: "NEO-SOUL · EPK",
    city: "Chicago, IL",
    tracks: [
      { name: "Midnight Tape", time: "03:42" },
      { name: "Hold On Tight", time: "04:05" },
    ],
  },
  {
    artist: "Vollmun",
    meta: "ALT POP · EPK",
    city: "London, UK",
    tracks: [
      { name: "Static Skies", time: "02:54" },
      { name: "Glass Harbour", time: "03:31" },
    ],
  },
] as const;

const DISTRIBUTORS = [
  { id: "spotify", label: "Spotify", x: 50, y: 26, side: "left" },
  { id: "apple", label: "Apple Music", x: 50, y: 74, side: "left" },
  { id: "youtube", label: "YouTube", x: 50, y: 122, side: "left" },
  { id: "amazon", label: "Amazon", x: 250, y: 26, side: "right" },
  { id: "tidal", label: "Tidal", x: 250, y: 74, side: "right" },
  { id: "deezer", label: "Deezer", x: 250, y: 122, side: "right" },
] as const;

const COLLAB_DEMOS = [
  {
    artist: "ANAGH",
    initials: "AN",
    title: "Paper Lanterns (v2)",
    stage: "Demo",
    duration: "1:42",
    progress: 0.58,
    bars: [6, 10, 14, 9, 16, 12, 8, 15, 11, 7, 13, 10, 15, 9, 12, 6, 9, 13],
  },
  {
    artist: "Jerry",
    initials: "JR",
    title: "Bridge vocal idea",
    stage: "Voice memo",
    duration: "0:58",
    progress: 0.34,
    bars: [5, 8, 12, 15, 10, 7, 11, 14, 9, 12, 6, 8, 13, 11, 7, 9, 5, 8],
  },
  {
    artist: "Vollmun",
    initials: "VM",
    title: "Rooftop guitar take",
    stage: "Rough mix",
    duration: "2:15",
    progress: 0.45,
    bars: [8, 13, 10, 15, 12, 16, 9, 11, 14, 8, 12, 15, 10, 7, 13, 11, 8, 6],
  },
] as const;

const FEED_POSTS = [
  {
    id: "anagh-post",
    author: "ANAGH",
    initials: "AN",
    handle: "@anagh",
    time: "2m",
    text: "Just bounced a new verse on Paper Lanterns — kept the room mic raw on the chorus. Leave the tape hiss in?",
    replies: 4,
    likes: 18,
    reposts: 3,
    reply: {
      author: "Jerry",
      initials: "JR",
      handle: "@jerry",
      time: "1m",
      text: "Keep it. That warmth makes the chorus hit way harder than an overly clean take.",
      likes: 9,
    },
  },
  {
    id: "vollmun-post",
    author: "Vollmun",
    initials: "VM",
    handle: "@vollmun",
    time: "14m",
    text: "Tracking guitar straight through a cassette deck tonight. Anyone else ditching plugins for first demos?",
    replies: 7,
    likes: 24,
    reposts: 5,
    reply: null,
  },
] as const;

/**
 * Exact Soundgoose logomark geometry matching BrandLogo / InlineBrandMark.
 */
function SoundgooseMarkSvg({
  x,
  y,
  width,
  height,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
}) {
  return (
    <svg
      x={x}
      y={y}
      width={width}
      height={height}
      viewBox="60 112 392 300"
      aria-hidden="true"
    >
      <g>
        <g transform="translate(94, 288.5)">
          <rect
            fill="var(--ib-soft)"
            x="-18"
            y="-33.5"
            width="36"
            height="67"
            rx="18"
          />
        </g>
        <g transform="translate(142, 288.5)">
          <rect
            fill="var(--ib-soft)"
            x="-17"
            y="-60.5"
            width="34"
            height="121"
            rx="17"
          />
        </g>
        <g transform="translate(192, 289.5)">
          <rect
            fill="var(--ib-soft)"
            x="-18"
            y="-94.5"
            width="36"
            height="189"
            rx="18"
          />
        </g>
        <g transform="translate(240, 293.5)">
          <rect
            fill="var(--ib-soft)"
            x="-17"
            y="-76.5"
            width="34"
            height="153"
            rx="17"
          />
        </g>
        <g transform="translate(289, 292)">
          <rect
            fill="var(--ib-soft)"
            x="-17"
            y="-53"
            width="34"
            height="106"
            rx="17"
          />
        </g>
        <g transform="translate(336.5, 319.5)">
          <path
            fill="#008FC8"
            d="M -17.5 -157.5
              C -17.5 -177.5 -4.5 -192.5 15.5 -192.5
              C 29.5 -192.5 39.5 -185.5 45.5 -175.5
              C 49.5 -170 57.5 -167 63.5 -161.5
              C 64 -159.5 63.5 -158.5 60.5 -158.5
              L 28.5 -158.5
              C 21.5 -158.5 17.5 -153.5 17.5 -143.5
              L 17.5 19
              A 17.5 17.5 0 0 1 -17.5 19
              Z"
          />
        </g>
        <g transform="translate(385, 290)">
          <rect
            fill="var(--ib-soft)"
            x="-17"
            y="-46"
            width="34"
            height="92"
            rx="17"
          />
        </g>
        <g transform="translate(426, 288.5)">
          <rect
            fill="var(--ib-soft)"
            x="-11"
            y="-24.5"
            width="22"
            height="49"
            rx="11"
          />
        </g>
      </g>
    </svg>
  );
}

function Portrait({
  index,
  size = 24,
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
          <stop offset="1" stopColor="#b4b0aa" />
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

function DistributorIcon({ id }: { id: (typeof DISTRIBUTORS)[number]["id"] }) {
  if (id === "spotify") {
    return (
      <svg
        x="-7"
        y="-7"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M6.5 9.5c3.8-1 7.8-.7 11 1.1" />
        <path d="M7.5 13c3-.8 6.2-.5 8.8.9" />
        <path d="M8.5 16.4c2.3-.5 4.7-.3 6.7.7" />
      </svg>
    );
  }
  if (id === "apple") {
    return (
      <svg
        x="-6.5"
        y="-6.5"
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M9 18V6l11-2v12" />
        <circle cx="6.5" cy="18" r="2.5" />
        <circle cx="17.5" cy="16" r="2.5" />
      </svg>
    );
  }
  if (id === "youtube") {
    return (
      <svg
        x="-6.5"
        y="-6.5"
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2.5" y="5" width="19" height="14" rx="4" />
        <path d="m10 9 5.5 3L10 15V9Z" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (id === "amazon") {
    return (
      <svg
        x="-6.5"
        y="-6.5"
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4.5 14c4.2 3.8 10.6 3.9 15 .2" />
        <path d="m16.5 13.5 3.3.5-.7 3.2" />
        <path d="M9 7.5a3 3 0 0 1 6 0v3.5" />
      </svg>
    );
  }
  if (id === "tidal") {
    return (
      <svg
        x="-6.5"
        y="-6.5"
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <rect
          x="4.5"
          y="7"
          width="3.6"
          height="3.6"
          transform="rotate(45 6.3 8.8)"
        />
        <rect
          x="10.2"
          y="7"
          width="3.6"
          height="3.6"
          transform="rotate(45 12 8.8)"
        />
        <rect
          x="15.9"
          y="7"
          width="3.6"
          height="3.6"
          transform="rotate(45 17.7 8.8)"
        />
        <rect
          x="10.2"
          y="12.7"
          width="3.6"
          height="3.6"
          transform="rotate(45 12 14.5)"
        />
      </svg>
    );
  }
  return (
    <svg
      x="-6.5"
      y="-6.5"
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <rect x="4" y="13" width="3" height="6" rx="1" />
      <rect x="8.5" y="9" width="3" height="10" rx="1" />
      <rect x="13" y="11" width="3" height="8" rx="1" />
      <rect x="17.5" y="6" width="3" height="13" rx="1" />
    </svg>
  );
}

export function JourneySection() {
  const rawUid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const secRef = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);
  const [inView, setInView] = useState(false);
  const [epkStep, setEpkStep] = useState(0);
  const [epkHoverPerson, setEpkHoverPerson] = useState(-1);
  const [epkHoverRight, setEpkHoverRight] = useState(false);
  const [distHover, setDistHover] = useState(-1);
  const [distAuto, setDistAuto] = useState(0);
  const [feedHover, setFeedHover] = useState(-1);
  const [feedAuto, setFeedAuto] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    const el = secRef.current;
    if (!el || reduced) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;
    const t = window.setInterval(() => setEpkStep((s) => s + 1), 3200);
    return () => window.clearInterval(t);
  }, [reduced]);

  useEffect(() => {
    if (reduced || distHover >= 0) return;
    const t = window.setInterval(
      () => setDistAuto((i) => (i + 1) % DISTRIBUTORS.length),
      1500,
    );
    return () => window.clearInterval(t);
  }, [reduced, distHover]);

  useEffect(() => {
    if (reduced || feedHover >= 0) return;
    const t = window.setInterval(
      () => setFeedAuto((i) => (i + 1) % COLLAB_DEMOS.length),
      2800,
    );
    return () => window.clearInterval(t);
  }, [reduced, feedHover]);

  const activeDist = distHover >= 0 ? distHover : reduced ? -1 : distAuto;
  const activeFeed = feedHover >= 0 ? feedHover : feedAuto;

  // EPK diagram geometry: people on the left connect straight to ONE center Soundgoose logo,
  // and EPK sheets stack on the right.
  const hubX = 292;
  const hubY = 95;
  const hubW = 68;
  const hubH = 56;

  const personPath = (node: (typeof AVATAR_NODES)[number]) => {
    const startX = node.x + 15;
    const endX = hubX - hubW / 2;
    const midX = startX + (endX - startX) * 0.55;
    return `M${startX},${node.y} C${midX},${node.y} ${midX},${hubY} ${endX},${hubY}`;
  };

  const epkOutPaths = [
    `M${hubX + hubW / 2},${hubY - 8} C362,${hubY - 8} 382,76 416,76`,
    `M${hubX + hubW / 2},${hubY + 8} C362,${hubY + 8} 382,114 416,114`,
  ];

  // Distribution diagram geometry: center Soundgoose logo sends the track outward to 6 distributors.
  const distPath = (idx: number) => {
    const d = DISTRIBUTORS[idx]!;
    const isLeft = d.side === "left";
    const startX = isLeft ? 126 : 174;
    const endX = isLeft ? d.x + 16 : d.x - 16;
    const midX = isLeft ? 102 : 198;
    return `M${startX},74 H${midX} V${d.y} H${endX}`;
  };

  const currentEpk = EPK_SHEETS[epkStep % EPK_SHEETS.length]!;

  return (
    <section id="journey" className="ib-root">
      <div className="ib-shell">
        <div
          ref={secRef}
          className="ib-sec"
          data-in={inView || reduced ? "1" : "0"}
        >
          <div className="ib-head">
            <span className="kicker">The artist journey</span>
            <h2 className="ib-h2">
              <span>From the idea</span>
              <span className="ib-muted">to the world.</span>
            </h2>
          </div>

          <div className="ib-bento">
            {/* EPK — col-span-2 */}
            <div id="epk" className="ib-bento-card ib-span-2">
              <div className="ib-bento-bg ib-bento-bg-epk">
                <svg
                  className="ib-diagram"
                  viewBox="0 0 640 190"
                  role="img"
                  aria-label="Artists and collaborators connect through the Soundgoose logo into shareable EPKs"
                >
                  {/* Lines from people directly into the single center Soundgoose logo */}
                  {AVATAR_NODES.map((node, idx) => {
                    const p = personPath(node);
                    const isHot = epkHoverPerson === idx;
                    return (
                      <g key={node.name}>
                        <path
                          d={p}
                          className={`ib-flow${isHot ? " ib-flow-on" : ""}`}
                        />
                        {!reduced && (
                          <circle
                            r="2.1"
                            className="ib-pkt"
                            opacity={isHot ? 1 : 0.72}
                          >
                            <animateMotion
                              dur={`${2.6 + (idx % 3) * 0.45}s`}
                              begin={`${idx * 0.42}s`}
                              repeatCount="indefinite"
                              path={p}
                            />
                          </circle>
                        )}
                      </g>
                    );
                  })}

                  {/* Lines from the center Soundgoose logo out to the EPK cards */}
                  {epkOutPaths.map((p, idx) => (
                    <g key={p}>
                      <path
                        d={p}
                        className={`ib-flow${epkHoverRight ? " ib-flow-on" : ""}${idx === 1 ? " ib-dash" : ""}`}
                      />
                      {!reduced && (
                        <circle r="2.2" className="ib-pkt">
                          <animateMotion
                            dur={`${2.1 + idx * 0.45}s`}
                            begin={`${idx * 0.5}s`}
                            repeatCount="indefinite"
                            path={p}
                          />
                        </circle>
                      )}
                    </g>
                  ))}

                  {/* People nodes on the left */}
                  {AVATAR_NODES.map((node, idx) => (
                    <g
                      key={node.name}
                      className="ib-av"
                      tabIndex={0}
                      role="img"
                      aria-label={node.name}
                      onMouseEnter={() => setEpkHoverPerson(idx)}
                      onMouseLeave={() => setEpkHoverPerson(-1)}
                      onFocus={() => setEpkHoverPerson(idx)}
                      onBlur={() => setEpkHoverPerson(-1)}
                    >
                      <svg
                        x={node.x - 14}
                        y={node.y - 14}
                        width="28"
                        height="28"
                        viewBox="0 0 28 28"
                        overflow="visible"
                      >
                        <clipPath id={`${rawUid}avc${idx}`}>
                          <circle cx="14" cy="14" r="14" />
                        </clipPath>
                        <g clipPath={`url(#${rawUid}avc${idx})`}>
                          <Portrait index={idx} size={28} uid={`${rawUid}f`} />
                        </g>
                        <circle
                          cx="14"
                          cy="14"
                          r="13.25"
                          fill="none"
                          stroke={
                            epkHoverPerson === idx
                              ? "var(--ib-ink)"
                              : "var(--ib-line-strong)"
                          }
                          strokeWidth="1.5"
                        />
                      </svg>
                      <g
                        className="ib-av-tip"
                        transform={`translate(${node.x},${node.y - 21})`}
                      >
                        <rect
                          x={-node.name.length * 2.7 - 7}
                          y="-9"
                          width={node.name.length * 5.4 + 14}
                          height="15"
                          rx="4"
                          fill="var(--ib-inv)"
                        />
                        <text
                          x="0"
                          y="1.5"
                          textAnchor="middle"
                          fontSize="8.5"
                          fontWeight="500"
                          fill="var(--ib-inv-ink)"
                          fontFamily="var(--ib-sans)"
                        >
                          {node.name}
                        </text>
                      </g>
                    </g>
                  ))}

                  {/* Single center Soundgoose logo mark */}
                  <g
                    transform={`translate(${hubX - hubW / 2},${hubY - hubH / 2})`}
                  >
                    <rect
                      width={hubW}
                      height={hubH}
                      rx="14"
                      className="ib-node"
                      style={{
                        filter: "drop-shadow(0 8px 18px rgba(18,38,59,0.08))",
                      }}
                    />
                    <SoundgooseMarkSvg x={15} y={13} width={38} height={30} />
                  </g>

                  {/* Fanned EPK sheets on the right */}
                  <g
                    onMouseEnter={() => setEpkHoverRight(true)}
                    onMouseLeave={() => setEpkHoverRight(false)}
                  >
                    {[2, 1, 0].map((c) => {
                      const sheetIdx =
                        (epkStep - c + EPK_SHEETS.length * 10) %
                        EPK_SHEETS.length;
                      const isFront = c === 0;
                      return (
                        <g
                          key={
                            isFront
                              ? `front-${epkStep}`
                              : `back-${c}-${sheetIdx}`
                          }
                          transform={`translate(${416 + c * 13},${36 - c * 8})`}
                          opacity={isFront ? 1 : c === 1 ? 0.65 : 0.35}
                        >
                          <g className={isFront ? "ib-sheet-new" : undefined}>
                            <rect
                              width="166"
                              height="118"
                              rx="10"
                              fill="var(--ib-raise)"
                              stroke={
                                epkHoverRight && isFront
                                  ? "var(--ib-ink)"
                                  : "var(--ib-line-strong)"
                              }
                            />
                            {isFront && (
                              <>
                                <svg
                                  x="13"
                                  y="13"
                                  width="28"
                                  height="28"
                                  viewBox="0 0 28 28"
                                >
                                  <clipPath id={`${rawUid}epkcov`}>
                                    <rect width="28" height="28" rx="6" />
                                  </clipPath>
                                  <g clipPath={`url(#${rawUid}epkcov)`}>
                                    <Portrait
                                      index={epkStep % PORTRAITS.length}
                                      size={28}
                                      uid={`${rawUid}e`}
                                    />
                                  </g>
                                </svg>
                                <text
                                  x="49"
                                  y="25"
                                  fontSize="10.5"
                                  fontWeight="600"
                                  fill="var(--ib-soft)"
                                  fontFamily="var(--ib-sans)"
                                >
                                  {currentEpk.artist}
                                </text>
                                <text
                                  x="49"
                                  y="36"
                                  fontSize="6.8"
                                  letterSpacing="0.7"
                                  fill="var(--ib-muted)"
                                  fontFamily="var(--ib-mono)"
                                >
                                  {currentEpk.meta}
                                </text>

                                <line
                                  x1="13"
                                  y1="49"
                                  x2="153"
                                  y2="49"
                                  stroke="var(--ib-line)"
                                />

                                {currentEpk.tracks.map((track, tIdx) => {
                                  const rowY = 60 + tIdx * 20;
                                  return (
                                    <g key={track.name}>
                                      <rect
                                        x="13"
                                        y={rowY - 2}
                                        width="140"
                                        height="16"
                                        rx="4"
                                        fill="var(--ib-line)"
                                        opacity={tIdx === 0 ? 0.55 : 0.25}
                                      />
                                      <path
                                        d={`M20,${rowY + 3} l5,3 -5,3 Z`}
                                        fill="var(--ib-ink)"
                                      />
                                      <text
                                        x="30"
                                        y={rowY + 8.5}
                                        fontSize="8"
                                        fill="var(--ib-soft)"
                                        fontFamily="var(--ib-sans)"
                                      >
                                        {track.name}
                                      </text>
                                      <text
                                        x="146"
                                        y={rowY + 8.5}
                                        textAnchor="end"
                                        fontSize="7"
                                        fill="var(--ib-muted)"
                                        fontFamily="var(--ib-mono)"
                                      >
                                        {track.time}
                                      </text>
                                    </g>
                                  );
                                })}

                                <text
                                  x="13"
                                  y="108"
                                  fontSize="6.8"
                                  fill="var(--ib-muted)"
                                  fontFamily="var(--ib-sans)"
                                >
                                  {currentEpk.city}
                                </text>
                                <rect
                                  x="112"
                                  y="99"
                                  width="41"
                                  height="12"
                                  rx="6"
                                  fill="var(--ib-ink)"
                                  opacity="0.12"
                                />
                                <text
                                  x="132.5"
                                  y="107.2"
                                  textAnchor="middle"
                                  fontSize="6.3"
                                  fontWeight="600"
                                  fill="var(--ib-ink)"
                                  fontFamily="var(--ib-mono)"
                                >
                                  PRESS KIT
                                </text>
                              </>
                            )}
                          </g>
                        </g>
                      );
                    })}
                  </g>
                </svg>
              </div>

              <div className="ib-bento-body">
                <div className="ib-bento-copy">
                  <h3>Your identity. Your E-Press Kit.</h3>
                  <p>
                    Bring your story, press photos, and selected tracks together
                    in one shareable E-Press Kit.
                  </p>
                </div>
                <Link href="/features/epk" className="btn soft ib-bento-cta">
                  Explore E-Press Kit
                </Link>
              </div>
            </div>

            {/* Music Distribution — col-span-1 */}
            <div id="distribution" className="ib-bento-card">
              <div className="ib-bento-bg ib-bento-bg-dist">
                <svg
                  className="ib-diagram"
                  viewBox="0 0 300 156"
                  role="group"
                  aria-label="Distribute your track from Soundgoose to major streaming platforms"
                >
                  {DISTRIBUTORS.map((d, idx) => (
                    <path
                      key={d.id}
                      d={distPath(idx)}
                      className={`ib-flow${activeDist === idx ? " ib-flow-on" : ""}`}
                    />
                  ))}
                  {!reduced && activeDist >= 0 && (
                    <circle key={activeDist} r="2.3" className="ib-pkt">
                      <animateMotion
                        dur="1.05s"
                        repeatCount="indefinite"
                        path={distPath(activeDist)}
                      />
                    </circle>
                  )}
                  <g transform="translate(126,52)">
                    <rect
                      width="48"
                      height="44"
                      rx="11"
                      className="ib-node"
                      style={{
                        filter: "drop-shadow(0 6px 14px rgba(18,38,59,0.08))",
                      }}
                    />
                    <SoundgooseMarkSvg x={9} y={10} width={30} height={24} />
                  </g>
                  <text
                    x="150"
                    y="112"
                    textAnchor="middle"
                    fontSize="7.5"
                    letterSpacing="0.06em"
                    fill="var(--ib-faint)"
                    fontFamily="var(--ib-mono)"
                  >
                    YOUR TRACK
                  </text>
                  {DISTRIBUTORS.map((d, idx) => {
                    const isOn = activeDist === idx;
                    return (
                      <g
                        key={d.id}
                        className={`ib-tool${isOn ? " ib-tool-on" : ""}`}
                        tabIndex={0}
                        role="button"
                        aria-label={d.label}
                        onMouseEnter={() => setDistHover(idx)}
                        onMouseLeave={() => setDistHover(-1)}
                        onFocus={() => setDistHover(idx)}
                        onBlur={() => setDistHover(-1)}
                        onClick={() => setDistHover(idx)}
                      >
                        <rect
                          x={d.x - 16}
                          y={d.y - 14}
                          width="32"
                          height="28"
                          rx="8"
                          className="ib-node"
                        />
                        <g
                          transform={`translate(${d.x},${d.y})`}
                          style={{
                            color: isOn ? "var(--ib-ink)" : "var(--ib-soft)",
                          }}
                        >
                          <DistributorIcon id={d.id} />
                        </g>
                        <text
                          x={d.x}
                          y={d.y + 23}
                          textAnchor="middle"
                          fontSize="7.5"
                          fontWeight={isOn ? "600" : "450"}
                          fill={isOn ? "var(--ib-ink)" : "var(--ib-muted)"}
                          fontFamily="var(--ib-sans)"
                          style={{ transition: "fill .25s" }}
                        >
                          {d.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="ib-bento-body">
                <div className="ib-bento-copy">
                  <div className="ib-title-row">
                    <h3>Distribute</h3>
                    <span className="ib-badge">Coming soon</span>
                  </div>
                  <p>Take your final master from studio to release day.</p>
                </div>
                <Link
                  href="/features/distribute"
                  className="btn soft ib-bento-cta"
                >
                  Explore Distribute
                </Link>
              </div>
            </div>

            {/* Collabs — col-span-1 */}
            <div id="collaborations" className="ib-bento-card">
              <div className="ib-bento-bg ib-bento-bg-collabs">
                <div
                  className="ib-feed-preview"
                  role="list"
                  aria-label="Recent collaboration demo tracks"
                  onMouseLeave={() => setFeedHover(-1)}
                >
                  {COLLAB_DEMOS.map((item, idx) => {
                    const isActive = activeFeed === idx;
                    const playedCount = Math.round(
                      item.bars.length * item.progress,
                    );
                    return (
                      <button
                        key={item.title}
                        type="button"
                        role="listitem"
                        aria-pressed={isActive}
                        className={`ib-feed-row${isActive ? " is-active" : ""}`}
                        onMouseEnter={() => setFeedHover(idx)}
                        onFocus={() => setFeedHover(idx)}
                        onClick={() => setFeedHover(idx)}
                      >
                        <span className="ib-feed-avatar" aria-hidden="true">
                          {item.initials}
                        </span>
                        <span className="ib-feed-meta">
                          <span className="ib-feed-top">
                            <span className="ib-feed-artist">
                              {item.artist}
                            </span>
                            <span className="ib-feed-tag">{item.stage}</span>
                          </span>
                          <span className="ib-feed-track">
                            <span className="ib-feed-play" aria-hidden="true">
                              {isActive ? (
                                <svg
                                  width="8"
                                  height="8"
                                  viewBox="0 0 10 10"
                                  fill="currentColor"
                                >
                                  <rect
                                    x="2"
                                    y="1.5"
                                    width="2.2"
                                    height="7"
                                    rx="0.6"
                                  />
                                  <rect
                                    x="5.8"
                                    y="1.5"
                                    width="2.2"
                                    height="7"
                                    rx="0.6"
                                  />
                                </svg>
                              ) : (
                                <svg
                                  width="8"
                                  height="8"
                                  viewBox="0 0 10 10"
                                  fill="currentColor"
                                >
                                  <path d="M2.5 1.5l6 3.5-6 3.5v-7z" />
                                </svg>
                              )}
                            </span>
                            <span className="ib-feed-title">{item.title}</span>
                          </span>
                        </span>
                        <span className="ib-feed-wave" aria-hidden="true">
                          {item.bars.slice(0, 12).map((h, bIdx) => (
                            <span
                              key={bIdx}
                              className={
                                isActive && bIdx < playedCount
                                  ? "ib-feed-bar is-played"
                                  : "ib-feed-bar"
                              }
                              style={{ height: `${Math.min(h, 14)}px` }}
                            />
                          ))}
                        </span>
                        <span className="ib-feed-time">{item.duration}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="ib-bento-body">
                <div className="ib-bento-copy">
                  <h3>Collabs</h3>
                  <p>
                    Share demos and stems with artists, producers, and
                    vocalists.
                  </p>
                </div>
                <Link href="/features/collab" className="btn soft ib-bento-cta">
                  Explore Collabs
                </Link>
              </div>
            </div>

            {/* Artist Feed — col-span-2 (Reddit / X style chat) */}
            <div id="artist-feed" className="ib-bento-card ib-span-2">
              <div className="ib-bento-bg ib-bento-bg-chat">
                <div
                  className="ib-chat-feed"
                  role="feed"
                  aria-label="Artist Feed conversations"
                >
                  {FEED_POSTS.map((post) => (
                    <article key={post.id} className="ib-chat-post">
                      <span className="ib-feed-avatar" aria-hidden="true">
                        {post.initials}
                      </span>
                      <div className="ib-chat-body">
                        <div className="ib-chat-header">
                          <span className="ib-chat-author">{post.author}</span>
                          <span className="ib-chat-handle">{post.handle}</span>
                          <span className="ib-chat-dot" aria-hidden="true">
                            ·
                          </span>
                          <span className="ib-chat-time">{post.time}</span>
                        </div>
                        <p className="ib-chat-text">{post.text}</p>
                        <div className="ib-chat-actions" aria-hidden="true">
                          <span className="ib-chat-stat">
                            <svg
                              width="11"
                              height="11"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                            </svg>
                            {post.replies}
                          </span>
                          <span className="ib-chat-stat">
                            <svg
                              width="11"
                              height="11"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M17 1l4 4-4 4" />
                              <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                              <path d="M7 23l-4-4 4-4" />
                              <path d="M21 13v2a4 4 0 0 1-4 4H3" />
                            </svg>
                            {post.reposts}
                          </span>
                          <span className="ib-chat-stat">
                            <svg
                              width="11"
                              height="11"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                            </svg>
                            {post.likes}
                          </span>
                        </div>

                        {post.reply && (
                          <div className="ib-chat-reply">
                            <span
                              className="ib-feed-avatar ib-chat-avatar-sm"
                              aria-hidden="true"
                            >
                              {post.reply.initials}
                            </span>
                            <div className="ib-chat-body">
                              <div className="ib-chat-header">
                                <span className="ib-chat-author">
                                  {post.reply.author}
                                </span>
                                <span className="ib-chat-handle">
                                  {post.reply.handle}
                                </span>
                                <span
                                  className="ib-chat-dot"
                                  aria-hidden="true"
                                >
                                  ·
                                </span>
                                <span className="ib-chat-time">
                                  {post.reply.time}
                                </span>
                              </div>
                              <p className="ib-chat-text">{post.reply.text}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <div className="ib-bento-body">
                <div className="ib-bento-copy">
                  <h3>Artist Feed</h3>
                  <p>
                    Share first verses, trade feedback on rough takes, and chat
                    with other independent artists.
                  </p>
                </div>
                <Link
                  href="/features/artist-feed"
                  className="btn soft ib-bento-cta"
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
