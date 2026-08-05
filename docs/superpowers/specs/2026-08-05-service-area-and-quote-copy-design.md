# Service area radius + "Get a Free Quote" copy — design

## Context

Two pieces of long-standing placeholder content are now confirmed and ready to fill in:

1. **Service area** — `PLAN.md > Blocking Items` has flagged the service-area suburb list as unconfirmed since the initial build. The business owner has now confirmed a simple radius instead of a suburb list: **up to 30km from the business address** (10 Shadwell Court, Caversham, WA 6156). This replaces "Lorem ipsum ... pending confirmation" / "TBC" placeholders in five places, and unblocks `lib/schema.ts`, which currently *intentionally omits* `areaServed` for exactly this reason.
2. **"Get a Free Quote" CTA subheading** — `components/site/cta-section.tsx`'s default `subheading` prop is still Lorem ipsum. This component is shared by the homepage's bottom CTA band and every individual service page's CTA card (`components/site/service-category-page.tsx`), so one copy change updates both.

Out of scope (confirmed with the user): the `/contact` page's own intro paragraph is a separate placeholder and is not part of this change.

## Copy

**Homepage (`app/page.tsx`) and About page (`app/about/page.tsx`) — full sentence:**
> We service homes and businesses within 30km of Caversham — covering Perth's northeastern suburbs, so quality trade work is never far away.

**Footer (`components/site/footer.tsx`) — short form, replaces "Service area: TBC":**
> Service area: 30km from Caversham

**Contact page sidebar (`app/contact/page.tsx`) — short form:**
> Within 30km of Caversham, WA.

**Schema.org `areaServed` (`lib/schema.ts`) — plain text, added to the existing `getLocalBusinessSchema()` object:**
> Within 30km of Caversham, WA

Plain text (not a `GeoCircle` with precise coordinates) deliberately matches the file's existing privacy stance — it already omits the street address because this is a home-based sole trader, so `areaServed` shouldn't reintroduce precise geolocation via the back door.

**CTASection default subheading (`components/site/cta-section.tsx`):**
> Free, no-obligation quotes — servicing up to 30km from Caversham. Licensed, insured, and ready when you are.

## Implementation notes

- All five service-area edits are plain string replacements of existing placeholder text — no new components, props, or logic.
- `lib/schema.ts` gains one new field (`areaServed`) on the existing returned object; the comment explaining its prior omission should be updated/removed since the blocker is now resolved.
- `components/site/cta-section.tsx`'s subheading is a default parameter value — changing the string is the entire diff. No call site passes an explicit `subheading` today, so this reaches the homepage and every service page CTA automatically.
- No changes to component structure, styling, or the `/contact` intro paragraph.

## Verification

- `pnpm typecheck` / `pnpm lint`.
- Visual check: homepage Service Area band, About page, Contact page sidebar, Footer, and one service detail page's CTA card (e.g. `/services/bricklaying`).
- Spot-check `lib/schema.ts`'s output includes the new `areaServed` field (e.g. via the rendered JSON-LD `<script>` tag on any page).
