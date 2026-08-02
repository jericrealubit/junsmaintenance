# PLAN.md

Build plan for the Jun's Maintenance Service website (Next.js + shadcn/ui, deployed to Cloudflare). See `CLAUDE.md` → Project Status: this repo is currently pre-scaffold, so Phase 0 hasn't started.

## Phase 0 — Setup

- [ ] `pnpm create next-app@latest` — TypeScript, App Router, Tailwind, ESLint, `src/` off, `@/*` alias.
- [ ] `pnpm dlx shadcn@latest init` — set up shadcn with the brand palette as the Tailwind theme (see `CLAUDE.md` → Brand).
- [ ] Add core shadcn components as needed: `button`, `card`, `badge`, `accordion`, `sheet` (mobile nav), `form`, `input`, `textarea`, `select`, `dialog`, `tabs`, `separator`, `avatar`, `carousel` (for gallery/testimonials).
- [ ] Install `@opennextjs/cloudflare`, `wrangler`; scaffold `wrangler.toml` / `open-next.config.ts`.
- [ ] Extract real colors from the logo file and set them as CSS variables / Tailwind theme tokens. Get a cleaned-up SVG or transparent PNG logo.
- [ ] Set up `content/services.ts` from `SKILLS.md` (typed service taxonomy — categories, sub-services, slugs; see `SKILLS.md` → Data Shape).
- [ ] Push to GitHub, connect repo to Cloudflare Workers/Pages for CI deploys on push to `main`.

**Done when:** `pnpm dev` runs a Next.js app locally with the shadcn theme applied, and `pnpm build` succeeds with zero errors.

## Phase 1 — Structure & Sitemap

| Route | Purpose |
|---|---|
| `/` | Home — hero, service overview grid, why-choose-us, testimonials snippet, service-area, CTA |
| `/services` | All service categories, linking to detail pages |
| `/services/[slug]` | One page per top-level category — see `SKILLS.md` for the full 13-category list — with description, sub-services list, relevant photos, CTA |
| `/gallery` | Photo grid of past work, filterable by category if enough photos exist |
| `/about` | Business story, credentials/licensing, service area map or suburb list |
| `/contact` | Quote request form, phone/email, service area, map embed |
| `/reviews` (optional) | Pull/curate testimonials (hipages + Facebook have existing reviews to draw from) |

Global: sticky header with logo + nav + "Get a Quote" CTA button, footer with services list, contact info, social links, ABN/license (once supplied), copyright.

**Done when:** every route above renders (placeholder content is fine) with working nav between them, on both desktop and mobile viewport widths.

## Phase 2 — Core Components

- [ ] `Navbar` (desktop + `Sheet`-based mobile menu)
- [ ] `Hero` (headline, subhead, CTA, background image or pattern)
- [ ] `ServiceCard` / `ServiceGrid` — driven by `content/services.ts`
- [ ] `ServiceCategoryPage` template — reusable layout for each `/services/[slug]`
- [ ] `TestimonialCard` / `TestimonialsCarousel`
- [ ] `QuoteForm` — react-hook-form + zod, fields: name, phone, email, suburb, service category (select from taxonomy), message; submits to a Cloudflare Worker function → email API
- [ ] `Footer`
- [ ] `CTASection` — reusable "Get a free quote" band, used on home + bottom of every service page
- [ ] `SEOHead` helpers — per-page metadata via Next.js `generateMetadata`

**Done when:** the site is deployable to a Cloudflare preview URL with placeholder content and every component above wired into at least one route (per the "ship early" note in Suggested Order of Work).

## Phase 3 — Content

- [ ] Populate `content/services.ts` from the finalized `SKILLS.md` taxonomy.
- [ ] Write short (100–200 word) descriptions per top-level service category, written for both humans and local SEO (service + suburb phrasing).
- [ ] Placeholder imagery until real photos are supplied; keep an `images/README.md` noting exactly which slots need real photos (hero, each service category, gallery, about/team photo).
- [ ] Draft footer/legal: ABN, license number (if applicable — bricklaying/concreting/tiling/waterproofing may require licensing in the relevant AU state), privacy note for the contact form.

**Done when:** no page has placeholder lorem-ipsum text remaining, and every Blocking Item below that's needed for Phase 3 content has been resolved with Jeric (or explicitly deferred to a follow-up).

## Phase 4 — SEO & Performance

- [ ] `generateMetadata` per route; Open Graph image (use logo/hero).
- [ ] `schema.org` `LocalBusiness` / `HomeAndConstructionBusiness` JSON-LD with services, service area, phone, once business details are confirmed.
- [ ] `sitemap.xml` and `robots.txt` via Next.js file conventions.
- [ ] Image optimization plan finalized against whichever Cloudflare image loader is chosen (see `CLAUDE.md` → Deployment Notes).
- [ ] Lighthouse pass: target 90+ mobile performance, since most quote-seekers will be on mobile.

**Done when:** Lighthouse mobile performance score is 90+ on the homepage and a representative `/services/[slug]` page, and `schema.org` markup validates in Google's Rich Results Test.

## Phase 5 — Deploy

- [ ] `pnpm build` locally to confirm a clean build.
- [ ] `opennextjs-cloudflare build` + `wrangler deploy` (or connect Cloudflare's Git integration for auto-deploys).
- [ ] Attach `junsmaintenance.au` custom domain in Cloudflare dashboard, verify DNS.
- [ ] Set environment variables/secrets (email API key) via `wrangler secret put`.
- [ ] Smoke test: form submission actually delivers an email/lead notification.
- [ ] Submit sitemap to Google Search Console.

**Done when:** `junsmaintenance.au` resolves to the live site over HTTPS and a real test submission through `/contact` arrives in the business inbox.

## Blocking Items (need from Jeric / the business owner before Phase 3–5 can finish)

- [x] Phone number, email, ABN, business address — confirmed (see `lib/constants.ts`).
- [ ] Service-area suburb list (address on file is Caversham, WA 6156, but the sellable service-area radius/suburb list is still unconfirmed) and any trade license numbers.
- [ ] Real photos of completed work (per category if possible).
- [x] Decision on the flagged extra services (see `SKILLS.md` → Resolved) — all confirmed included.
- [ ] Decision on the Paving/Patios & Driveways and Landscaping/Garden Maintenance/Lawn & Turf category overlaps (see `SKILLS.md` → notes) — merge or keep separate.
- [ ] Preferred email address/service to receive quote-form leads (e.g. Resend + a business inbox).

## Suggested Order of Work

Phase 0 → Phase 1 (routes stubbed with placeholder content) → Phase 2 (components) → Phase 3 (real content, as it becomes available) → Phase 4 → Phase 5. Ship a placeholder-content version to a Cloudflare preview URL early (end of Phase 2) so the client can react to layout/branding before content is finalized.
