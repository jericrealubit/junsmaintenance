# CLAUDE.md

Guidance for Claude Code (or any agent) working in this repository.

## Project

**Jun's Maintenance Service** — marketing/lead-gen website for an Australian tradie business. Full service taxonomy (13 categories: bricklaying, concreting, paving, tiling, rendering, plastering & gyprock, retaining walls, waterproofing, landscaping & gardening, garden maintenance, lawn & turf, handyman, patios & driveways) is defined in `SKILLS.md` — treat it as the source of truth rather than re-listing categories here.

- Domain: `junsmaintenance.au`
- Existing profiles: hipages (`hipages.com.au/connect/junsmaintenanceservice`), Facebook (`facebook.com/profile.php?id=61579311145587`)
- Goal: a fast, mobile-first site that ranks locally, showcases services + past work, and converts visitors into quote requests (phone call, form, or message).
- Not an e-commerce or booking-transaction site — no payments, no auth, no user accounts.

## Project Status

Pre-scaffold: this repo currently contains only planning docs (`CLAUDE.md`, `PLAN.md`, `SKILLS.md`). No `app/`, `package.json`, or Next.js project exists yet — that's Phase 0 in `PLAN.md`. Don't assume `pnpm dev`/`pnpm build` work until Phase 0 is complete; check for `package.json` before running any command in the Commands section below.

## Tech Stack

- **Framework**: Next.js (App Router, TypeScript)
- **UI**: shadcn/ui + Tailwind CSS
- **Icons**: lucide-react (bundled with shadcn)
- **Forms**: react-hook-form + zod for the quote/contact form
- **Deployment**: Cloudflare (Workers via `@opennextjs/cloudflare` — the current supported adapter for Next.js on Cloudflare; avoid `@cloudflare/next-on-pages`, which is in maintenance mode)
- **Package manager**: pnpm (default assumption — switch if the repo already uses npm/yarn)
- **Images**: `next/image`; note Cloudflare's image optimization differs from Vercel's — see Deployment Notes below.

## Repo Conventions

- `app/` — App Router routes. See `PLAN.md` → Phase 1 for the full sitemap and per-route purpose; keep that table (not this file) as the canonical route list to avoid the two drifting apart.
- `components/ui/` — shadcn-generated primitives only. Don't hand-edit generated primitives beyond what `shadcn add` produces; wrap/extend instead.
- `components/site/` — hand-built composite components (Navbar, Footer, ServiceCard, QuoteForm, Testimonials, etc.).
- `content/` or `data/` — static content as typed TS/JSON modules (services taxonomy, testimonials, service areas). See `SKILLS.md` for the canonical services data this feeds.
- `lib/` — utilities (`cn`, form schemas, constants like phone/email/ABN).
- Path alias: `@/*` per shadcn defaults.
- Use Server Components by default; only mark `"use client"` where interactivity is required (form, mobile nav, carousels).

## Coding Standards

- TypeScript strict mode on.
- Prefer composition over configuration — small, typed components over prop-heavy mega-components.
- Tailwind for all styling; no ad-hoc CSS files unless a shadcn component needs a global override in `globals.css`.
- Accessibility matters: this is a local service business — real people (including older homeowners) will use this on mobile. Semantic HTML, sufficient contrast, tap targets ≥44px, alt text on all trade/work photos.
- SEO matters more than usual for this project: this site's job is to rank for "[service] + [suburb/region]" searches. Every page needs a distinct `<title>`/`meta description`, and service pages should target specific service + location keyword combinations.
- No secrets committed. Contact form submission endpoint / email API key goes in Cloudflare environment variables, referenced via `.dev.vars` locally (gitignored).

## Brand

- Logo: `Jun's Maintenance Service` — supplied as a raster PNG (transparent-ish light background), icon mark is a house roofline + brick wall + trowel + green leaf accent inside a circular badge, wordmark below in navy blue script-style "Jun's" over orange "MAINTENANCE SERVICE" over a navy pill containing "JunsMaintenance.au".
- Working palette pulled from the logo (confirm against final asset, don't guess-match by eye at build time — sample actual hex values from the file):
  - Navy blue (primary / headers, wordmark, roof)
  - Orange/amber (accent / CTAs, "MAINTENANCE SERVICE" text)
  - Warm brick red-orange (secondary accent, from brick illustration)
  - Green (small accent, from leaf)
  - Off-white/light grey background (matches the reference service-categories mock)
- Get an SVG or high-res transparent PNG of the logo before final build — the source image has a visible off-white background box that will need to be removed/replaced for use in a real navbar/favicon.
- Typography: bold, blocky sans-serif for headings (mirrors the wordmark's weight); a clean neutral sans (Inter or similar) for body copy.

## Deployment Notes (Cloudflare)

- Use `@opennextjs/cloudflare` to build/deploy the Next.js app to Cloudflare Workers. Confirm current setup steps against Cloudflare's docs at build time (`https://developers.cloudflare.com/workers/frameworks/framework-guides/nextjs/`) since tooling here changes fast.
- `next/image` needs either the Cloudflare Images loader or a custom loader — plan this before dropping in a gallery of work photos.
- Contact form: no server backend beyond a Cloudflare Worker/Function — send via a transactional email API (Resend, or Cloudflare Email Workers) rather than standing up a database.
- Custom domain `junsmaintenance.au` gets attached in the Cloudflare dashboard after first deploy; DNS should already be on Cloudflare if this domain was registered/managed there.

## Commands

Not runnable yet — no `package.json` exists (see Project Status above). These are the commands Phase 0 of `PLAN.md` should wire up; update this block once `package.json` scripts are real instead of assumed:

```
pnpm dev             # local dev server
pnpm build           # production build
pnpm lint            # eslint
pnpm typecheck       # tsc --noEmit
pnpm deploy          # opennextjs-cloudflare build + wrangler deploy
```

## Open Questions to Resolve With the Client (Jeric)

Tracked as the actionable checklist in `PLAN.md` → Blocking Items; kept here as the narrative version so the "why" isn't lost:

- ~~Business phone number, email, and ABN~~ — confirmed, see `lib/constants.ts`. Service-area *suburb list* (as opposed to the business's own address) is still unconfirmed — needed for footer, contact page, and schema.org LocalBusiness markup.
- ~~Whether the flagged extra services from the original brief should still be included~~ — confirmed, all included (see `SKILLS.md` → Resolved section).
- Real work photos for gallery/before-after sections (placeholders will be used until supplied).
- Whether a booking/quote form should email the business directly or integrate with hipages-style lead flow.
