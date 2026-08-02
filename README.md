# Jun's Maintenance Service

Marketing and lead-generation website for an Australian tradie business — bricklaying, concreting, paving, tiling, rendering, landscaping, and handyman services. Built with Next.js and shadcn/ui, deployed to Cloudflare Workers.

**Status:** actively built — all pages are live locally with real business contact details and a working (validated, not yet emailing) quote form. Final marketing copy, confirmed service-area suburbs, and the Cloudflare deployment pipeline are still in progress. See [Project Status](#project-status) below.

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | [Next.js](https://nextjs.org) (App Router, TypeScript) |
| UI | [shadcn/ui](https://ui.shadcn.com) + Tailwind CSS |
| Forms | react-hook-form + zod |
| Icons | lucide-react |
| Deployment | Cloudflare Workers via [`@opennextjs/cloudflare`](https://opennext.js.org/cloudflare) |
| Package manager | pnpm |

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm (enable via [corepack](https://pnpm.io/installation#using-corepack): `corepack enable`)

### Install

```bash
pnpm install
```

### Run locally

```bash
pnpm dev
```

Opens at http://localhost:3000 (Next.js falls back to the next free port if 3000 is taken).

### Environment variables

None are required yet. The quote form currently validates and logs submissions to the browser console instead of sending email (see Blocking Items in `PLAN.md`). Once an email provider is wired up, local secrets will go in a gitignored `.dev.vars` file — see `CLAUDE.md` → Coding Standards.

## Scripts

| Command | Purpose |
|---|---|
| `pnpm dev` | Start the local dev server |
| `pnpm build` | Production build (plain Next.js) |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | Run `tsc --noEmit` |
| `pnpm preview` | Build for Cloudflare and preview it locally in the Workers runtime |
| `pnpm deploy` | Build for Cloudflare and deploy via `wrangler deploy` |

## Project Structure

```
app/                  App Router routes (one folder per route)
components/
  ui/                 shadcn-generated primitives — not hand-edited
  site/               Hand-built composites (Navbar, Hero, QuoteForm, ...)
content/              Typed static content (services taxonomy, testimonials)
lib/                  Utilities, site constants, JSON-LD schema, icon/accent maps
public/               Static assets (logo, etc.)
```

See `CLAUDE.md` → Repo Conventions for the full breakdown.

## Deployment

Deployed to Cloudflare Workers via `@opennextjs/cloudflare`. `wrangler.jsonc` defines a `build.command` (`opennextjs-cloudflare build`) that runs automatically before `wrangler deploy`, so a plain `pnpm deploy` — or Cloudflare's own CI — produces a complete build without a separate manual step.

> **Windows note:** `opennextjs-cloudflare build` has a symlink step that's unreliable on Windows without Developer Mode enabled. Cloudflare's own build runners (Linux) aren't affected.

## Project Status

- Done — all routes live: `/`, `/services`, all 13 `/services/[slug]` pages, `/gallery`, `/about`, `/contact`
- Done — quote form validates (react-hook-form + zod) and logs submissions to console; no email backend yet
- Done — SEO scaffolding: per-route metadata, OG image, `LocalBusiness` JSON-LD, sitemap/robots
- In progress — Cloudflare deployment pipeline
- Pending from the business owner — real marketing copy, confirmed service-area suburbs, trade license numbers

See `PLAN.md` → Blocking Items for the full outstanding list.

## Documentation

- [`CLAUDE.md`](./CLAUDE.md) — guidance for agents/contributors: tech stack, conventions, brand, deployment notes.
- [`PLAN.md`](./PLAN.md) — phased build plan and the current Blocking Items checklist.
- [`SKILLS.md`](./SKILLS.md) — canonical services taxonomy (source of truth for site content and the quote form).

---

Private project for Jun's Maintenance Service. Not licensed for reuse.
