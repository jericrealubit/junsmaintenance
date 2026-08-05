# Service Descriptions Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give all 13 service categories a real `description` and display it on each service's detail page, replacing the hardcoded Lorem ipsum placeholder.

**Architecture:** Pure content + one JSX line swap — no new components, props, types, or logic. `content/services.ts` already declares `description?: string` on the `Service` type; this plan fills in the value for all 13 entries and points `service-category-page.tsx` at it.

**Tech Stack:** Next.js App Router (TypeScript, server components), no test framework for prose content — verification is via `pnpm typecheck`, `pnpm lint`, and grep-based content checks.

## Global Constraints

- `service-card.tsx` (grid cards on the homepage and `/services`) is NOT touched — it keeps showing the sub-services list. Only `service-category-page.tsx` (the `/services/[slug]` detail page) renders `description`.
- The 13 description strings must match exactly (character-for-character) — see Task 1, Step 1.
- No mention of the 30km service area or "free quote" inside these descriptions — that's covered elsewhere on the page; each description stays focused on the specific trade.

---

### Task 1: Add descriptions and wire them into the detail page

**Files:**
- Modify: `content/services.ts` (all 13 entries, plus the `Service` type's stale comment)
- Modify: `components/site/service-category-page.tsx:24-27`

**Interfaces:**
- Consumes: nothing new — `Service.description` already exists as `description?: string` in `content/services.ts:8`.
- Produces: `service.description` becomes a non-empty string for all 13 entries (previously always `undefined`). `service-category-page.tsx` is the only consumer being changed to read it.

- [ ] **Step 1: Add the `description` field to each of the 13 entries in `content/services.ts`**

For each entry, add a `description:` line with the exact string below (insert it as the last property in the object, after `subServices`):

```
bricklaying:            "From new extensions to repairing damaged brickwork, quality bricklaying protects your home's structure and keeps it looking sharp for decades."
concreting:              "Durable concrete work for driveways, slabs, and paths — laid to handle Perth's weather and everyday wear without cracking or shifting."
paving:                  "Hard-wearing paving for driveways, paths, and outdoor areas, plus repairs for cracked or uneven pavers so your property stays safe and looking its best."
tiling:                  "Precise tiling for kitchens, bathrooms, and floors, plus regrouting and tile & grout cleaning to bring tired surfaces back to life."
rendering:               "Cement render and bagging that smooths and protects exterior walls, giving your home a clean, modern finish that stands up to the elements."
plastering-gyprock:      "Clean, straight plastering and gyprock work for walls and ceilings — patch repairs through to full sheeting, finished ready to paint."
retaining-walls:         "Solid retaining walls that hold back soil and level out sloped yards, built to manage drainage and last for years without shifting."
waterproofing:           "Reliable waterproofing and shower sealing that stops leaks before they start, protecting your home from costly water damage."
landscaping-gardening:   "General landscaping and garden work to shape up your outdoor space, from garden beds to full yard makeovers."
garden-maintenance:      "Regular garden maintenance and cleanups that keep your property tidy and easy to enjoy, without the weekend effort."
lawn-turf:               "Synthetic turf and artificial grass supply and installation for a lush, low-maintenance lawn all year round."
handyman:                "From hanging pictures to basic painting and general repairs, our handyman service covers the odd jobs around the house that keep piling up."
patios-driveways:        "Patios and driveways built to handle daily use while adding real value and street appeal to your property."
```

Concretely, for the first entry (`bricklaying`), change:

```ts
  {
    slug: "bricklaying",
    name: "Bricklaying",
    subServices: ["Extensions", "Alterations & Additions", "Brick Pointing", "Basic Bricklaying"],
  },
```

to:

```ts
  {
    slug: "bricklaying",
    name: "Bricklaying",
    subServices: ["Extensions", "Alterations & Additions", "Brick Pointing", "Basic Bricklaying"],
    description:
      "From new extensions to repairing damaged brickwork, quality bricklaying protects your home's structure and keeps it looking sharp for decades.",
  },
```

Apply the same pattern (add a `description:` line with the matching string from the table above, right after `subServices`) to all 13 entries: `bricklaying`, `concreting`, `paving`, `tiling`, `rendering`, `plastering-gyprock`, `retaining-walls`, `waterproofing`, `landscaping-gardening`, `garden-maintenance`, `lawn-turf`, `handyman`, `patios-driveways`.

- [ ] **Step 2: Remove the stale comment on the `description` field's type declaration**

In `content/services.ts`, find:

```ts
export type Service = {
  slug: string;
  name: string;
  subServices: string[];
  description?: string; // written per PLAN.md Phase 3
};
```

Replace with:

```ts
export type Service = {
  slug: string;
  name: string;
  subServices: string[];
  description?: string;
};
```

- [ ] **Step 3: Wire the detail page to render the real description**

In `components/site/service-category-page.tsx`, find:

```tsx
      <p className="mb-8 max-w-2xl text-muted-foreground">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Placeholder
        description for {service.name} — written in PLAN.md Phase 3.
      </p>
```

Replace with:

```tsx
      <p className="mb-8 max-w-2xl text-muted-foreground">{service.description}</p>
```

- [ ] **Step 4: Verify every service has a non-empty description**

Run:
```bash
grep -c "description:" content/services.ts
```
Expected: `13`.

Also run:
```bash
grep -n "description: \"\"" content/services.ts
```
Expected: no matches (confirms no entry was left with an empty string).

- [ ] **Step 5: Verify the Lorem ipsum placeholder and stale comment are gone**

Run:
```bash
grep -n "Lorem ipsum\|written per PLAN.md Phase 3\|written in PLAN.md Phase 3" content/services.ts components/site/service-category-page.tsx
```
Expected: no matches.

- [ ] **Step 6: Typecheck and lint**

Run: `pnpm typecheck && pnpm lint`
Expected: both exit 0.

- [ ] **Step 7: Visual check**

With the dev server running, open at least 3 of the 13 service detail pages (e.g. `/services/bricklaying`, `/services/plastering-gyprock` — one with no sub-services, to confirm the page layout still works fine with an empty `subServices` array — and `/services/patios-driveways`) and confirm each shows its real, distinct description instead of Lorem ipsum. Also check `/services` and the homepage's "Our Services" grid render unchanged (still showing sub-services, not the new description text) — confirming `service-card.tsx` was correctly left untouched.

- [ ] **Step 8: Commit**

```bash
git add content/services.ts components/site/service-category-page.tsx
git commit -m "content: add real descriptions for all 13 services, wire into detail page"
```

---

## Final Verification

- [ ] `pnpm typecheck && pnpm lint` from a clean state — both exit 0.
- [ ] `grep -c "description:" content/services.ts` returns `13`.
- [ ] `grep -n "Lorem ipsum" components/site/service-category-page.tsx` returns no matches.
- [ ] Spot-check 3+ service detail pages in a browser show distinct, correct copy; homepage/`/services` grid cards are visually unchanged.
