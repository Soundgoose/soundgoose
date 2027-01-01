<div align="center">

# Soundgoose

**Marketing site, waitlist, blog, and newsletter frontend for independent artists.**

Built with Next.js 16, React 19, Tailwind CSS v4, Motion, and Turborepo.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss)
![Turborepo](https://img.shields.io/badge/Turborepo-2-EF4444?style=flat-square&logo=turborepo)
![pnpm](https://img.shields.io/badge/pnpm-11-F69220?style=flat-square&logo=pnpm)

</div>

---

## Overview

`soundgoose` is a Turborepo monorepo housing the public Soundgoose web application (`apps/web`), internal docs app (`apps/docs`), and shared workspace packages. Content for the blog and newsletter is pulled from [Soundgoose Studio](https://github.com/Soundgoose/studio) (Payload CMS), and waitlist signups are synced directly into **Attio CRM**.

## Highlights

- **Landing & Feature Pages** — Marketing homepage plus dedicated pages for E-Press Kit (`/features/epk`), Artist Feed (`/features/artist-feed`), Collabs (`/features/collab`), Distribute (`/features/distribute`), Compare (`/compare`), and About (`/about`).
- **Attio-Backed Waitlist** — Server Action (`joinWaitlist`) upserts the contact into Attio **People** and adds an entry to the **Waitlist** list with timestamp, `artist_name`, `music_link`, role/interest (`utm_content`), UTMs, referral, and Vercel geo headers.
- **Validated Music & Social Links** — Shared client/server validation (`apps/web/app/waitlist/music-link.ts`) restricts optional links to supported music and artist social platforms (Spotify, Apple Music, SoundCloud, Bandcamp, YouTube, Instagram, TikTok, Linktree, etc.) and rejects bare homepages or spoofed domains.
- **CMS-Powered Blog & Newsletter** — Server-rendered `/blog`, `/blog/[slug]`, `/newsletter`, and `/newsletter/[slug]` routes powered by Soundgoose Studio's REST API.
- **Staging Access Gate** — Optional passcode-protected gateway (`/access`) controlled by environment variables.
- **Legal & SEO** — Privacy Policy, Terms of Use, Cookie Policy, License & Publishing Agreements, Community Guidelines, `robots.txt`, and `sitemap.xml`.

## Repository Structure

```text
soundgoose/
├── apps/
│   ├── web/                  # Main Soundgoose website (Next.js 16, port 3000)
│   │   └── app/
│   │       ├── actions.ts    # Waitlist Server Action (Attio integration)
│   │       ├── waitlist/     # Waitlist page, form, interests, link validator
│   │       ├── features/     # EPK, Artist Feed, Collab, Distribute pages
│   │       ├── blog/         # Blog index & article pages (from Studio CMS)
│   │       ├── newsletter/   # Newsletter index & issue pages (from Studio CMS)
│   │       ├── access/       # Optional staging passcode gateway
│   │       └── components/   # Nav, hero, FAQ, footer, cookie consent, UI
│   └── docs/                 # Docs Next.js app (port 3001)
├── packages/
│   ├── ui/                   # Shared React component library (@repo/ui)
│   ├── eslint-config/        # Shared ESLint configs (@repo/eslint-config)
│   └── typescript-config/    # Shared TS configs (@repo/typescript-config)
├── turbo.json
└── pnpm-workspace.yaml
```

> **Note:** A convenience symlink `web -> apps/web` exists at the repository root.

## Getting Started

### Prerequisites

- **Node.js** `>= 24`
- **pnpm** `11.25.0` (matches `packageManager` in `package.json`)

### Install & Run

```bash
pnpm install
pnpm dev
```

To run only the main website:

```bash
pnpm exec turbo dev --filter=web
```

The site runs at **http://localhost:3000**.

## Environment Variables

Create `apps/web/.env.local` for local development:

| Variable                     |      Required      | Purpose                                                                                                                                      |
| :--------------------------- | :----------------: | :------------------------------------------------------------------------------------------------------------------------------------------- |
| `ATTIO_API_KEY`              | Yes (for waitlist) | Attio workspace API token (`list_configuration:read`, `list_entry:read-write`, `object_configuration:read`, `record_permission:read-write`). |
| `ATTIO_WAITLIST_LIST_SLUG`   |         No         | Attio list slug to upsert entries into (defaults to `waitlist`).                                                                             |
| `ATTIO_WAITLIST_LIST_ID`     |         No         | Optional Attio list UUID; takes precedence over `ATTIO_WAITLIST_LIST_SLUG`.                                                                  |
| `PURELYMAIL_USER`            |  Yes (for email)   | Purelymail SMTP username (or set `SMTP_USER`). Used for artist welcome emails.                                                               |
| `PURELYMAIL_PASSWORD`        |  Yes (for email)   | Purelymail SMTP password (or set `SMTP_PASS`).                                                                                               |
| `SMTP_HOST`                  |         No         | SMTP host override (defaults to `smtp.purelymail.com`).                                                                                      |
| `SMTP_PORT`                  |         No         | SMTP port override (defaults to `465`).                                                                                                      |
| `EMAIL_FROM_ADDRESS`         |         No         | Sender email address (defaults to `hello@soundgoose.com`).                                                                                   |
| `EMAIL_FROM_NAME`            |         No         | Sender display name (defaults to `Hello from Soundgoose`).                                                                                   |
| `RESEND_API_KEY`             |         No         | Optional Resend API key. Used automatically when SMTP credentials are not set.                                                               |
| `STUDIO_API_URL`             |         No         | Base URL of Soundgoose Studio (e.g. `http://localhost:3001`) for blog/newsletter content.                                                    |
| `CMS_API_URL`                |         No         | Alternative CMS base URL fallback.                                                                                                           |
| `NEXT_PUBLIC_SITE_URL`       |         No         | Canonical site URL for metadata and `sitemap.xml`.                                                                                           |
| `NEXT_PUBLIC_ALLOW_INDEXING` |         No         | Set to enable search engine indexing.                                                                                                        |
| `GATEWAY_PASSCODE`           |         No         | Enables the `/access` staging passcode gate when set.                                                                                        |
| `STAGING_PASSCODE`           |         No         | Alternate passcode variable supported by the gateway.                                                                                        |
| `GATEWAY_SESSION_SECRET`     |         No         | Secret used to sign gateway session cookies.                                                                                                 |
| `GATEWAY_COOKIE_NAME`        |         No         | Custom cookie name for the gateway session.                                                                                                  |
| `GATEWAY_TITLE`              |         No         | Custom heading shown on the `/access` page.                                                                                                  |

### Attio Waitlist List Schema

The `waitlist` list in Attio expects the following writable attributes:

- **Core:** `signed_up_at` (timestamp), `artist_name`, `role`, `interest`, `music_link` (text)
- **Attribution:** `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `referral` (text)
- **Geo (from Vercel headers):** `country`, `city`, `region`, `timezone` (text)
- **Email tracking (optional):** `email_status`, `email_error` (text)

## Scripts

Run from the repository root:

| Command             | Description                                              |
| :------------------ | :------------------------------------------------------- |
| `pnpm dev`          | Start dev servers for workspace apps                     |
| `pnpm build`        | Build all apps and packages via Turborepo                |
| `pnpm check-types`  | Run `next typegen` and `tsc --noEmit` across workspaces  |
| `pnpm lint`         | Run ESLint across workspaces                             |
| `pnpm format`       | Format `ts`, `tsx`, `md`, and `json` files with Prettier |
| `pnpm format:check` | Check formatting without modifying files                 |
| `pnpm validate`     | Run `lint`, `check-types`, and `build`                   |

Filter to a single app when needed:

```bash
pnpm exec turbo build --filter=web
pnpm exec turbo check-types --filter=web
```

## Working with Soundgoose Studio

For blog and newsletter pages to populate locally, start the companion **studio** repository on port `3001` and set:

```env
STUDIO_API_URL=http://localhost:3001
```

If Studio is unreachable, `next build` and non-CMS routes still succeed; blog/newsletter fetches log a connection error and fall back gracefully.

## Key Routes (`apps/web`)

| Route                                                                  | Description                                             |
| :--------------------------------------------------------------------- | :------------------------------------------------------ |
| `/`                                                                    | Homepage                                                |
| `/waitlist`                                                            | Artist waitlist signup form (`?interest=...` supported) |
| `/features/epk`                                                        | E-Press Kit feature page                                |
| `/features/artist-feed`                                                | Artist Feed feature page                                |
| `/features/collab`                                                     | Collabs feature page                                    |
| `/features/distribute`                                                 | Distribute feature page                                 |
| `/blog`, `/blog/[slug]`                                                | Blog index and article detail (CMS)                     |
| `/newsletter`, `/newsletter/[slug]`                                    | Newsletter index and issue detail (CMS)                 |
| `/compare`, `/about`                                                   | Product comparison and company overview                 |
| `/access`                                                              | Optional passcode gate for staging environments         |
| `/privacy-policy`, `/terms-of-use`, `/cookie-policy`                   | Legal policies                                          |
| `/license-agreement`, `/publishing-agreement`, `/community-guidelines` | Artist agreements & guidelines                          |

## License

Private repository — all rights reserved.
