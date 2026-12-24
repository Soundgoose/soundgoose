export interface FeatureItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  detail: string;
  highlights: string[];
  statusLabel?: string;
}

export interface WaitlistPerk {
  title: string;
  description: string;
  tag?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_FEATURES: FeatureItem[] = [
  {
    id: "epk",
    number: "01",
    title: "EPK (Electronic Press Kit)",
    summary: "Your story, identity and music in one place",
    detail:
      "Stop sending scattered Drive links, outdated PDFs, and broken bios. Keep your bio, press photos, featured tracks, and contact details together in a single link ready for venues, press, and labels.",
    highlights: [
      "One shareable link for promoters, journalists, and labels",
      "Bio, press photos, and key tracks always up to date",
      "Built around your visual identity, not a generic link list",
    ],
  },
  {
    id: "artist-feed",
    number: "02",
    title: "Artist Feed",
    summary: "Share rough demos, verses and the work behind your songs",
    detail:
      "Great songs rarely start polished. Post voice memos, work-in-progress beats, lyric drafts, and studio sessions without feeling pressured to only share finished singles.",
    highlights: [
      "Share demos, stems, and verses at any stage",
      "Document how a track evolves from sketch to master",
      "Build a following that cares about your creative process",
    ],
  },
  {
    id: "discover",
    number: "03",
    title: "Discover",
    summary: "Find and connect with artists, labels, and music",
    detail:
      "Move past noisy algorithms built for passive scrolling. Find collaborators, producers, vocalists, and independent labels who actually share your sound and ambition.",
    highlights: [
      "Explore music by scene, craft, and work in progress",
      "Connect directly with artists, producers, and labels",
      "Spot collaborators through real demos, not just finished hits",
    ],
  },
  {
    id: "distribution",
    number: "04",
    title: "Distribution",
    summary: "Prepare to take your music from the studio to release",
    detail:
      "Get every piece lined up before release day. Organize track metadata, credits, artwork, and press assets so moving from final bounce to release is structured instead of chaotic.",
    highlights: [
      "Track credits, artwork, and release checklists in one workspace",
      "Move cleanly from studio demo to release-ready package",
      "Keep your EPK and release story connected at launch",
    ],
    statusLabel: "Coming soon",
  },
];

export const WAITLIST_PERKS: WaitlistPerk[] = [
  {
    title: "Free early Pro access",
    description:
      "The first 100 artists to join the waitlist receive free early Pro access when Soundgoose opens.",
    tag: "First 100 artists",
  },
  {
    title: "Early access to core tools",
    description:
      "Get hands-on with EPK, Artist Feed, and Discover before the public launch.",
  },
  {
    title: "Priority onboarding",
    description:
      "Dedicated setup support to help you import your bio, visuals, and tracks cleanly.",
  },
  {
    title: "Shape what comes next",
    description:
      "Direct line to share feedback and influence release tools as we build Distribution.",
  },
];

// Editable draft FAQ items. Update questions and answers here anytime.
export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-is-soundgoose",
    question: "What is Soundgoose?",
    answer:
      "Soundgoose is a platform built for independent artists to bring their creative journey together: an Electronic Press Kit (EPK), a feed for demos and work in progress, discovery for connecting with artists and labels, and tools to prepare for distribution.",
  },
  {
    id: "who-is-it-for",
    question: "Who is Soundgoose built for?",
    answer:
      "Independent musicians, bedroom producers, vocalists, bands, and anyone releasing or building their music career who wants one organized home for their story, demos, and release prep.",
  },
  {
    id: "early-access-perks",
    question: "What happens after I join the waitlist?",
    answer:
      "We save your spot and send updates as cohorts open. The first 100 artists get free early Pro access, early entry to EPK, Artist Feed, and Discover, and priority onboarding before public launch.",
  },
  {
    id: "finished-music-required",
    question: "Do I need finished songs already on streaming platforms?",
    answer:
      "No. Artist Feed is specifically meant for rough demos, verses, and ideas in progress. You can start building your profile and sharing your process before your first official release.",
  },
  {
    id: "distribution-timeline",
    question: "When will Distribution be available?",
    answer:
      "Distribution is on our roadmap as we prepare the full studio-to-release workflow. Waitlist members will be notified first as we roll out early testing.",
  },
];
