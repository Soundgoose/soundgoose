export const INTEREST_OPTIONS = [
  "E-Press Kit",
  "Artist Feed",
  "Collabs",
  "Distribute",
  "Full Platform",
] as const;

export type InterestOption = (typeof INTEREST_OPTIONS)[number];

const INTEREST_SLUG_MAP: Record<string, InterestOption> = {
  epk: "E-Press Kit",
  "e-press-kit": "E-Press Kit",
  "electronic-press-kit": "E-Press Kit",
  "artist-feed": "Artist Feed",
  collab: "Collabs",
  collabs: "Collabs",
  collaborations: "Collabs",
  distribute: "Distribute",
  distribution: "Distribute",
  "full-platform": "Full Platform",
  full: "Full Platform",
};

export function normalizeInterest(value?: string): InterestOption | "" {
  if (!value) return "";
  if (INTEREST_OPTIONS.includes(value as InterestOption)) {
    return value as InterestOption;
  }
  return INTEREST_SLUG_MAP[value.trim().toLowerCase()] ?? "";
}
