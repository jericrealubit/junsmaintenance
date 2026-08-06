# Services page subheading — design

## Context

`app/services/page.tsx` still shows placeholder Lorem ipsum under the "Our Services" H1 (the intro paragraph above the service grid). A prior spec (`2026-08-05-service-descriptions-design.md`) filled in real copy for each individual service description but explicitly left this page-level intro out of scope. This spec fills it in.

## Scope

- **In scope:** replace the placeholder `<p>` text in `app/services/page.tsx` with real copy.
- **Out of scope:** everything else on the page (H1, grid, layout, metadata) is unchanged.

## Copy

Tone: matches the site's existing voice (Hero, Why Choose Us) — practical, breadth-led, one team for every trade. Leads with the "13 trade services, one team" idea already established as a "Why Choose Us" value prop, then a soft CTA into the grid/quote flow.

> One team, every trade you need for your home — from bricklaying and concreting to rendering, paving, and general handyman work. Browse our services below or get in touch for a free, no-obligation quote.

## Implementation notes

In `app/services/page.tsx`, replace:

```tsx
<p className="text-muted-foreground">
  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Placeholder
  intro copy for the full services listing — written in PLAN.md Phase
  3.
</p>
```

with:

```tsx
<p className="text-muted-foreground">
  One team, every trade you need for your home — from bricklaying and
  concreting to rendering, paving, and general handyman work. Browse our
  services below or get in touch for a free, no-obligation quote.
</p>
```

No schema, prop, or layout changes.

## Verification

- `pnpm typecheck` / `pnpm lint`.
- Visual check: `/services` shows the new copy; grid below is unchanged.
- Grep confirms no `Lorem ipsum` remains in `app/services/page.tsx`.
