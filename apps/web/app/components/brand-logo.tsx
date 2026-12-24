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
}

/**
 * Theme-aware Soundgoose logomark SVG from Brand Kit.
 * Swaps dark-ink mark on light surfaces and light-ink mark on dark surfaces.
 */
export function BrandMark({
  className,
  size = 240,
  animated = false,
  priority = false,
}: BrandMarkProps) {
  const lightSrc = animated
    ? "/brand/soundgoose-animated-dark.svg"
    : "/brand/logomark-dark.svg";
  const darkSrc = animated
    ? "/brand/soundgoose-animated-light.svg"
    : "/brand/logomark-light.svg";

  return (
    <span
      className={cn("inline-flex items-center justify-center", className)}
      style={{ aspectRatio: "1 / 1" }}
    >
      <img
        src={lightSrc}
        alt="Soundgoose animated waveform mark"
        width={size}
        height={size}
        fetchPriority={priority ? "high" : undefined}
        className="brand-only-light h-full w-full object-contain"
      />
      <img
        src={darkSrc}
        alt="Soundgoose animated waveform mark"
        width={size}
        height={size}
        fetchPriority={priority ? "high" : undefined}
        className="brand-only-dark h-full w-full object-contain"
      />
    </span>
  );
}
