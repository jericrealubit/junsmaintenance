# SKILLS.md

> Note: despite the filename, this is not a Claude Code skill definition — it's this project's services data doc (site content, not agent tooling). Named to match `CLAUDE.md`/`PLAN.md`; rename to `SERVICES.md` if the collision with Claude Code's own "skills" concept ever causes confusion.

Canonical services taxonomy for Jun's Maintenance Service. This is the source of truth for `content/services.ts`, the `/services` and `/services/[slug]` pages, the quote form's service dropdown, and SEO/schema data. Source: client-supplied "Service categories" reference image.

Each top-level category becomes one `/services/[slug]` page; sub-services are listed on that page (and can become their own SEO-targeted sections/headings within it). 13 categories total, listed below.

## Categories

### Bricklaying — `bricklaying`
- Extensions
- Alterations & Additions
- Brick Pointing
- Basic Bricklaying

### Concreting — `concreting`
- Basic Concreting

### Paving — `paving`
- Basic Paving
- Paths
- Outdoor Paving
- Driveways
- Driveway Paving Repair

### Tiling — `tiling`
- Basic Tiling
- Wall Tiling
- Floor Tiling
- Tile Removal
- Mosaic
- Kitchen Tiling
- Bathroom Tiling
- Grouting & Regrouting
- Tile & Grout Cleaning

### Rendering — `rendering`
- Cement Render
- Bagging

### Plastering & Gyprock — `plastering-gyprock`
- (no sub-items listed — general plastering & gyprock services)

### Retaining Walls — `retaining-walls`
- (no sub-items listed — general retaining wall construction)

### Waterproofing — `waterproofing`
- Seal Showers

### Landscaping & Gardening — `landscaping-gardening`
- (general landscaping & garden design/build)

### Garden Maintenance — `garden-maintenance`
- Garden Cleanup

### Lawn & Turf — `lawn-turf`
- Synthetic Turf Supply & Install
- Artificial Grass Installation

*(Note: like Paving/Patios & Driveways below, `landscaping-gardening`, `garden-maintenance`, and `lawn-turf` appear as separate headings in the source image but read as one outdoor-greenery grouping. Keep as three categories or merge into one `landscaping` page with sub-sections — a UX call, not a data call. Flagged as a Blocking Item in `PLAN.md`.)*

### Handyman — `handyman`
- Odd Jobs
- Picture & Mirror Hanging
- Floor Board Installation
- Basic Painting
- Planter Box Installation
- Letterbox Installation
- Basic Home Maintenance

### Patios & Driveways — `patios-driveways`
- Patios
- Driveways

*(Note: "Driveways" and "Patios" appear under their own heading in the source image, separate from "Paving." Keep them as a distinct category on the site, or merge into `paving` if that reads cleaner — a UX call, not a data call. Flagged as a Blocking Item in `PLAN.md`.)*

## Resolved: Previously-Flagged Services

The initial project brief also listed: **Floor board installation, Basic Painting, Artificial Grass installation, Planter box, Letterbox installation, Driveway paving repair, Basic Home maintenance.**

Confirmed by the business owner (Jun) — all included. Folded into the taxonomy above: `Floor Board Installation`, `Basic Painting`, `Planter Box Installation`, `Letterbox Installation`, and `Basic Home Maintenance` into `handyman`; `Artificial Grass Installation` into `lawn-turf`; `Driveway Paving Repair` into `paving`.

## Data Shape (suggested)

```ts
// content/services.ts
export type Service = {
  slug: string;
  name: string;
  subServices: string[];
  description?: string; // written per PLAN.md Phase 3
};

export type ServiceCategory = Service;

export const services: ServiceCategory[] = [
  {
    slug: "bricklaying",
    name: "Bricklaying",
    subServices: ["Extensions", "Alterations & Additions", "Brick Pointing", "Basic Bricklaying"],
  },
  // ...remaining categories per the list above
];
```

Use `slug` for routing (`/services/bricklaying`), the quote form's service `<select>`, and JSON-LD `serviceType` entries in the `LocalBusiness` schema described in `PLAN.md` → Phase 4.
