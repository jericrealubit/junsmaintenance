# Service Area Radius & Quote CTA Copy Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the site's remaining "service area pending confirmation" placeholders with the confirmed 30km-from-Caversham radius, and replace the CTASection's Lorem ipsum default subheading with real copy.

**Architecture:** Pure static-content edits — no new components, props, state, or logic. Each task is a set of plain string replacements in existing server components plus one plain-object field addition in `lib/schema.ts`.

**Tech Stack:** Next.js App Router (TypeScript, server components), no test framework for prose content — verification is via `pnpm typecheck`, `pnpm lint`, and grep-based content checks (confirm placeholder text is gone, new text is present).

## Global Constraints

- Business address for all copy: 10 Shadwell Court, Caversham, WA 6156 (`siteConfig.address` in `lib/constants.ts`).
- Confirmed radius: **up to 30km from Caversham**.
- Full-sentence copy (homepage, About page): `We service homes and businesses within 30km of Caversham — covering Perth's northeastern suburbs, so quality trade work is never far away.`
- Short-form copy (footer, contact sidebar, schema.org `areaServed`): `Within 30km of Caversham, WA` (footer additionally prefixes `Service area: `, see Task 1).
- CTASection default subheading: `Free, no-obligation quotes — servicing up to 30km from Caversham. Licensed, insured, and ready when you are.`
- `lib/schema.ts`'s `areaServed` must be a plain string (not `GeoCircle`/coordinates) — the file deliberately omits precise geolocation for a home-based sole trader's privacy; don't reintroduce it.
- Out of scope: `/contact` page's own intro paragraph (separate placeholder, confirmed with user as not part of this change) and any other Lorem ipsum unrelated to service area or the quote CTA (e.g. About page's founder-story paragraph, Gallery/Services intro copy).

---

### Task 1: Service area copy — homepage, About page, Contact sidebar, Footer

**Files:**
- Modify: `app/page.tsx` (Service Area section, currently the `<p>` inside the `border-t bg-muted` section near the bottom)
- Modify: `app/about/page.tsx` (Service Area `<section>`, last section in the file)
- Modify: `app/contact/page.tsx` (Service Area `<div>` in the sidebar column)
- Modify: `components/site/footer.tsx` (the `Service area: TBC` `<li>`)

**Interfaces:** None — no shared types or functions involved, plain JSX text content only.

- [ ] **Step 1: Replace the homepage Service Area paragraph**

In `app/page.tsx`, find:

```tsx
            <p className="max-w-2xl text-muted-foreground">
              Lorem ipsum dolor sit amet — placeholder service-area copy and
              suburb list, pending confirmation from the business owner (see
              PLAN.md &gt; Blocking Items).
            </p>
```

Replace with:

```tsx
            <p className="max-w-2xl text-muted-foreground">
              We service homes and businesses within 30km of Caversham —
              covering Perth&apos;s northeastern suburbs, so quality trade
              work is never far away.
            </p>
```

- [ ] **Step 2: Replace the About page Service Area paragraph**

In `app/about/page.tsx`, find:

```tsx
        <p className="text-muted-foreground">
          Lorem ipsum dolor sit amet — suburb list pending confirmation from
          the business owner (see PLAN.md &gt; Blocking Items).
        </p>
```

Replace with:

```tsx
        <p className="text-muted-foreground">
          We service homes and businesses within 30km of Caversham —
          covering Perth&apos;s northeastern suburbs, so quality trade work
          is never far away.
        </p>
```

- [ ] **Step 3: Replace the Contact page sidebar Service Area paragraph**

In `app/contact/page.tsx`, find:

```tsx
            <p className="text-sm text-muted-foreground">
              Lorem ipsum — suburb list pending confirmation (see PLAN.md
              &gt; Blocking Items).
            </p>
```

Replace with:

```tsx
            <p className="text-sm text-muted-foreground">
              Within 30km of Caversham, WA.
            </p>
```

- [ ] **Step 4: Replace the Footer's "Service area: TBC" line**

In `components/site/footer.tsx`, find:

```tsx
            <li className="text-white/60">Service area: TBC</li>
```

Replace with:

```tsx
            <li className="text-white/60">Service area: 30km from Caversham</li>
```

- [ ] **Step 5: Verify the placeholders are gone and new copy is present**

Run:
```bash
grep -rn "pending confirmation from the business owner\|suburb list pending confirmation\|Service area: TBC" app/page.tsx app/about/page.tsx app/contact/page.tsx components/site/footer.tsx
```
Expected: no matches (empty output / exit code 1).

Run:
```bash
grep -c "30km of Caversham\|30km from Caversham" app/page.tsx app/about/page.tsx app/contact/page.tsx components/site/footer.tsx
```
Expected: `1` for each of the four files.

- [ ] **Step 6: Typecheck and lint**

Run: `pnpm typecheck && pnpm lint`
Expected: both exit 0 with no errors.

- [ ] **Step 7: Commit**

```bash
git add app/page.tsx app/about/page.tsx app/contact/page.tsx components/site/footer.tsx
git commit -m "content: confirm 30km service area across homepage, about, contact, footer"
```

---

### Task 2: `areaServed` in the LocalBusiness schema

**Files:**
- Modify: `lib/schema.ts:1-29`

**Interfaces:**
- Consumes: `siteConfig` from `lib/constants.ts` (already imported; no new import needed since the value is now a static string, not derived from `siteConfig.address` fields directly — matches the short-form copy exactly).
- Produces: `getLocalBusinessSchema()` return object gains a new `areaServed: string` field. No other file needs to change — this function's return value is spread directly into a JSON-LD `<script>` tag wherever it's called (`app/layout.tsx`), so the new field appears automatically.

- [ ] **Step 1: Add `areaServed` and update the stale comment**

In `lib/schema.ts`, find:

```ts
// areaServed is intentionally omitted — the suburb/service-area list hasn't
// been confirmed by the business owner yet (see PLAN.md > Blocking Items).
// Street address is omitted too (home-based sole trader) — locality/region/
// postcode only, matching what's already shown on the Footer/Contact pages.
export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: siteConfig.name,
    description: siteConfig.description,
    image: `${siteConfig.url}/images/logo.png`,
    url: siteConfig.url,
    telephone: siteConfig.phoneHref.replace("tel:", ""),
    email: siteConfig.email,
    taxID: siteConfig.abn,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.address.suburb,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.postcode,
      addressCountry: "AU",
    },
    sameAs: [siteConfig.social.hipages, siteConfig.social.facebook],
    serviceType: services.map((service) => service.name),
  };
}
```

Replace with:

```ts
// Street address is intentionally omitted (home-based sole trader) —
// locality/region/postcode only, matching what's already shown on the
// Footer/Contact pages. areaServed uses a plain-text radius rather than a
// GeoCircle with coordinates, for the same privacy reason.
export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: siteConfig.name,
    description: siteConfig.description,
    image: `${siteConfig.url}/images/logo.png`,
    url: siteConfig.url,
    telephone: siteConfig.phoneHref.replace("tel:", ""),
    email: siteConfig.email,
    taxID: siteConfig.abn,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.address.suburb,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.postcode,
      addressCountry: "AU",
    },
    areaServed: "Within 30km of Caversham, WA",
    sameAs: [siteConfig.social.hipages, siteConfig.social.facebook],
    serviceType: services.map((service) => service.name),
  };
}
```

- [ ] **Step 2: Verify the field is present and the stale comment is gone**

Run:
```bash
grep -n "areaServed\|intentionally omitted — the suburb" lib/schema.ts
```
Expected: one match for `areaServed: "Within 30km of Caversham, WA",` and zero matches for the old suburb-list comment text.

- [ ] **Step 3: Typecheck**

Run: `pnpm typecheck`
Expected: exit 0, no type errors (the return type of `getLocalBusinessSchema()` is inferred, so adding a field is not a breaking change).

- [ ] **Step 4: Confirm it renders in the actual page output**

Run:
```bash
pnpm dev &
sleep 3
curl -s http://localhost:3000/ | grep -o '"areaServed":"[^"]*"'
kill %1
```
Expected: `"areaServed":"Within 30km of Caversham, WA"` (adjust the port if 3000 is unavailable — check the `next dev` startup log for the actual port it bound).

- [ ] **Step 5: Commit**

```bash
git add lib/schema.ts
git commit -m "content: add areaServed (30km from Caversham) to LocalBusiness schema"
```

---

### Task 3: CTASection default subheading copy

**Files:**
- Modify: `components/site/cta-section.tsx:15-22`

**Interfaces:**
- Consumes: nothing new.
- Produces: no signature change — `subheading` remains an optional `string` prop with a different default value. Both call sites (`app/page.tsx`'s bottom `<CTASection />` with no props, and `components/site/service-category-page.tsx`'s `<CTASection variant="card" heading={...} />`) use the default and pick up the new copy automatically — neither file needs to change.

- [ ] **Step 1: Replace the default subheading string**

In `components/site/cta-section.tsx`, find:

```tsx
export function CTASection({
  heading = "Get a Free Quote Today",
  subheading = "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ctaLabel = "Get a Free Quote",
  ctaHref = "/contact",
  variant = "section",
  className,
}: CTASectionProps) {
```

Replace with:

```tsx
export function CTASection({
  heading = "Get a Free Quote Today",
  subheading = "Free, no-obligation quotes — servicing up to 30km from Caversham. Licensed, insured, and ready when you are.",
  ctaLabel = "Get a Free Quote",
  ctaHref = "/contact",
  variant = "section",
  className,
}: CTASectionProps) {
```

- [ ] **Step 2: Verify the placeholder is gone**

Run:
```bash
grep -n "Lorem ipsum dolor sit amet, consectetur adipiscing elit.\"," components/site/cta-section.tsx
```
Expected: no matches.

Run:
```bash
grep -n "servicing up to 30km from Caversham" components/site/cta-section.tsx
```
Expected: one match.

- [ ] **Step 3: Typecheck and lint**

Run: `pnpm typecheck && pnpm lint`
Expected: both exit 0.

- [ ] **Step 4: Visual check on both call sites**

With the dev server running, check:
- Homepage bottom CTA band (`/`) shows the new subheading under "Get a Free Quote Today".
- Any service detail page (e.g. `/services/bricklaying`) shows the new subheading under "Get a Free Quote for Bricklaying" in the charcoal CTA card.

- [ ] **Step 5: Commit**

```bash
git add components/site/cta-section.tsx
git commit -m "content: replace CTASection placeholder subheading with real copy"
```

---

## Final Verification (after all tasks)

- [ ] Run `pnpm typecheck && pnpm lint` one more time from a clean state — both exit 0.
- [ ] Run the full placeholder grep across all five files to confirm nothing was missed:
  ```bash
  grep -rn "Lorem ipsum" app/page.tsx app/about/page.tsx app/contact/page.tsx components/site/footer.tsx components/site/cta-section.tsx lib/schema.ts
  ```
  Expected: no matches.
- [ ] Visually confirm in a browser: homepage Service Area section, About page Service Area section, Contact page sidebar, Footer, homepage bottom CTA, and one service detail page's CTA card.
