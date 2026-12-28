import { cn } from "../lib/utils";

interface BrandLogoProps {
  className?: string;
  width?: number;
  height?: number;
}

/**
 * Theme-aware Soundgoose full wordmark SVG from Brand Kit.
 * Note: Logo-Dark.svg uses #12263B (for light backgrounds),
 * Logo-Light.svg uses #EDF8FF (for dark backgrounds).
 */
export function BrandLogo({
  className,
  width = 164,
  height = 41,
}: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center", className)}>
      <img
        src="/brand/Logo-Dark.svg"
        alt="Soundgoose"
        width={width}
        height={height}
        className="brand-only-light h-auto w-auto max-h-9"
      />
      <img
        src="/brand/Logo-Light.svg"
        alt="Soundgoose"
        width={width}
        height={height}
        className="brand-only-dark h-auto w-auto max-h-9"
      />
    </span>
  );
}

interface BrandMarkProps {
  className?: string;
  size?: number;
  animated?: boolean;
  priority?: boolean;
  forceVariant?: "light" | "dark";
}

/**
 * Theme-aware Soundgoose logomark SVG from Brand Kit.
 * Swaps dark-ink mark on light surfaces and light-ink mark on dark surfaces.
 * When forceVariant is set, renders that variant directly ("light" for dark backgrounds,
 * "dark" for light backgrounds).
 */
export function BrandMark({
  className,
  size = 240,
  animated = false,
  priority = false,
  forceVariant,
}: BrandMarkProps) {
  const darkInkSrc = animated
    ? "/brand/soundgoose-animated-dark.svg"
    : "/brand/logomark-dark.svg";
  const lightInkSrc = animated
    ? "/brand/soundgoose-animated-light.svg"
    : "/brand/logomark-light.svg";

  if (forceVariant) {
    return (
      <span
        className={cn("inline-flex items-center justify-center", className)}
        style={{ width: size, height: size, aspectRatio: "1 / 1" }}
      >
        <img
          src={forceVariant === "light" ? lightInkSrc : darkInkSrc}
          alt=""
          aria-hidden="true"
          width={size}
          height={size}
          fetchPriority={priority ? "high" : undefined}
          className="h-full w-full object-contain"
        />
      </span>
    );
  }

  return (
    <span
      className={cn("inline-flex items-center justify-center", className)}
      style={{ width: size, height: size, aspectRatio: "1 / 1" }}
    >
      <img
        src={darkInkSrc}
        alt="Soundgoose waveform mark"
        width={size}
        height={size}
        fetchPriority={priority ? "high" : undefined}
        className="brand-only-light h-full w-full object-contain"
      />
      <img
        src={lightInkSrc}
        alt="Soundgoose waveform mark"
        width={size}
        height={size}
        fetchPriority={priority ? "high" : undefined}
        className="brand-only-dark h-full w-full object-contain"
      />
    </span>
  );
}

interface InlineBrandMarkProps {
  className?: string;
  forceVariant?: "light" | "dark";
  gooseFill?: string;
}

/**
 * Inline Brand Kit logomark using exact geometry from soundgoose-animated-*.svg
 * so CSS can trigger the groove animation on site load and on hover without
 * swapping image sources.
 */
export function InlineBrandMark({
  className,
  forceVariant,
  gooseFill = "#008FC8",
}: InlineBrandMarkProps) {
  const barFill =
    forceVariant === "light"
      ? "#EDF8FF"
      : forceVariant === "dark"
        ? "#12263B"
        : "currentColor";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="60 112 392 300"
      role="img"
      aria-label="Soundgoose waveform mark"
      className={cn("brand-mark-svg", className)}
    >
      <g id="sound-goose-mark">
        <g transform="translate(94, 288.5)">
          <rect
            className="sg-b1"
            fill={barFill}
            x="-18"
            y="-33.5"
            width="36"
            height="67"
            rx="18"
          />
        </g>
        <g transform="translate(142, 288.5)">
          <rect
            className="sg-b2"
            fill={barFill}
            x="-17"
            y="-60.5"
            width="34"
            height="121"
            rx="17"
          />
        </g>
        <g transform="translate(192, 289.5)">
          <rect
            className="sg-b3"
            fill={barFill}
            x="-18"
            y="-94.5"
            width="36"
            height="189"
            rx="18"
          />
        </g>
        <g transform="translate(240, 293.5)">
          <rect
            className="sg-b4"
            fill={barFill}
            x="-17"
            y="-76.5"
            width="34"
            height="153"
            rx="17"
          />
        </g>
        <g transform="translate(289, 292)">
          <rect
            className="sg-b5"
            fill={barFill}
            x="-17"
            y="-53"
            width="34"
            height="106"
            rx="17"
          />
        </g>

        <g transform="translate(336.5, 319.5)">
          <path
            className="sg-goose"
            fill={gooseFill}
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
            className="sg-b7"
            fill={barFill}
            x="-17"
            y="-46"
            width="34"
            height="92"
            rx="17"
          />
        </g>
        <g transform="translate(426, 288.5)">
          <rect
            className="sg-b8"
            fill={barFill}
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
