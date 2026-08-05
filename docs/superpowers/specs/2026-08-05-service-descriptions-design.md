# Service descriptions — design

## Context

`content/services.ts` defines a `description?: string` field on the `Service` type, but no service in the array has ever set it, and nothing in the UI actually reads it: `service-category-page.tsx` (the `/services/[slug]` detail page) shows hardcoded Lorem ipsum regardless of the field's value, and `service-card.tsx` (the grid card used on the homepage and `/services`) shows the sub-services list or a placeholder line — also never reading `description`. This spec fills in real copy for all 13 services and wires it into the one place it's meant to appear.

## Scope

- **In scope:** add `description` to all 13 entries in `content/services.ts`; update `service-category-page.tsx` to render `service.description` instead of the hardcoded Lorem ipsum paragraph.
- **Out of scope:** `service-card.tsx` is untouched — grid cards keep showing the sub-services list (confirmed with user: a generic blurb is less useful than specific sub-services in a small card). No other placeholder copy on the site (About founder story, Contact/Services/Gallery intros) is part of this change.

## Copy

Tone: practical and benefit-led — one or two plain sentences per service: what it covers, why it matters to a homeowner. Matches the site's existing voice (Hero, Why Choose Us). No mention of the 30km service area or free quotes in these — that's already covered elsewhere on the page/site; each description stays focused on the specific trade.

| slug | description |
|---|---|
| `bricklaying` | From new extensions to repairing damaged brickwork, quality bricklaying protects your home's structure and keeps it looking sharp for decades. |
| `concreting` | Durable concrete work for driveways, slabs, and paths — laid to handle Perth's weather and everyday wear without cracking or shifting. |
| `paving` | Hard-wearing paving for driveways, paths, and outdoor areas, plus repairs for cracked or uneven pavers so your property stays safe and looking its best. |
| `tiling` | Precise tiling for kitchens, bathrooms, and floors, plus regrouting and tile & grout cleaning to bring tired surfaces back to life. |
| `rendering` | Cement render and bagging that smooths and protects exterior walls, giving your home a clean, modern finish that stands up to the elements. |
| `plastering-gyprock` | Clean, straight plastering and gyprock work for walls and ceilings — patch repairs through to full sheeting, finished ready to paint. |
| `retaining-walls` | Solid retaining walls that hold back soil and level out sloped yards, built to manage drainage and last for years without shifting. |
| `waterproofing` | Reliable waterproofing and shower sealing that stops leaks before they start, protecting your home from costly water damage. |
| `landscaping-gardening` | General landscaping and garden work to shape up your outdoor space, from garden beds to full yard makeovers. |
| `garden-maintenance` | Regular garden maintenance and cleanups that keep your property tidy and easy to enjoy, without the weekend effort. |
| `lawn-turf` | Synthetic turf and artificial grass supply and installation for a lush, low-maintenance lawn all year round. |
| `handyman` | From hanging pictures to basic painting and general repairs, our handyman service covers the odd jobs around the house that keep piling up. |
| `patios-driveways` | Patios and driveways built to handle daily use while adding real value and street appeal to your property. |

## Implementation notes

- Add each string as the `description` value on its matching entry in `content/services.ts` — no schema/type change needed (`description?: string` already exists); the `// written per PLAN.md Phase 3` comment on that field should be removed since it's now resolved.
- In `components/site/service-category-page.tsx`, replace:
  ```tsx
  <p className="mb-8 max-w-2xl text-muted-foreground">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Placeholder
    description for {service.name} — written in PLAN.md Phase 3.
  </p>
  ```
  with:
  ```tsx
  <p className="mb-8 max-w-2xl text-muted-foreground">{service.description}</p>
  ```
- `service-card.tsx` — no changes.
- No new components, props, or logic; this is content + one JSX line swap.

## Verification

- `pnpm typecheck` / `pnpm lint`.
- Visual check: every `/services/[slug]` detail page (13 of them) shows its real description instead of Lorem ipsum; the homepage/`/services` grid cards are visually unchanged.
- Grep confirms no `Lorem ipsum` remains in `service-category-page.tsx` and no `description` value is empty/undefined for any of the 13 entries in `content/services.ts`.
